import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      items,
      shippingInfo,
      userId,
      subtotal,
      shippingCost,
      total
    } = body

    // Créer la commande
    const order = await prisma.order.create({
      data: {
        userId: userId || null,
        status: 'PENDING',
        subtotal,
        shippingCost,
        total,
        paymentMethod: 'COD',
        notes: body.notes,
        
        // Informations de livraison
        shippingName: shippingInfo.name,
        shippingEmail: shippingInfo.email,
        shippingPhone: shippingInfo.phone,
        shippingStreet: shippingInfo.street,
        shippingCity: shippingInfo.city,
        shippingPostal: shippingInfo.postalCode,
        shippingCountry: shippingInfo.country,
        
        // Articles de la commande
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            variantId: item.variantId || null,
            quantity: item.quantity,
            price: item.variant?.price || item.product.price,
            
            // Snapshot du produit au moment de la commande
            productName: item.product.name,
            productImage: item.product.image,
            size: item.variant?.size || null,
            color: item.variant?.color || null
          }))
        }
      },
      include: {
        items: true
      }
    })

    // Mettre à jour le stock des variants
    for (const item of items) {
      if (item.variantId) {
        await prisma.productVariant.update({
          where: { id: item.variantId },
          data: {
            stock: {
              decrement: item.quantity
            }
          }
        })
      }
    }

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const status = searchParams.get('status')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = (page - 1) * limit

    const where: any = {}

    if (userId) {
      where.userId = userId
    }

    if (status && status !== 'all') {
      where.status = status
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: {
          items: true,
          user: {
            select: {
              name: true,
              email: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.order.count({ where })
    ])

    return NextResponse.json({
      orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}
