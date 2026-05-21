'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { useCartInit } from '@/hooks/use-cart-init'
import { useState, useEffect } from 'react'

export default function CartPage() {
  const [isMounted, setIsMounted] = useState(false)
  
  // Initialiser le panier pour nettoyer les items invalides
  useCartInit()
  
  const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems, clearCart } = useCartStore()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null
  }

  const totalPrice = getTotalPrice()
  const totalItems = getTotalItems()
  const shippingCost = totalPrice > 50 ? 0 : 5.99
  const finalTotal = totalPrice + shippingCost

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <ShoppingBag className="mx-auto h-24 w-24 text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Votre panier est vide</h2>
          <p className="text-gray-500 mb-8">Découvrez nos produits et remplissez votre panier!</p>
          <Button asChild>
            <Link href="/products">
              <ShoppingBag className="mr-2 h-4 w-4" />
              Continuer mes achats
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Mon Panier ({totalItems} articles)</h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Articles du panier */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <Card key={`${item.productId}-${item.variantId}`}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
                    {item.product && (
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{item.product?.name || 'Produit inconnu'}</h3>
                    
                    {item.variant && (
                      <div className="text-sm text-gray-500 mb-2">
                        {item.variant.size && <span>Taille: {item.variant.size}</span>}
                        {item.variant.size && item.variant.color && <span> • </span>}
                        {item.variant.color && <span>Couleur: {item.variant.color}</span>}
                      </div>
                    )}
                    
                    <div className="text-lg font-bold text-primary mb-4">
                      {((item.variant?.price || item.product?.price || 0) * item.quantity).toFixed(2)} €
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="flex items-center border rounded-md">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
                          className="h-8 w-8 p-0"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => {
                            const quantity = parseInt(e.target.value) || 1
                            updateQuantity(item.productId, quantity, item.variantId)
                          }}
                          className="w-16 text-center border-0"
                          min="1"
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
                          className="h-8 w-8 p-0"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.productId, item.variantId)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          <div className="flex justify-between items-center mt-6">
            <Button variant="outline" onClick={clearCart}>
              Vider le panier
            </Button>
            <Button variant="outline" asChild>
              <Link href="/products">
                <ShoppingBag className="mr-2 h-4 w-4" />
                Continuer mes achats
              </Link>
            </Button>
          </div>
        </div>
        
        {/* Résumé de la commande */}
        <div className="lg:col-span-1">
          <Card className="sticky top-8">
            <CardHeader>
              <CardTitle>Résumé de la commande</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Sous-total ({totalItems} articles)</span>
                <span>{totalPrice.toFixed(2)} €</span>
              </div>
              
              <div className="flex justify-between">
                <span>Livraison</span>
                <span>
                  {shippingCost === 0 ? 'Gratuite' : `${shippingCost.toFixed(2)} €`}
                </span>
              </div>
              
              {shippingCost > 0 && (
                <div className="text-sm text-gray-500">
                  Livraison gratuite à partir de 50 € d'achat
                </div>
              )}
              
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{finalTotal.toFixed(2)} €</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <Button className="w-full" size="lg" asChild>
                  <Link href="/checkout">
                    Passer la commande
                  </Link>
                </Button>
                
                <div className="text-sm text-gray-500 text-center">
                  Paiement à la livraison sécurisé
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
