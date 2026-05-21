'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { useAdminAuth } from '@/hooks/use-admin-auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Loader2, 
  ArrowLeft, 
  Package, 
  Calendar,
  DollarSign,
  User,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  FileText,
  Download,
  CheckCircle,
  Clock,
  Truck,
  XCircle,
  Tag,
  Layers,
  Info,
  Star,
  ShoppingBag,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

interface ProductDetails {
  id: string
  name: string
  description: string
  image: string
  category: string
  basePrice: number
  inStock: boolean
  featured: boolean
}

interface VariantDetails {
  id: string
  size: string
  color: string
  stock: number
  price: number | null
}

interface OrderItem {
  id: string
  productId: string
  variantId?: string
  productName: string
  productImage: string
  quantity: number
  price: number
  size?: string
  color?: string
  product: ProductDetails | null
  variant: VariantDetails | null
}

interface Order {
  id: string
  status: string
  total: number
  subtotal: number
  shippingCost: number
  tax: number
  paymentMethod: string
  createdAt: string
  updatedAt: string
  items: OrderItem[]
  user?: {
    id: string
    name: string
    email: string
  }
  shippingName: string
  shippingEmail: string
  shippingPhone: string
  shippingStreet: string
  shippingCity: string
  shippingPostal: string
  shippingCountry: string
}

export default function OrderDetailPage() {
  const [order, setOrder] = useState<Order | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isUpdating, setIsUpdating] = useState(false)
  const router = useRouter()
  const params = useParams()
  const orderId = params.id as string

  // Use admin auth hook
  useAdminAuth()

  useEffect(() => {
    fetchOrder()
  }, [orderId])

  const fetchOrder = async () => {
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`)

      if (!response.ok) {
        if (response.status === 404) {
          router.push('/admin/orders')
        } else {
          throw new Error('Erreur lors du chargement de la commande')
        }
      } else {
        const data = await response.json()
        setOrder(data)
      }
    } catch (error) {
      console.error('Error fetching order:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const updateOrderStatus = async (newStatus: string) => {
    setIsUpdating(true)
    try {
      const response = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      })

      if (response.ok) {
        setOrder(order ? { ...order, status: newStatus } : null)
      }
    } catch (error) {
      console.error('Error updating order status:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'PROCESSING': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'SHIPPED': return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'DELIVERED': return 'bg-green-100 text-green-800 border-green-200'
      case 'CANCELLED': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'PENDING': return 'En attente'
      case 'PROCESSING': return 'En traitement'
      case 'SHIPPED': return 'Expédiée'
      case 'DELIVERED': return 'Livrée'
      case 'CANCELLED': return 'Annulée'
      default: return status
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING': return <Clock className="w-4 h-4" />
      case 'PROCESSING': return <Loader2 className="w-4 h-4" />
      case 'SHIPPED': return <Truck className="w-4 h-4" />
      case 'DELIVERED': return <CheckCircle className="w-4 h-4" />
      case 'CANCELLED': return <XCircle className="w-4 h-4" />
      default: return <Package className="w-4 h-4" />
    }
  }

  const getPaymentMethodText = (method: string) => {
    switch (method) {
      case 'COD': return 'Paiement à la livraison'
      case 'CARD': return 'Carte bancaire'
      case 'PAYPAL': return 'PayPal'
      default: return method
    }
  }

  const getNextStatusOptions = (currentStatus: string) => {
    switch (currentStatus) {
      case 'PENDING':
        return [
          { value: 'PROCESSING', label: 'En traitement', color: 'bg-blue-600 hover:bg-blue-700' },
          { value: 'CANCELLED', label: 'Annuler', color: 'bg-red-600 hover:bg-red-700' }
        ]
      case 'PROCESSING':
        return [
          { value: 'SHIPPED', label: 'Expédier', color: 'bg-purple-600 hover:bg-purple-700' },
          { value: 'CANCELLED', label: 'Annuler', color: 'bg-red-600 hover:bg-red-700' }
        ]
      case 'SHIPPED':
        return [
          { value: 'DELIVERED', label: 'Marquer comme livrée', color: 'bg-green-600 hover:bg-green-700' }
        ]
      case 'DELIVERED':
      case 'CANCELLED':
        return []
      default:
        return []
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Commande non trouvée</h1>
            <Link href="/admin/orders">
              <Button>Retour aux commandes</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Link href="/admin/orders">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Retour
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Détails de la commande</h1>
              <p className="text-gray-600">Commande #{order.id.slice(-8)}</p>
            </div>
          </div>

          {/* Status and Actions */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex items-center gap-3">
              <Badge className={`${getStatusColor(order.status)} border flex items-center gap-2 px-3 py-2`}>
                {getStatusIcon(order.status)}
                {getStatusText(order.status)}
              </Badge>
              <Badge variant="outline" className="border-gray-200">
                {getPaymentMethodText(order.paymentMethod)}
              </Badge>
            </div>

            <div className="flex gap-3">
              {getNextStatusOptions(order.status).map((option) => (
                <Button
                  key={option.value}
                  onClick={() => updateOrderStatus(option.value)}
                  disabled={isUpdating}
                  className={option.color}
                >
                  {isUpdating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                  {option.label}
                </Button>
              ))}
              <Button variant="outline" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Facture
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <Card className="bg-white border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Articles ({order.items.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <OrderItemCard key={index} item={item} />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Order Timeline */}
            <Card className="bg-white border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Historique de la commande</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Package className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Commande créée</p>
                      <p className="text-sm text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                  
                  {order.status !== 'PENDING' && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="w-4 h-4 text-yellow-600" />
                      </div>
                      <div>
                        <p className="font-medium">En traitement</p>
                        <p className="text-sm text-gray-600">La commande est en cours de préparation</p>
                      </div>
                    </div>
                  )}

                  {order.status === 'SHIPPED' && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Truck className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium">Expédiée</p>
                        <p className="text-sm text-gray-600">La commande a été expédiée</p>
                      </div>
                    </div>
                  )}

                  {order.status === 'DELIVERED' && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Livrée</p>
                        <p className="text-sm text-gray-600">La commande a été livrée avec succès</p>
                      </div>
                    </div>
                  )}

                  {order.status === 'CANCELLED' && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <XCircle className="w-4 h-4 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium">Annulée</p>
                        <p className="text-sm text-gray-600">La commande a été annulée</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Customer Info */}
            <Card className="bg-white border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Informations client
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="font-medium">{order.shippingName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <p className="text-sm text-gray-600">{order.shippingEmail}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <p className="text-sm text-gray-600">{order.shippingPhone}</p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                    <div>
                      <p className="font-medium">Adresse de livraison</p>
                      <p className="text-sm text-gray-600">
                        {order.shippingStreet}<br />
                        {order.shippingPostal} {order.shippingCity}<br />
                        {order.shippingCountry}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="bg-white border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Résumé de la commande
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sous-total</span>
                  <span className="font-medium">{order.subtotal.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Frais de livraison</span>
                  <span className="font-medium">{order.shippingCost.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">TVA</span>
                  <span className="font-medium">{order.tax.toFixed(2)} €</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-lg font-bold text-green-600">
                    {order.total.toFixed(2)} €
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Composant carte article enrichi ──────────────────────────────────────────
function OrderItemCard({ item }: { item: OrderItem }) {
  const [expanded, setExpanded] = useState(false)

  const isValidColor = (c: string) => {
    const s = new Option().style
    s.color = c
    return s.color !== ''
  }

  const colorValue = item.color?.toLowerCase() ?? ''
  const hasColorSwatch = !!colorValue && isValidColor(colorValue)

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
      {/* Row principale */}
      <div className="flex items-start gap-4 p-4">
        {/* Image */}
        <div className="relative flex-shrink-0">
          {item.productImage ? (
            <img
              src={item.productImage}
              alt={item.productName}
              className="w-20 h-20 object-cover rounded-lg border border-gray-100"
            />
          ) : (
            <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
              <Package className="w-8 h-8 text-gray-400" />
            </div>
          )}
          {item.product?.featured && (
            <span className="absolute -top-1 -right-1 bg-yellow-400 rounded-full p-0.5">
              <Star className="w-3 h-3 text-white fill-white" />
            </span>
          )}
        </div>

        {/* Infos */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="font-semibold text-gray-900 text-base leading-tight">
                {item.productName}
              </h4>
              {item.product?.category && (
                <span className="inline-flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                  <Tag className="w-3 h-3" />
                  {item.product.category}
                </span>
              )}
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-bold text-gray-900 text-base">
                {(item.price * item.quantity).toFixed(2)} €
              </p>
              <p className="text-xs text-gray-500">
                {item.price.toFixed(2)} € × {item.quantity}
              </p>
            </div>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {item.color && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                {hasColorSwatch && (
                  <span
                    className="w-3 h-3 rounded-full border border-gray-300 inline-block flex-shrink-0"
                    style={{ backgroundColor: colorValue }}
                  />
                )}
                {item.color}
              </span>
            )}
            {item.size && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                <Layers className="w-3 h-3" />
                Taille {item.size}
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
              <ShoppingBag className="w-3 h-3" />
              Qté : {item.quantity}
            </span>
            {item.product && (
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${
                item.product.inStock
                  ? 'bg-green-50 text-green-700 border-green-200'
                  : 'bg-red-50 text-red-700 border-red-200'
              }`}>
                {item.product.inStock ? '✓ En stock' : '✗ Rupture'}
              </span>
            )}
          </div>

          {/* Description */}
          {item.product?.description && (
            <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
              {item.product.description}
            </p>
          )}

          {/* Toggle détails */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-2 flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            {expanded ? 'Masquer les détails' : 'Voir tous les détails'}
          </button>
        </div>
      </div>

      {/* Panneau dépliable */}
      {expanded && (
        <div className="border-t border-gray-100 bg-gray-50 px-4 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Infos produit */}
            <div>
              <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-1">
                <Info className="w-3.5 h-3.5" /> Informations produit
              </h5>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-500">ID produit</dt>
                  <dd className="font-mono text-xs text-gray-700 truncate max-w-[150px]">{item.productId}</dd>
                </div>
                {item.product && (
                  <>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Catégorie</dt>
                      <dd className="font-medium text-gray-800">{item.product.category}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Prix catalogue</dt>
                      <dd className="font-medium text-gray-800">{item.product.basePrice.toFixed(2)} €</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Prix commandé</dt>
                      <dd className="font-semibold text-gray-900">{item.price.toFixed(2)} €</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Mis en avant</dt>
                      <dd>{item.product.featured
                        ? <span className="text-yellow-600 font-medium">⭐ Oui</span>
                        : <span className="text-gray-400">Non</span>}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Stock global</dt>
                      <dd className={`font-medium ${item.product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                        {item.product.inStock ? 'Disponible' : 'Rupture de stock'}
                      </dd>
                    </div>
                  </>
                )}
              </dl>
            </div>

            {/* Infos variante */}
            <div>
              <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" /> Variante commandée
              </h5>
              {item.variant ? (
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-500">ID variante</dt>
                    <dd className="font-mono text-xs text-gray-700 truncate max-w-[150px]">{item.variant.id}</dd>
                  </div>
                  <div className="flex justify-between items-center">
                    <dt className="text-gray-500">Couleur</dt>
                    <dd className="flex items-center gap-2">
                      {hasColorSwatch && (
                        <span
                          className="w-4 h-4 rounded-full border border-gray-300 shadow-sm"
                          style={{ backgroundColor: colorValue }}
                        />
                      )}
                      <span className="font-medium text-gray-800">{item.variant.color}</span>
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Taille</dt>
                    <dd className="font-medium text-gray-800">{item.variant.size}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Stock variante</dt>
                    <dd className={`font-semibold ${item.variant.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {item.variant.stock} unités
                    </dd>
                  </div>
                  {item.variant.price !== null && (
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Prix variante</dt>
                      <dd className="font-medium text-gray-800">{item.variant.price?.toFixed(2)} €</dd>
                    </div>
                  )}
                </dl>
              ) : (
                <div className="text-sm">
                  {(item.size || item.color) ? (
                    <dl className="space-y-2">
                      {item.size && (
                        <div className="flex justify-between">
                          <dt className="text-gray-500">Taille</dt>
                          <dd className="font-medium text-gray-800">{item.size}</dd>
                        </div>
                      )}
                      {item.color && (
                        <div className="flex justify-between items-center">
                          <dt className="text-gray-500">Couleur</dt>
                          <dd className="flex items-center gap-2">
                            {hasColorSwatch && (
                              <span
                                className="w-4 h-4 rounded-full border border-gray-300"
                                style={{ backgroundColor: colorValue }}
                              />
                            )}
                            <span className="font-medium text-gray-800">{item.color}</span>
                          </dd>
                        </div>
                      )}
                    </dl>
                  ) : (
                    <p className="text-gray-400 italic">Produit sans variante</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
