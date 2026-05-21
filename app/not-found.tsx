'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Search, Home, ShoppingBag, ArrowLeft, RefreshCw } from 'lucide-react'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page non trouvée - 404 | Notre Boutique'
  }, [])

  const suggestions = [
    { href: '/', icon: Home, label: 'Page d\'accueil' },
    { href: '/products', icon: ShoppingBag, label: 'Tous les produits' },
    { href: '/categories', icon: Search, label: 'Parcourir les catégories' },
    { href: '/contact', icon: RefreshCw, label: 'Nous contacter' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        {/* 404 Animation */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <div className="text-9xl font-bold text-gray-200">404</div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl font-bold text-primary">404</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Card className="text-center shadow-xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl md:text-3xl mb-2">
              Oups! Page non trouvée
            </CardTitle>
            <CardDescription className="text-lg text-gray-600">
              La page que vous recherchez semble avoir disparu ou n'existe pas.
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Error Description */}
            <div className="text-gray-600 space-y-2">
              <p>
                Il est possible que le lien soit incorrect, que la page ait été déplacée, 
                ou qu'elle ait été supprimée.
              </p>
              <p className="text-sm">
                Voici quelques options pour vous aider à trouver ce que vous cherchez :
              </p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {suggestions.map((suggestion, index) => (
                <Link key={index} href={suggestion.href}>
                  <Button variant="outline" className="w-full h-auto py-3 flex flex-col gap-2 hover:bg-primary hover:text-white transition-colors">
                    <suggestion.icon className="w-5 h-5" />
                    <span className="text-sm">{suggestion.label}</span>
                  </Button>
                </Link>
              ))}
            </div>

            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Rechercher un produit..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    window.location.href = `/search?q=${encodeURIComponent(e.currentTarget.value)}`
                  }
                }}
              />
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={() => window.history.back()} variant="outline" className="w-full sm:w-auto">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour en arrière
              </Button>
              <Link href="/" className="w-full sm:w-auto">
                <Button className="w-full">
                  <Home className="w-4 h-4 mr-2" />
                  Accueil
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Help Section */}
        <Card className="mt-6 bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="font-semibold text-blue-900 mb-2">Besoin d'aide ?</h3>
              <p className="text-blue-700 mb-4">
                Notre service client est disponible pour vous aider à trouver ce que vous cherchez.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/contact">
                  <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                    Contacter le support
                  </Button>
                </Link>
                <Link href="/faq">
                  <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                    Consulter la FAQ
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Popular Categories */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Catégories populaires</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 justify-center">
              {['Chaussures', 'Vêtements', 'Accessoires', 'Électronique', 'Sports', 'Maison'].map((category) => (
                <Link key={category} href={`/categories/${category.toLowerCase()}`}>
                  <Button variant="ghost" size="sm" className="text-gray-600 hover:text-primary hover:bg-primary/10">
                    {category}
                  </Button>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
