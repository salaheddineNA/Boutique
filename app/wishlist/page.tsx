'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Heart, ShoppingCart, Star, Trash2, Package, Loader2 } from 'lucide-react'
import { useWishlistStore } from '@/store/wishlist'
import { useCartStore } from '@/store/cart'

interface Variant {
  id: string
  color: string
  size: string
  price: number
  stock: number
}

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  inStock: boolean
  averageRating: number
  reviewCount: number
  variants?: Variant[]
}

export default function WishlistPage() {
  const wishlist = useWishlistStore((state) => state.items)
  const removeItem = useWishlistStore((state) => state.removeItem)
  const { addItem } = useCartStore()
  const count = wishlist.length

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchWishlistProducts = async () => {
      setLoading(true)
      try {
        const fetchedProducts = await Promise.all(
          wishlist.map(async (id) => {
            const res = await fetch(`/api/products/${id}`)
            if (res.ok) {
              return await res.json()
            }
            return null
          })
        )
        setProducts(fetchedProducts.filter(Boolean))
      } catch (error) {
        console.error('Error fetching wishlist products:', error)
      } finally {
        setLoading(false)
      }
    }

    if (wishlist.length > 0) {
      fetchWishlistProducts()
    } else {
      setProducts([])
      setLoading(false)
    }
  }, [wishlist])

  const handleAddToCart = (product: Product) => {
    addItem({
      id: `${product.id}-default`,
      productId: product.id,
      product: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      }
    })
  }

  const handleRemove = (productId: string) => {
    removeItem(productId)
    setProducts(products.filter(p => p.id !== productId))
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-12 text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-700 ring-1 ring-pink-700/10 mb-4">
          <Heart className="w-4 h-4 fill-current" />
          Votre Wishlist
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Vos coups de cœur</h1>
        <p className="text-lg text-slate-600">
          {count === 0
            ? "Retrouvez ici tous les articles que vous avez ajoutés à votre liste de souhaits. Pour le moment, votre wishlist est vide."
            : `Vous avez précieusement gardé ${count} produit${count > 1 ? 's' : ''} dans vos favoris.`}
        </p>
      </div>

      {count === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 rounded-[3rem] border border-dashed border-slate-200 bg-slate-50/50">
          <Heart className="mb-6 h-16 w-16 text-pink-300" strokeWidth={1.5} />
          <h2 className="text-2xl font-bold text-slate-700 mb-2">Votre wishlist est vide</h2>
          <p className="text-slate-500 mb-8 max-w-md text-center">Découvrez nos collections et ajoutez vos produits préférés en un clic pour les retrouver plus tard.</p>
          <div className="flex gap-4">
            <Link href="/products">
              <Button size="lg" className="rounded-full shadow-lg hover:shadow-xl transition-all">Voir les produits</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-8">
          {loading ? (
            <div className="flex justify-center items-center py-24">
              <Loader2 className="w-10 h-10 animate-spin text-pink-600" />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 max-w-5xl mx-auto w-full">
              {products.map((product) => (
                <Card key={product.id} className="overflow-hidden rounded-[2rem] border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 bg-white group flex flex-col md:flex-row">
                  <div className="relative w-full md:w-2/5 md:min-w-[300px] aspect-[4/3] md:aspect-auto overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                        <Badge variant="destructive" className="px-4 py-2 text-sm font-semibold rounded-full shadow-lg">Rupture de stock</Badge>
                      </div>
                    )}
                    <Badge className="absolute top-4 left-4 bg-white/90 text-slate-900 hover:bg-white border-0 shadow-sm font-semibold">
                      {product.category}
                    </Badge>
                  </div>
                  
                  <div className="flex flex-col flex-grow p-6 md:p-8">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <Link href={`/products/${product.id}`} className="hover:underline decoration-slate-300 underline-offset-4">
                          <CardTitle className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">{product.name}</CardTitle>
                        </Link>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < Math.floor(product.averageRating)
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-slate-200'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm font-medium text-slate-500">
                            ({product.reviewCount} avis)
                          </span>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-2xl font-black text-pink-600 bg-pink-50 px-4 py-2 rounded-2xl inline-block">
                          {product.price.toFixed(2)} €
                        </div>
                      </div>
                    </div>
                    
                    <CardDescription className="text-slate-600 text-base leading-relaxed mb-6 line-clamp-3">
                      {product.description}
                    </CardDescription>
                    
                    <div className="mt-auto space-y-6">
                      {product.variants && product.variants.length > 0 && (
                        <div className="flex flex-wrap gap-2 items-center bg-slate-50 p-4 rounded-2xl">
                          <Package className="w-5 h-5 text-slate-400" />
                          <span className="text-sm font-semibold text-slate-700 mr-2">Variantes :</span>
                          {Array.from(new Set(product.variants.map(v => v.color))).filter(Boolean).map(color => (
                            <Badge key={color} variant="secondary" className="rounded-full bg-white border border-slate-200">
                              {color}
                            </Badge>
                          ))}
                          {Array.from(new Set(product.variants.map(v => v.size))).filter(Boolean).map(size => (
                            <Badge key={size} variant="secondary" className="rounded-full bg-white border border-slate-200">
                              {size}
                            </Badge>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100">
                        <Button 
                          onClick={() => handleAddToCart(product)} 
                          disabled={!product.inStock}
                          className="flex-grow md:flex-grow-0 rounded-full h-12 px-8 font-semibold shadow-md hover:shadow-lg transition-all"
                        >
                          <ShoppingCart className="w-5 h-5 mr-2" />
                          Ajouter au panier
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => handleRemove(product.id)}
                          className="rounded-full h-12 px-6 text-slate-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition-colors"
                        >
                          <Trash2 className="w-5 h-5 mr-2" />
                          Retirer
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
