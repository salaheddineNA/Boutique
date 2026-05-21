import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, ShoppingCart, Star, Share2, Truck, Shield, Headset } from 'lucide-react'
import AddToCartButton from '@/components/add-to-cart-button'

async function getProduct(id: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        variants: true,
        reviews: {
          include: {
            user: {
              select: {
                name: true
              }
            }
          }
        }
      }
    })
    
    if (!product) return null
    
    // Calculer la note moyenne
    const averageRating = product.reviews.length > 0
      ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
      : 0
    
    return {
      ...product,
      averageRating,
      reviewCount: product.reviews.length
    }
  } catch (error) {
    console.error('Erreur lors de la récupération du produit:', error)
    return null
  }
}

export default async function ProductDetailPage({
  params
}: {
  params: { id: string }
}) {
  const product = await getProduct(params.id)
  
  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <Link href="/products" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux produits
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <div className="w-32 h-32 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ShoppingCart className="w-16 h-16 text-blue-600" />
                    </div>
                    <p className="text-gray-600">Image non disponible</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" size="lg">
                Partager
              </Button>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full">
                  {product.category.toUpperCase()}
                </span>
                {product.inStock ? (
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-3 py-1 rounded-full">
                    En stock
                  </span>
                ) : (
                  <span className="bg-red-100 text-red-800 text-xs font-medium px-3 py-1 rounded-full">
                    Rupture de stock
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${
                          star <= Math.round(product.averageRating || 0)
                            ? 'fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-lg font-medium text-gray-900">
                    {(product.averageRating || 0).toFixed(1)}
                  </span>
                </div>
                <span className="text-gray-600">
                  ({product.reviewCount} avis{product.reviewCount > 1 ? 's' : ''})
                </span>
              </div>

              <div className="text-4xl font-bold text-blue-600 mb-6">
                €{product.price.toFixed(2)}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Variantes disponibles</h2>
                <div className="space-y-3">
                  {product.variants.map((variant) => (
                    <div
                      key={variant.id}
                      className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                    >
                      <div>
                        <span className="font-medium text-gray-900">{variant.size}</span>
                        <span className="mx-2 text-gray-400">•</span>
                        <span className="text-gray-600">{variant.color}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">
                          Stock: {variant.stock}
                        </span>
                        {variant.price && (
                          <span className="font-medium text-blue-600">
                            €{variant.price.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Truck className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-xs text-gray-600">Livraison rapide</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Shield className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-xs text-gray-600">Paiement sécurisé</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Headset className="w-5 h-5 text-purple-600" />
                  </div>
                  <p className="text-xs text-gray-600">Support 24/7</p>
                </CardContent>
              </Card>
            </div>

            {/* Add to Cart Button */}
            {product.inStock ? (
              <div className="flex gap-3">
                <AddToCartButton product={product} />
                <Button variant="outline" size="lg" className="flex-1">
                  Acheter maintenant
                </Button>
              </div>
            ) : (
              <Button disabled size="lg" className="w-full">
                Rupture de stock
              </Button>
            )}

            {/* Reviews */}
            {product.reviews && product.reviews.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Avis clients</h2>
                <div className="space-y-4">
                  {product.reviews.slice(0, 3).map((review) => (
                    <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex text-yellow-400">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= review.rating ? 'fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-medium text-gray-900">{review.user?.name || 'Anonyme'}</span>
                      </div>
                      <p className="text-gray-600 text-sm">{review.comment || 'Pas de commentaire'}</p>
                    </div>
                  ))}
                </div>
                {product.reviews.length > 3 && (
                  <Button variant="link" className="mt-4 w-full">
                    Voir tous les avis ({product.reviews.length})
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
