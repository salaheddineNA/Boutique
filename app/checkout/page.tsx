'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Truck, Shield, CreditCard } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { toast } from 'sonner'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart, updateItemVariant } = useCartStore()
  
  const [productVariants, setProductVariants] = useState<Record<string, any[]>>({})

  useEffect(() => {
    const fetchVariants = async () => {
      const newVariants = { ...productVariants }
      let hasChanges = false
      for (const item of items) {
        if (!newVariants[item.productId]) {
          try {
            const res = await fetch(`/api/products/${item.productId}`)
            if (res.ok) {
              const data = await res.json()
              newVariants[item.productId] = data.variants || []
              hasChanges = true
            }
          } catch (err) {
            console.error('Failed to fetch variants', err)
          }
        }
      }
      if (hasChanges) {
        setProductVariants(newVariants)
      }
    }
    
    if (items.length > 0) {
      fetchVariants()
    }
  }, [items])
  
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    postalCode: '',
    country: 'France',
    notes: ''
  })

  const subtotal = getTotalPrice()
  const shippingCost = subtotal > 50 ? 0 : 5.99
  const total = subtotal + shippingCost

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.phone || !formData.street || !formData.city || !formData.postalCode) {
      toast.error('Veuillez remplir tous les champs obligatoires')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items,
          shippingInfo: formData,
          subtotal,
          shippingCost,
          total
        })
      })

      if (response.ok) {
        const order = await response.json()
        toast.success('Commande créée avec succès!')
        clearCart()
        router.push(`/order-confirmation/${order.id}`)
      } else {
        const error = await response.json()
        toast.error(error.error || 'Erreur lors de la création de la commande')
      }
    } catch (error) {
      console.error('Checkout error:', error)
      toast.error('Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Votre panier est vide</h2>
          <Button asChild>
            <Link href="/products">
              Continuer mes achats
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/cart">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour au panier
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Finaliser la commande</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Formulaire de commande */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Informations personnelles */}
            <Card>
              <CardHeader>
                <CardTitle>Informations personnelles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Nom complet *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Adresse de livraison */}
            <Card>
              <CardHeader>
                <CardTitle>Adresse de livraison</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="street">Adresse *</Label>
                  <Input
                    id="street"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="postalCode">Code postal *</Label>
                    <Input
                      id="postalCode"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">Ville *</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="country">Pays</Label>
                    <Input
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notes */}
            <Card>
              <CardHeader>
                <CardTitle>Notes (optionnel)</CardTitle>
              </CardHeader>
              <CardContent>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full p-3 border rounded-md resize-none"
                  placeholder="Instructions spéciales pour la livraison..."
                />
              </CardContent>
            </Card>

            <Button 
              type="submit" 
              size="lg" 
              className="w-full"
              disabled={loading}
            >
              {loading ? 'Traitement...' : 'Confirmer la commande'}
            </Button>
          </form>
        </div>

        {/* Résumé de la commande */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            {/* Articles */}
            <Card>
              <CardHeader>
                <CardTitle>Récapitulatif ({items.length} articles)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.variantId}`} className="flex items-start gap-3">
                    <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{item.product.name}</h4>
                      {productVariants[item.productId] && productVariants[item.productId].length > 0 ? (
                        <div className="mt-2 mb-2">
                          <select
                            className="text-sm border rounded p-2 w-full bg-white"
                            value={item.variantId || ''}
                            onChange={(e) => {
                              const selectedVariant = productVariants[item.productId].find(v => v.id === e.target.value)
                              if (selectedVariant) {
                                updateItemVariant(item.productId, item.variantId, selectedVariant)
                              }
                            }}
                          >
                            <option value="" disabled>Sélectionner une option</option>
                            {productVariants[item.productId].map((v: any) => (
                              <option key={v.id} value={v.id}>
                                {v.size ? `Taille: ${v.size}` : ''} {v.size && v.color ? ' - ' : ''} {v.color ? `Couleur: ${v.color}` : ''}
                              </option>
                            ))}
                          </select>
                        </div>
                      ) : (
                        <div className="text-sm text-gray-500 mb-1">
                          {item.variant && (
                            <>
                              {item.variant.size && <span>Taille: {item.variant.size}</span>}
                              {item.variant.size && item.variant.color && <span> • </span>}
                              {item.variant.color && <span>Couleur: {item.variant.color}</span>}
                            </>
                          )}
                        </div>
                      )}
                      <div className="text-sm text-gray-500">Quantité: {item.quantity}</div>
                      <div className="font-medium">
                        {((item.variant?.price || item.product.price) * item.quantity).toFixed(2)} €
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Paiement et livraison */}
            <Card>
              <CardHeader>
                <CardTitle>Méthode de paiement et livraison</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-green-600" />
                  <div>
                    <div className="font-medium">Paiement à la livraison</div>
                    <div className="text-sm text-gray-500">Payez lorsque vous recevez votre commande</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Truck className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="font-medium">Livraison standard</div>
                    <div className="text-sm text-gray-500">
                      {shippingCost === 0 ? 'Gratuite' : `${shippingCost.toFixed(2)} €`}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-purple-600" />
                  <div>
                    <div className="font-medium">Garantie satisfait</div>
                    <div className="text-sm text-gray-500">Retour gratuit sous 14 jours</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Total */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Sous-total</span>
                    <span>{subtotal.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Livraison</span>
                    <span>
                      {shippingCost === 0 ? 'Gratuite' : `${shippingCost.toFixed(2)} €`}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{total.toFixed(2)} €</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
