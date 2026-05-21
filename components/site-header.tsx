'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '@/store/cart'
import { useWishlistStore } from '@/store/wishlist'
import { useCartInit } from '@/hooks/use-cart-init'
import { useLogout } from '@/hooks/use-logout'
import { useSession } from 'next-auth/react'
import { LogoutDialog } from '@/components/ui/logout-dialog'
import { 
  ShoppingCart, 
  Search, 
  User, 
  Menu, 
  X, 
  ChevronDown,
  Heart,
  Package
} from 'lucide-react'

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  
  // Authentification NextAuth
  const { data: session, status } = useSession()
  const isLoggedIn = status === 'authenticated'
  const userRole = session?.user?.role || null

  // Initialiser le panier pour nettoyer les items invalides
  useCartInit()
  
  // Utiliser le store Zustand pour le compteur du panier
  const cartItems = useCartStore((state) => state.items)
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  
  // Compteur pour la wishlist
  const wishlistItems = useWishlistStore((state) => state.items)
  const wishlistCount = wishlistItems.length

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false)
  const { logout, isLoggingOut } = useLogout()

  const handleLogout = async () => {
    await logout()
    setIsLogoutDialogOpen(false)
  }

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const query = formData.get('search') as string
    if (query) {
      window.location.href = `/search?q=${encodeURIComponent(query)}`
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="hidden md:flex items-center justify-between py-2 text-sm text-gray-600 border-b">
          <div className="flex items-center space-x-4">
            <span>Livraison gratuite à partir de 50€</span>
            <span>•</span>
            <span>Paiement sécurisé</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
            <Link href="/about" className="hover:text-primary transition-colors">
              À propos
            </Link>
            {userRole === 'ADMIN' && isMounted && (
              <Link href="/admin" className="hover:text-primary transition-colors font-medium">
                Admin
              </Link>
            )}
          </div>
        </div>

        {/* Main navigation */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Boutique</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-gray-700 hover:text-primary transition-colors">
              Tous les produits
            </Link>
            
            {/* Categories Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-primary transition-colors">
                <span>Catégories</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 w-48 bg-white border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 mt-2">
                <div className="py-2">
                  <Link href="/categories/chaussures" className="block px-4 py-2 hover:bg-gray-50 transition-colors">
                    Chaussures
                  </Link>
                  <Link href="/categories/vetements" className="block px-4 py-2 hover:bg-gray-50 transition-colors">
                    Vêtements
                  </Link>
                  <Link href="/categories/accessoires" className="block px-4 py-2 hover:bg-gray-50 transition-colors">
                    Accessoires
                  </Link>
                  <Link href="/categories/electronique" className="block px-4 py-2 hover:bg-gray-50 transition-colors">
                    Électronique
                  </Link>
                  <Link href="/categories/sports" className="block px-4 py-2 hover:bg-gray-50 transition-colors">
                    Sports
                  </Link>
                  <Link href="/categories/maison" className="block px-4 py-2 hover:bg-gray-50 transition-colors">
                    Maison
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/search" className="text-gray-700 hover:text-primary transition-colors">
              Recherche
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-primary transition-colors">
              À propos
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-gray-700 hover:text-primary transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            {isMounted && (
              <Link href="/wishlist" className="p-2 text-gray-700 hover:text-primary transition-colors relative">
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <Badge variant="destructive" className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs flex items-center justify-center">
                    {wishlistCount > 99 ? '99+' : wishlistCount}
                  </Badge>
                )}
              </Link>
            )}

            {/* Cart */}
            {isMounted && (
              <Link href="/cart" className="p-2 text-gray-700 hover:text-primary transition-colors relative">
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <Badge variant="destructive" className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs flex items-center justify-center">
                    {cartItemCount > 99 ? '99+' : cartItemCount}
                  </Badge>
                )}
              </Link>
            )}

            {/* Admin Access Only */}
            {isMounted && userRole === 'ADMIN' ? (
              <div className="relative group">
                <button className="flex items-center space-x-1 p-2 text-gray-700 hover:text-primary transition-colors">
                  <User className="w-5 h-5" />
                  <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full right-0 w-48 bg-white border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 mt-2">
                  <div className="py-2">
                    <Link href="/admin" className="block px-4 py-2 hover:bg-gray-50 transition-colors">
                      Administration
                    </Link>
                    <hr className="my-2" />
                    <button
                      onClick={() => setIsLogoutDialogOpen(true)}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors text-red-600"
                    >
                      Déconnexion
                    </button>
                  </div>
                </div>
              </div>
            ) : isMounted && (
              <Link href="/admin/login" className="flex items-center space-x-1 p-2 text-gray-700 hover:text-primary transition-colors">
                <User className="w-5 h-5" />
                <span className="hidden md:inline">Admin</span>
              </Link>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-primary transition-colors"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Search Bar (Expandable) */}
        {isSearchOpen && (
          <div className="py-4 border-t">
            <form onSubmit={handleSearch} className="flex gap-2">
              <Input
                name="search"
                type="search"
                placeholder="Rechercher des produits..."
                className="flex-1"
                autoFocus
              />
              <Button type="submit">
                <Search className="w-4 h-4" />
              </Button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <nav className="container mx-auto px-4 py-4 space-y-3">
            <Link href="/products" className="block py-2 text-gray-700 hover:text-primary transition-colors">
              Tous les produits
            </Link>
            <Link href="/categories" className="block py-2 text-gray-700 hover:text-primary transition-colors">
              Catégories
            </Link>
            <div className="space-y-1 border-l border-gray-200 pl-4">
              <Link href="/categories/chaussures" className="block py-2 text-gray-600 hover:text-primary transition-colors">
                Chaussures
              </Link>
              <Link href="/categories/vetements" className="block py-2 text-gray-600 hover:text-primary transition-colors">
                Vêtements
              </Link>
              <Link href="/categories/accessoires" className="block py-2 text-gray-600 hover:text-primary transition-colors">
                Accessoires
              </Link>
              <Link href="/categories/electronique" className="block py-2 text-gray-600 hover:text-primary transition-colors">
                Électronique
              </Link>
              <Link href="/categories/sports" className="block py-2 text-gray-600 hover:text-primary transition-colors">
                Sports
              </Link>
              <Link href="/categories/maison" className="block py-2 text-gray-600 hover:text-primary transition-colors">
                Maison
              </Link>
            </div>
            <Link href="/search" className="block py-2 text-gray-700 hover:text-primary transition-colors">
              Recherche
            </Link>
            <Link href="/about" className="block py-2 text-gray-700 hover:text-primary transition-colors">
              À propos
            </Link>
            <Link href="/contact" className="block py-2 text-gray-700 hover:text-primary transition-colors">
              Contact
            </Link>
            
            {isMounted && userRole === 'ADMIN' ? (
              <div className="pt-4 border-t">
                <Link href="/admin" className="block py-2 text-gray-700 hover:text-primary transition-colors">
                  Administration
                </Link>
                <button
                  onClick={() => setIsLogoutDialogOpen(true)}
                  className="block w-full text-left py-2 text-red-600 hover:text-red-700 transition-colors"
                >
                  Déconnexion
                </button>
              </div>
            ) : isMounted && (
              <div className="pt-4 border-t">
                <Link href="/admin/login" className="block py-2 text-primary font-medium">
                  Accès Admin
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
      
      {/* Logout Confirmation Dialog */}
      <LogoutDialog
        isOpen={isLogoutDialogOpen}
        onClose={() => setIsLogoutDialogOpen(false)}
        onConfirm={handleLogout}
        isLoading={isLoggingOut}
      />
    </header>
  )
}
