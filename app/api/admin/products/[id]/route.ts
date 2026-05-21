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

    const product = await prisma.product.findUnique({
      where: { id: params.id },
      include: {
        variants: true
      }
    })

    if (!product) {
      return NextResponse.json({ error: 'Produit non trouvé' }, { status: 404 })
    }

    return NextResponse.json(product)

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
    const auth = await verifyAdmin(request)
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const body = await request.json()
    const { name, description, price, image, category, inStock, featured, variants } = body

    // Validation de base
    if (!name || !description || !price || !category) {
      return NextResponse.json(
        { error: 'Champs requis manquants' },
        { status: 400 }
      )
    }

    // Vérifier que le produit existe
    const existingProduct = await prisma.product.findUnique({
      where: { id: params.id }
    })

    if (!existingProduct) {
      return NextResponse.json({ error: 'Produit non trouvé' }, { status: 404 })
    }

    // Mettre à jour le produit
    const updatedProduct = await prisma.product.update({
      where: { id: params.id },
      data: {
        name,
        description,
        price: parseFloat(price.toString()),
        image: image || existingProduct.image,
        category,
        inStock: inStock !== undefined ? inStock : existingProduct.inStock,
        featured: featured !== undefined ? featured : existingProduct.featured
      }
    })

    // Gérer les variantes
    if (variants && Array.isArray(variants)) {
      // Supprimer les anciennes variantes
      await prisma.productVariant.deleteMany({
        where: { productId: params.id }
      })

      // Créer les nouvelles variantes
      if (variants.length > 0) {
        await prisma.productVariant.createMany({
          data: variants.map((variant: any) => ({
            productId: params.id,
            size: variant.size,
            color: variant.color,
            stock: parseInt(variant.stock.toString()),
            price: variant.price ? parseFloat(variant.price.toString()) : null
          }))
        })
      }
    }

    // Récupérer le produit mis à jour avec ses variantes
    const finalProduct = await prisma.product.findUnique({
      where: { id: params.id },
      include: {
        variants: true
      }
    })

    return NextResponse.json(finalProduct)

  } catch (error) {
    console.error('Error updating product:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la mise à jour du produit' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await verifyAdmin(request)
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    // Vérifier que le produit existe
    const existingProduct = await prisma.product.findUnique({
      where: { id: params.id }
    })

    if (!existingProduct) {
      return NextResponse.json({ error: 'Produit non trouvé' }, { status: 404 })
    }

    // Supprimer d'abord les variantes
    await prisma.productVariant.deleteMany({
      where: { productId: params.id }
    })

    // Supprimer le produit
    await prisma.product.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Produit supprimé avec succès' })

  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la suppression du produit' },
      { status: 500 }
    )
  }
}
