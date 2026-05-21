import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log('Fetching product with ID:', params.id)
    
    const product = await prisma.product.findUnique({
      where: { id: params.id },
      include: {
        variants: {
          orderBy: [
            { color: 'asc' },
            { size: 'asc' }
          ]
        }
        // Temporarily remove reviews to avoid relation issues
      }
    })

    if (!product) {
      console.log('Product not found:', params.id)
      return NextResponse.json(
        { error: 'Produit non trouvé' },
        { status: 404 }
      )
    }

    // Get reviews separately to avoid relation issues
    let reviews: any[] = []
    try {
      reviews = await prisma.$queryRaw`
        SELECT r.rating, r.comment, r.createdAt, u.name as userName
        FROM reviews r
        LEFT JOIN users u ON r.userId = u.id
        WHERE r.productId = ${params.id}
        ORDER BY r.createdAt DESC
      ` as any[]
    } catch (error) {
      console.log('Could not fetch reviews, using empty array')
    }

    const productWithStats = {
      ...product,
      reviews: reviews.map((r: any) => ({
        id: 'temp-id',
        rating: r.rating,
        comment: r.comment,
        createdAt: r.createdAt,
        user: {
          name: r.userName || 'Anonyme'
        }
      })),
      averageRating: reviews.length > 0 
        ? reviews.reduce((sum: number, review: any) => sum + review.rating, 0) / reviews.length 
        : 0,
      reviewCount: reviews.length
    }

    return NextResponse.json(productWithStats)
  } catch (error) {
    console.error('Error fetching product:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération du produit' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    const product = await prisma.product.update({
      where: { id: params.id },
      data: {
        name: body.name,
        description: body.description,
        price: body.price,
        image: body.image,
        category: body.category,
        inStock: body.inStock,
        featured: body.featured
      },
      include: {
        variants: true
      }
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('Error updating product:', error)
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.product.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Product deleted successfully' })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    )
  }
}
