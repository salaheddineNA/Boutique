import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ShoppingBag, Star, Truck, Shield, Zap, TrendingUp, Package, ArrowRight, Shirt, Cpu, Watch, Home, FootprintsIcon, Heart, Headset } from 'lucide-react'
import { prisma } from '@/lib/prisma'

async function getProducts(category?: string) {
  try {
    const where: any = {}
    if (category) {
      where.category = category
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        variants: true,
        reviews: {
          select: {
            rating: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 4
    })

    return products.map(product => ({
      ...product,
      averageRating: product.reviews.length > 0 
        ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length 
        : 0,
      reviewCount: product.reviews.length
    }))
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

export default async function HomePage() {
  const products = await getProducts()
  const sportProducts = await getProducts('Vêtements')
  const shoesProducts = await getProducts('Chaussures')
  
  return (
    <div className="min-h-screen">
      {/* Main Banner - Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <Zap className="w-4 h-4 text-yellow-300" />
                <span className="text-sm font-medium">Great Deals</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Up to <span className="text-yellow-300">50% off</span>
                <br />
                Athletic Shoes
              </h1>
              
              <p className="text-xl text-blue-100 mb-8 max-w-2xl">
                Discover amazing deals on premium athletic footwear. Limited time offers on top brands.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4" asChild>
                  <Link href="/products">
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Shop Now
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-blue-600 hover:bg-white hover:text-blue-400 px-8 py-4" asChild>
                  <Link href="/products?sale=true">
                    <TrendingUp className="mr-2 h-5 w-5" />
                    View Sales
                  </Link>
                </Button>
              </div>
              
              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm">Free Shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                  <span className="text-sm">New Arrivals Daily</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                  <span className="text-sm">Limited Stock</span>
                </div>
              </div>
            </div>
            
            {/* Right Content - Feature Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="bg-yellow-400 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Great Deals</h3>
                <p className="text-blue-100 text-sm mb-3">Save up to 50% on selected items</p>
                <Link href="/products?deals=true" className="inline-flex items-center text-yellow-300 hover:text-yellow-200 text-sm font-medium">
                  View Deals <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="bg-red-500 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Sales</h3>
                <p className="text-blue-100 text-sm mb-3">Flash sales and special offers</p>
                <Link href="/products?sale=true" className="inline-flex items-center text-yellow-300 hover:text-yellow-200 text-sm font-medium">
                  Shop Sales <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="bg-green-500 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">New Arrivals</h3>
                <p className="text-blue-100 text-sm mb-3">Fresh collection this week</p>
                <Link href="/products?new=true" className="inline-flex items-center text-yellow-300 hover:text-yellow-200 text-sm font-medium">
                  Explore New <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="bg-purple-500 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Top Rated</h3>
                <p className="text-blue-100 text-sm mb-3">Customer favorites</p>
                <Link href="/products?rated=true" className="inline-flex items-center text-yellow-300 hover:text-yellow-200 text-sm font-medium">
                  View Top <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nouveaux Produits */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 rounded-full px-4 py-2 mb-4">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Nouveautés</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nouveaux Produits</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Découvrez les dernières tendances et nos nouveautés de la saison
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <Link key={product.id} href={`/products/${product.id}`} className="block">
                <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer h-full">
                  <div className="relative">
                    <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-200 relative">
                      {product.featured && (
                        <div className="absolute top-4 left-4">
                          <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                            NEW
                          </span>
                        </div>
                      )}
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center">
                            <Package className="w-10 h-10 text-blue-600" />
                          </div>
                        </div>
                      )}
                      {/* Overlay au survol */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          Voir détails
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="text-xs text-gray-500 font-medium">{product.category}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center mb-3">
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-4 h-4 ${star <= Math.round(product.averageRating) ? 'fill-current' : ''}`} 
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 ml-2">({product.averageRating.toFixed(1)})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xl font-bold text-gray-900">€{product.price.toFixed(2)}</span>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          {/* Bouton Voir tous les nouveaux produits */}
          <div className="text-center mt-12">
            <Button size="lg" className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white px-8 py-4" asChild>
              <Link href="/products?new=true">
                <Package className="mr-2 h-5 w-5" />
                Voir tous les nouveaux produits
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Shoes Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 rounded-full px-4 py-2 mb-4">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Chaussures</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Collection Chaussures</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Découvrez notre sélection de chaussures pour tous les styles et occasions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {shoesProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`} className="block">
                <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer h-full">
                  <div className="relative">
                    <div className="aspect-square bg-gradient-to-br from-blue-100 to-indigo-200 relative">
                      {product.featured && (
                        <div className="absolute top-4 left-4">
                          <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                            POPULAIRE
                          </span>
                        </div>
                      )}
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center">
                            <FootprintsIcon className="w-10 h-10 text-blue-600" />
                          </div>
                        </div>
                      )}
                      {/* Overlay au survol */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          Voir détails
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="text-xs text-gray-500 font-medium">{product.category}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center mb-3">
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-4 h-4 ${star <= Math.round(product.averageRating) ? 'fill-current' : ''}`} 
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 ml-2">({product.averageRating.toFixed(1)})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xl font-bold text-gray-900">€{product.price.toFixed(2)}</span>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          {/* Bouton Voir toutes les chaussures */}
          <div className="text-center mt-12">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4" asChild>
              <Link href="/products?category=Chaussures">
                <FootprintsIcon className="mr-2 h-5 w-5" />
                Voir toutes les chaussures
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pourquoi nous choisir ?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Découvrez les atouts qui font de notre boutique votre meilleur choix pour vos achats en ligne
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {/* Livraison Rapide */}
            <div className="group relative">
              <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-blue-200 relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-0 group-hover:opacity-5 transition-opacity duration-500 -translate-y-16 translate-x-16"></div>
                
                <div className="relative flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Truck className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Livraison rapide</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    Recevez vos commandes en 24-48h partout en France avec suivi en temps réel
                  </p>
                </div>
              </div>
            </div>

            {/* Paiement à la livraison */}
            <div className="group relative">
              <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-green-200 relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500 to-teal-600 rounded-full opacity-0 group-hover:opacity-5 transition-opacity duration-500 -translate-y-16 translate-x-16"></div>
                
                <div className="relative flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Shield className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Paiement à la livraison</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    Payez en toute sécurité à la réception de votre commande, sans risque
                  </p>
                </div>
              </div>
            </div>

            {/* Haute qualité */}
            <div className="group relative">
              <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-yellow-200 relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full opacity-0 group-hover:opacity-5 transition-opacity duration-500 -translate-y-16 translate-x-16"></div>
                
                <div className="relative flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Star className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Haute qualité</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    Produits soigneusement sélectionnés et testés pour garantir qualité et durabilité
                  </p>
                </div>
              </div>
            </div>

            {/* Assistance 24h/24 et 7j/7 */}
            <div className="group relative">
              <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-purple-200 relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full opacity-0 group-hover:opacity-5 transition-opacity duration-500 -translate-y-16 translate-x-16"></div>
                
                <div className="relative flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Headset className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Assistance 24h/24 et 7j/7</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    Notre équipe est disponible à tout moment pour répondre à vos questions
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats Section */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">10K+</div>
              <div className="text-gray-600">Clients satisfaits</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
              <div className="text-gray-600">Produits</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">24/7</div>
              <div className="text-gray-600">Support client</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">4.9★</div>
              <div className="text-gray-600">Note moyenne</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Catégories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explorez notre sélection complète de produits pour tous les styles et besoins
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 relative hover:shadow-2xl transition-all duration-300">
              <div className="absolute -top-4 left-8 text-6xl text-blue-200 opacity-50">"</div>
              <div className="relative">
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "Service exceptionnel ! Ma commande est arrivée en 24h et la qualité des produits est au-delà de mes attentes. Je recommande vivement cette boutique."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    MC
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Marie Claire</h4>
                    <p className="text-sm text-gray-600">Cliente vérifiée</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-3xl p-8 relative hover:shadow-2xl transition-all duration-300">
              <div className="absolute -top-4 left-8 text-6xl text-green-200 opacity-50">"</div>
              <div className="relative">
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "Le paiement à la livraison m'a rassurée pour mon premier achat. L'équipe est très réactive et professionnelle. Je reviendrai certainement !"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    PD
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Pierre Dupont</h4>
                    <p className="text-sm text-gray-600">Client vérifié</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl p-8 relative hover:shadow-2xl transition-all duration-300">
              <div className="absolute -top-4 left-8 text-6xl text-yellow-200 opacity-50">"</div>
              <div className="relative">
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "Assistance client disponible 24/7, c'est remarquable ! J'avais une question sur ma taille et ils m'ont guidé parfaitement. Produit de haute qualité."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    SL
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Sophie Laurent</h4>
                    <p className="text-sm text-gray-600">Cliente vérifiée</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Additional Testimonials Row */}
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            {/* Testimonial 4 */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-3xl p-8 relative hover:shadow-2xl transition-all duration-300">
              <div className="absolute -top-4 left-8 text-6xl text-purple-200 opacity-50">"</div>
              <div className="relative">
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <Star className="w-5 h-5 text-yellow-400" />
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "Super boutique ! Les prix sont compétitifs et la qualité est là. Livraison rapide comme promis. Je suis très satisfait de mon achat."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    JM
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Jean Martin</h4>
                    <p className="text-sm text-gray-600">Client vérifié</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 5 */}
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-8 relative hover:shadow-2xl transition-all duration-300">
              <div className="absolute -top-4 left-8 text-6xl text-pink-200 opacity-50">"</div>
              <div className="relative">
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "C'est ma troisième commande et je suis toujours aussi contente. Le service client est exemplaire et les produits correspondent parfaitement aux descriptions."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    LB
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Laura Bernard</h4>
                    <p className="text-sm text-gray-600">Cliente vérifiée</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Nos Marques</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Découvrez les marques prestigieuses disponibles dans notre magasin
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {/* Brand 1 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  NIKE
                </div>
                <div className="text-xs text-gray-400 mt-1">Sportswear</div>
              </div>
            </div>

            {/* Brand 2 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  ADIDAS
                </div>
                <div className="text-xs text-gray-400 mt-1">Performance</div>
              </div>
            </div>

            {/* Brand 3 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  PUMA
                </div>
                <div className="text-xs text-gray-400 mt-1">Lifestyle</div>
              </div>
            </div>

            {/* Brand 4 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  CONVERSE
                </div>
                <div className="text-xs text-gray-400 mt-1">Classic</div>
              </div>
            </div>

            {/* Brand 5 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  NEW BALANCE
                </div>
                <div className="text-xs text-gray-400 mt-1">Comfort</div>
              </div>
            </div>

            {/* Brand 6 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  REEBOK
                </div>
                <div className="text-xs text-gray-400 mt-1">Fitness</div>
              </div>
            </div>

            {/* Brand 7 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  VANS
                </div>
                <div className="text-xs text-gray-400 mt-1">Skate</div>
              </div>
            </div>

            {/* Brand 8 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  FILA
                </div>
                <div className="text-xs text-gray-400 mt-1">Heritage</div>
              </div>
            </div>

            {/* Brand 9 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  ASICS
                </div>
                <div className="text-xs text-gray-400 mt-1">Running</div>
              </div>
            </div>

            {/* Brand 10 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  UNDER ARMOUR
                </div>
                <div className="text-xs text-gray-400 mt-1">Training</div>
              </div>
            </div>

            {/* Brand 11 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  JORDAN
                </div>
                <div className="text-xs text-gray-400 mt-1">Basketball</div>
              </div>
            </div>

            {/* Brand 12 */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <div className="text-center">
                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                  TIMBERLAND
                </div>
                <div className="text-xs text-gray-400 mt-1">Outdoor</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Final */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Prêt à découvrir notre collection ?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers de clients satisfaits et profitez des meilleures offres du marché
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4" asChild>
              <Link href="/products">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Explorer les produits
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-blue-600 hover:bg-white hover:text-blue-400 px-8 py-4" asChild>
              <Link href="/products?sale=true">
                <TrendingUp className="mr-2 h-5 w-5" />
                Voir les promotions
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
