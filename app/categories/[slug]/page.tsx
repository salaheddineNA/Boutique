import { prisma } from '@/lib/prisma'
import ProductCard from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Filter } from 'lucide-react'
import Link from 'next/link'

interface PageProps {
  params: {
    slug: string
  }
  searchParams: {
    search?: string
    sort?: string
    min?: string
    max?: string
  }
}

async function getProducts(category: string, searchParams: any) {
  // Get the actual category name from database (handles accents)
  const categories = await prisma.product.findMany({
    select: { category: true },
    distinct: ['category']
  })

  // Normalize string by removing accents
  const normalize = (str: string) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  
  const categoryMap = new Map(
    categories.map(c => [normalize(c.category), c.category])
  )
  
  const actualCategory = categoryMap.get(normalize(category)) || category.charAt(0).toUpperCase() + category.slice(1)
  
  const where: any = {
    category: actualCategory,
    inStock: true
  }

  if (searchParams.search) {
    where.name = { contains: searchParams.search }
  }

  if (searchParams.min || searchParams.max) {
    where.price = {}
    if (searchParams.min) where.price.gte = parseFloat(searchParams.min)
    if (searchParams.max) where.price.lte = parseFloat(searchParams.max)
  }

  const orderBy: any = {}
  switch (searchParams.sort) {
    case 'price-asc':
      orderBy.price = 'asc'
      break
    case 'price-desc':
      orderBy.price = 'desc'
      break
    case 'name':
      orderBy.name = 'asc'
      break
    default:
      orderBy.createdAt = 'desc'
  }

  const products = await prisma.product.findMany({
    where,
    orderBy,
    include: {
      variants: true,
      reviews: {
        select: {
          rating: true
        }
      }
    }
  })

  return products.map(product => ({
    ...product,
    averageRating: product.reviews.length > 0 
      ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length 
      : 0,
    reviewCount: product.reviews.length
  }))
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const products = await getProducts(params.slug, searchParams)
  
  // Get the actual category name for display
  const categories = await prisma.product.findMany({
    select: { category: true },
    distinct: ['category']
  })

  // Normalize string by removing accents
  const normalize = (str: string) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  
  const categoryMap = new Map(
    categories.map(c => [normalize(c.category), c.category])
  )
  
  const categoryName = categoryMap.get(normalize(params.slug)) || params.slug.charAt(0).toUpperCase() + params.slug.slice(1)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
          <Link href="/" className="hover:text-primary">Accueil</Link>
          <span>/</span>
          <Link href="/categories" className="hover:text-primary">Catégories</Link>
          <span>/</span>
          <span className="text-gray-900">{categoryName}</span>
        </nav>
        
        <h1 className="text-3xl font-bold mb-2">{categoryName}</h1>
        <p className="text-gray-600">
          {products.length} produit{products.length > 1 ? 's' : ''} trouvé{products.length > 1 ? 's' : ''}
        </p>
      </div>

      {/* Filters */}
      <form id="filter-form" className="bg-gray-50 p-4 rounded-lg mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Rechercher..."
              name="search"
              defaultValue={searchParams.search}
              className="pl-10"
            />
          </div>

          <Input
            type="number"
            placeholder="Prix min"
            name="min"
            defaultValue={searchParams.min}
          />

          <Input
            type="number"
            placeholder="Prix max"
            name="max"
            defaultValue={searchParams.max}
          />

          <select
            name="sort"
            defaultValue={searchParams.sort}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">Trier par</option>
            <option value="created">Nouveautés</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="name">Nom A-Z</option>
          </select>
        </div>

        <div className="mt-4">
          <Button type="submit">
            <Filter className="w-4 h-4 mr-2" />
            Appliquer les filtres
          </Button>
        </div>
      </form>

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Aucun produit trouvé dans cette catégorie.</p>
          <Link href="/products">
            <Button>Voir tous les produits</Button>
          </Link>
        </div>
      )}
    </div>
  )
}
