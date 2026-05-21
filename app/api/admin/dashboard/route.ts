import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getToken } from 'next-auth/jwt'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const token = await getToken({ 
      req: request, 
      secret: process.env.NEXTAUTH_SECRET || "default_secret_for_development_please_change" 
    })
    
    if (!token) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })
    }
    
    if (!['ADMIN', 'SUPER_ADMIN'].includes(token.role as string)) {
      return NextResponse.json({ error: 'Accès non autorisé' }, { status: 403 })
    }

    if (token.isBlocked) {
      return NextResponse.json({ error: 'Compte bloqué' }, { status: 403 })
    }

    if (!token.isActive) {
      return NextResponse.json({ error: 'Compte désactivé' }, { status: 403 })
    }

    // Get total counts
    const [totalOrders, totalProducts, totalUsers] = await Promise.all([
      prisma.order.count(),
      prisma.product.count(),
      prisma.user.count()
    ])

    // Récupérer le nombre de messages non lus
    const unreadMessages = await prisma.message.count({
      where: { status: 'UNREAD' }
    });

    // Get total revenue
    const orders = await prisma.order.findMany({
      select: { total: true }
    })
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)

    // Get recent orders
    const recentOrders = await prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { name: true }
        }
      }
    })

    // Get top products (by sales)
    const topProducts = await prisma.orderItem.groupBy({
      by: ['productId'],
      _sum: {
        quantity: true
      },
      orderBy: {
        _sum: {
          quantity: 'desc'
        }
      },
      take: 5
    })

    const topProductsWithDetails = await Promise.all(
      topProducts.map(async (item) => {
        const product = await prisma.product.findUnique({
          where: { id: item.productId },
          select: { name: true, price: true }
        })
        return {
          name: product?.name || 'Produit inconnu',
          sales: item._sum.quantity || 0,
          revenue: (item._sum.quantity || 0) * (product?.price || 0)
        }
      })
    )

    // Get monthly revenue (last 6 months)
    const sixMonthsAgo = new Date()
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

    const monthlyOrders = await prisma.order.findMany({
      where: {
        createdAt: {
          gte: sixMonthsAgo
        }
      },
      select: {
        createdAt: true,
        total: true
      }
    })

    const monthlyRevenue = monthlyOrders.reduce((acc: any, order) => {
      const month = order.createdAt.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' })
      const existing = acc.find((item: any) => item.month === month)
      if (existing) {
        existing.revenue += order.total
        existing.orders += 1
      } else {
        acc.push({ month, revenue: order.total, orders: 1 })
      }
      return acc
    }, [])

    // Get order status distribution
    const orderStatus = await prisma.order.groupBy({
      by: ['status'],
      _count: {
        status: true
      }
    })

    const statusColors: Record<string, string> = {
      'PENDING': '#fbbf24',
      'PROCESSING': '#3b82f6',
      'SHIPPED': '#a855f7',
      'DELIVERED': '#10b981',
      'CANCELLED': '#ef4444'
    }

    const orderStatusDistribution = orderStatus.map(item => ({
      status: item.status,
      count: item._count.status,
      color: statusColors[item.status] || '#6b7280'
    }))

    return NextResponse.json({
      totalOrders,
      totalRevenue,
      totalProducts,
      totalUsers,
      unreadMessages,
      recentOrders: recentOrders.map(order => ({
        ...order,
        customerName: order.user?.name || order.shippingName
      })),
      topProducts: topProductsWithDetails,
      monthlyRevenue,
      orderStatus: orderStatusDistribution
    })
  } catch (error) {
    console.error('Admin dashboard error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des statistiques' },
      { status: 500 }
    )
  }
}
