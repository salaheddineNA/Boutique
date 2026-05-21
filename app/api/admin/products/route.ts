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

    const products = await prisma.product.findMany({
      include: {
        variants: true,
        reviews: {
          select: {
            rating: true
          }
        },
        _count: {
          select: {
            variants: true,
            reviews: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('Admin products GET error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des produits' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log('POST /api/admin/products - Début de la requête')
    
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

    const body = await request.json()

    const { name, description, price, image, category, inStock, featured, variants } = body

    // Validate required fields
    if (!name || !price || !category || !variants || variants.length === 0) {
      return NextResponse.json(
        { error: 'Champs requis manquants: nom, prix, catégorie et au moins une variante' },
        { status: 400 }
      )
    }

    // Validate variants structure
    for (const variant of variants) {
      if (!variant.size || !variant.color || variant.stock === undefined || variant.stock < 0) {
        return NextResponse.json(
          { error: 'Chaque variante doit avoir une taille, une couleur et un stock valide' },
          { status: 400 }
        )
      }
    }

    // Create product with variants
    const product = await prisma.product.create({
      data: {
        name,
        description: description || '',
        price: parseFloat(price),
        image: image || '',
        category,
        inStock: inStock !== undefined ? inStock : true,
        featured: featured || false,
        variants: {
          create: variants.map((variant: any) => ({
            size: variant.size,
            color: variant.color,
            stock: parseInt(variant.stock),
            price: variant.price ? parseFloat(variant.price) : null
          }))
        }
      },
      include: {
        variants: true,
        _count: {
          select: {
            variants: true,
            reviews: true
          }
        }
      }
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('Admin products POST error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la création du produit: ' + (error instanceof Error ? error.message : 'Erreur inconnue') },
      { status: 500 }
    )
  }
}
