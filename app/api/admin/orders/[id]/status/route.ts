import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getToken } from 'next-auth/jwt'

export const dynamic = 'force-dynamic'

async function verifyAdmin(request: NextRequest) {
  const token = await getToken({ 
    req: request, 
    secret: process.env.NEXTAUTH_SECRET || "default_secret_for_development_please_change" 
  })
  
  if (!token) {
    return { error: 'Non authentifié', status: 401 }
  }

  if (!['ADMIN', 'SUPER_ADMIN'].includes(token.role as string)) {
    return { error: 'Accès non autorisé', status: 403 }
  }

  return { token }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await verifyAdmin(request)
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const orderId = params.id
    const { status } = await request.json()

    if (!status) {
      return NextResponse.json(
        { error: 'Statut manquant' },
        { status: 400 }
      )
    }

    // Validate status values
    const validStatuses = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED']
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { error: 'Statut invalide' },
        { status: 400 }
      )
    }

    // Check if order exists
    const existingOrder = await prisma.order.findUnique({
      where: { id: orderId }
    })

    if (!existingOrder) {
      return NextResponse.json(
        { error: 'Commande non trouvée' },
        { status: 404 }
      )
    }

    // Update order status
    const updatedOrder = await prisma.order.update({
      where: {
        id: orderId
      },
      data: {
        status: status,
        updatedAt: new Date()
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        items: {
          include: {
            product: {
              select: {
                name: true,
                image: true
              }
            }
          }
        }
      }
    })

    // Transform the data to match the frontend interface
    const transformedOrder = {
      ...updatedOrder,
      items: updatedOrder.items.map(item => ({
        id: item.id,
        productName: item.product.name,
        productImage: item.product.image,
        quantity: item.quantity,
        price: item.price,
        size: item.size,
        color: item.color
      }))
    }

    return NextResponse.json(transformedOrder)
  } catch (error) {
    console.error('Admin order status PUT error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la mise à jour du statut de la commande' },
      { status: 500 }
    )
  }
}
