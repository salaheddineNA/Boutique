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

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await verifyAdmin(request)
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const orderId = params.id

    const order = await prisma.order.findUnique({
      where: {
        id: orderId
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
                id: true,
                name: true,
                description: true,
                image: true,
                category: true,
                price: true,
                inStock: true,
                featured: true
              }
            },
            variant: {
              select: {
                id: true,
                size: true,
                color: true,
                stock: true,
                price: true
              }
            }
          }
        }
      }
    })

    if (!order) {
      return NextResponse.json(
        { error: 'Commande non trouvée' },
        { status: 404 }
      )
    }

    // Transform the data to match the frontend interface
    const transformedOrder = {
      ...order,
      items: order.items.map(item => ({
        id: item.id,
        productId: item.productId,
        variantId: item.variantId,
        productName: item.productName,
        productImage: item.productImage,
        quantity: item.quantity,
        price: item.price,
        size: item.size,
        color: item.color,
        // Full product details
        product: item.product ? {
          id: item.product.id,
          name: item.product.name,
          description: item.product.description,
          image: item.product.image,
          category: item.product.category,
          basePrice: item.product.price,
          inStock: item.product.inStock,
          featured: item.product.featured,
        } : null,
        // Full variant details
        variant: item.variant ? {
          id: item.variant.id,
          size: item.variant.size,
          color: item.variant.color,
          stock: item.variant.stock,
          price: item.variant.price,
        } : null,
      }))
    }

    return NextResponse.json(transformedOrder)
  } catch (error) {
    console.error('Admin order GET error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération de la commande' },
      { status: 500 }
    )
  }
}
