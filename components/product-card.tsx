'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, ShoppingCart, Eye, Heart } from 'lucide-react'
import { useWishlistStore } from '@/store/wishlist'

interface ProductCardProps {
  product: {
    id: string
    name: string
    description: string
    price: number
    image: string
    category: string
    inStock: boolean
    featured: boolean
    averageRating?: number
    reviewCount?: number
    _count?: {
      variants: number
      reviews: number
    }
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  const toggleWishlist = useWishlistStore((state) => state.toggleItem)
  const isFavorite = useWishlistStore((state) => state.items.includes(product.id))

  const handleAddToCart = () => {
    // Simple add to cart without store for now
    console.log('Adding to cart:', product.id)
  }

  const renderStars = (rating: number = 0) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < Math.floor(rating)
                ? 'text-yellow-400 fill-current'
                : i < rating
                ? 'text-yellow-400 fill-current opacity-50'
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="text-sm text-gray-600 ml-1">
          ({product.reviewCount || product._count?.reviews || 0})
        </span>
      </div>
    )
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative aspect-square overflow-hidden">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <div className="text-gray-400 text-center">
              <div className="text-4xl mb-2">📦</div>
              <p className="text-sm">Image non disponible</p>
            </div>
          </div>
        )}
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-2">
          {product.featured && (
            <Badge className="bg-yellow-500 text-white">
              Vedette
            </Badge>
          )}
          {!product.inStock && (
            <Badge variant="destructive">
              Rupture
            </Badge>
          )}
        </div>

        {/* Quick actions */}
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="sm"
            variant="secondary"
            className="w-8 h-8 p-0 bg-white/90 hover:bg-white"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggleWishlist(product.id)
            }}
          >
            <Heart className={`w-4 h-4 transition-colors ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'}`} />
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className="w-8 h-8 p-0 bg-white/90 hover:bg-white"
            onClick={() => window.location.href = `/products/${product.id}`}
          >
            <Eye className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Category */}
          <div className="text-xs text-gray-500 uppercase tracking-wide">
            {product.category}
          </div>

          {/* Title */}
          <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-primary transition-colors">
            <Link href={`/products/${product.id}`}>
              {product.name}
            </Link>
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 line-clamp-2">
            {product.description}
          </p>

          {/* Rating */}
          {product.averageRating !== undefined && (
            <div>
              {renderStars(product.averageRating)}
            </div>
          )}

          {/* Price and Actions */}
          <div className="flex items-center justify-between pt-2">
            <div>
              <p className="text-2xl font-bold text-primary">
                {product.price.toFixed(2)} €
              </p>
              {product._count?.variants && product._count.variants > 1 && (
                <p className="text-xs text-gray-500">
                  {product._count.variants} variantes
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.location.href = `/products/${product.id}`}
              >
                <Eye className="w-4 h-4" />
              </Button>
              
              {product.inStock ? (
                <Button
                  size="sm"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="w-4 h-4" />
                </Button>
              ) : (
                <Button size="sm" disabled>
                  Rupture
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
