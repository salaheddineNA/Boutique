import { Suspense } from 'react'
import { prisma } from '@/lib/prisma'
import ProductCard from '@/components/product-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, Filter } from 'lucide-react'
import Link from 'next/link'

interface SearchPageProps {
  searchParams: {
    q?: string
    category?: string
    sort?: string
    min?: string
    max?: string
  }
}

async function searchProducts(searchParams: SearchPageProps['searchParams']) {
  const where: any = {
    inStock: true
  }

  if (searchParams.q) {
    where.OR = [
      { name: { contains: searchParams.q } },
      { description: { contains: searchParams.q } },
      { category: { contains: searchParams.q } }
    ]
  }

  if (searchParams.category && searchParams.category !== 'all') {
    where.category = { equals: searchParams.category }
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

async function getCategories() {
  const categories = await prisma.product.findMany({
    select: {
      category: true
    },
    distinct: ['category']
  })
  return categories.map(item => item.category)
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const products = await searchProducts(searchParams)
  const categories = await getCategories()

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          {searchParams.q ? `Résultats pour "${searchParams.q}"` : 'Recherche de produits'}
        </h1>
        <p className="text-gray-600">
          {products.length} produit{products.length > 1 ? 's' : ''} trouvé{products.length > 1 ? 's' : ''}
        </p>
      </div>

      {/* Search Form */}
      <div className="bg-gray-50 p-6 rounded-lg mb-8">
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                name="q"
                placeholder="Que recherchez-vous ?"
                defaultValue={searchParams.q}
                className="pl-10"
              />
            </div>
            
            <Select name="category" defaultValue={searchParams.category}>
              <SelectTrigger>
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les catégories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select name="sort" defaultValue={searchParams.sort}>
              <SelectTrigger>
                <SelectValue placeholder="Trier par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="created">Nouveautés</SelectItem>
                <SelectItem value="price-asc">Prix croissant</SelectItem>
                <SelectItem value="price-desc">Prix décroissant</SelectItem>
                <SelectItem value="name">Nom A-Z</SelectItem>
              </SelectContent>
            </Select>

            <Button type="submit">
              <Filter className="w-4 h-4 mr-2" />
              Rechercher
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="number"
              name="min"
              placeholder="Prix minimum"
              defaultValue={searchParams.min}
            />
            <Input
              type="number"
              name="max"
              placeholder="Prix maximum"
              defaultValue={searchParams.max}
            />
          </div>
        </form>
      </div>

      {/* Results */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="mb-4">
            <Search className="w-16 h-16 text-gray-300 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Aucun produit trouvé</h3>
          <p className="text-gray-600 mb-4">
            Essayez de modifier vos critères de recherche ou parcourez nos catégories
          </p>
          <div className="space-x-4">
            <Link href="/products">
              <Button variant="outline">Voir tous les produits</Button>
            </Link>
            <Link href="/categories">
              <Button>Parcourir les catégories</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
