import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'

async function getCategories() {
  const categories = await prisma.product.findMany({
    select: {
      category: true,
      _count: {
        select: {
          variants: true
        }
      }
    },
    distinct: ['category']
  })

  return categories.map((item: { category: string; _count: { variants: number } }) => ({
    name: item.category,
    count: item._count.variants
  }))
}

const categoryIcons: Record<string, string> = {
  'Chaussures': '👟',
  'Vêtements': '👕',
  'Accessoires': '👜',
  'Électronique': '📱',
  'Sports': '⚽',
  'Maison': '🏠'
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Nos Catégories</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Découvrez notre large sélection de produits organisés par catégories pour faciliter votre shopping
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category: { name: string; count: number }) => (
          <Card key={category.name} className="group hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="text-6xl mb-4">
                {categoryIcons[category.name] || '📦'}
              </div>
              <CardTitle className="text-xl">{category.name}</CardTitle>
              <CardDescription>
                {category.count} produits disponibles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href={`/categories/${category.name.toLowerCase()}`}>
                <Button className="w-full group-hover:bg-primary/90">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Voir les produits
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {categories.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Aucune catégorie disponible pour le moment.</p>
        </div>
      )}
    </div>
  )
}
