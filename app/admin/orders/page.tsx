'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAdminAuth } from '@/hooks/use-admin-auth'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Loader2, 
  Search, 
  Filter, 
  Eye, 
  Package, 
  Calendar,
  DollarSign,
  User,
  MapPin,
  Download,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  RefreshCw,
  FileText
} from 'lucide-react'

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
  items: Array<{
    id: string
    productName: string
    productImage: string
    quantity: number
    price: number
    size?: string
    color?: string
  }>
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

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isUpdating, setIsUpdating] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [paymentFilter, setPaymentFilter] = useState('all')
  const [sortBy, setSortBy] = useState('created-desc')
  const router = useRouter()

  // Use admin auth hook
  useAdminAuth()

  useEffect(() => {
    fetchOrders()
  }, [])

  useEffect(() => {
    filterAndSortOrders()
  }, [orders, searchTerm, statusFilter, paymentFilter, sortBy])

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/admin/orders')

      if (response.ok) {
        const data = await response.json()
        setOrders(data)
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filterAndSortOrders = () => {
    let filtered = [...orders]

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(order =>
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.shippingName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.shippingEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.items.some(item => item.productName.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Filter by status
    if (statusFilter && statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter)
    }

    // Filter by payment method
    if (paymentFilter && paymentFilter !== 'all') {
      filtered = filtered.filter(order => order.paymentMethod === paymentFilter)
    }

    // Sort
    switch (sortBy) {
      case 'created-desc':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'created-asc':
        filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
        break
      case 'total-desc':
        filtered.sort((a, b) => b.total - a.total)
        break
      case 'total-asc':
        filtered.sort((a, b) => a.total - b.total)
        break
      default:
        break
    }

    setFilteredOrders(filtered)
  }

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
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
        setOrders(orders.map(order =>
          order.id === orderId ? { ...order, status: newStatus } : order
        ))
      }
    } catch (error) {
      console.error('Error updating order status:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800'
      case 'PROCESSING': return 'bg-blue-100 text-blue-800'
      case 'SHIPPED': return 'bg-purple-100 text-purple-800'
      case 'DELIVERED': return 'bg-green-100 text-green-800'
      case 'CANCELLED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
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
          { value: 'PROCESSING', label: 'En traitement' },
          { value: 'CANCELLED', label: 'Annuler' }
        ]
      case 'PROCESSING':
        return [
          { value: 'SHIPPED', label: 'Expédier' },
          { value: 'CANCELLED', label: 'Annuler' }
        ]
      case 'SHIPPED':
        return [
          { value: 'DELIVERED', label: 'Marquer comme livrée' }
        ]
      case 'DELIVERED':
      case 'CANCELLED':
        return []
      default:
        return []
    }
  }

  const handleDownloadInvoice = (order: Order) => {
    const printWindow = window.open('', '_blank', 'width=800,height=900')
    if (!printWindow) return

    const itemsHtml = order.items
      .map(
        (item) => `
        <tr>
          <td style="padding:10px 8px;border-bottom:1px solid #f0f0f0;">
            <div style="font-weight:600;color:#1a1a1a;">${item.productName}</div>
            <div style="font-size:12px;color:#888;margin-top:2px;">
              ${item.size ? `Taille: ${item.size}` : ''}
              ${item.size && item.color ? ' • ' : ''}
              ${item.color ? `Couleur: ${item.color}` : ''}
            </div>
          </td>
          <td style="padding:10px 8px;border-bottom:1px solid #f0f0f0;text-align:center;color:#555;">${item.quantity}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #f0f0f0;text-align:right;color:#555;">${item.price.toFixed(2)} €</td>
          <td style="padding:10px 8px;border-bottom:1px solid #f0f0f0;text-align:right;font-weight:600;color:#1a1a1a;">${(item.price * item.quantity).toFixed(2)} €</td>
        </tr>
      `
      )
      .join('')

    const html = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <title>Facture Commande #${order.id.slice(0, 8).toUpperCase()}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #333; background: #fff; padding: 40px; font-size: 14px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; padding-bottom: 24px; border-bottom: 2px solid #eee; }
    .brand { font-size: 26px; font-weight: 800; color: #1a1a1a; letter-spacing: -0.5px; }
    .brand span { color: #6366f1; }
    .receipt-title { text-align: right; }
    .receipt-title h2 { font-size: 20px; font-weight: 700; color: #1a1a1a; }
    .receipt-title p { font-size: 12px; color: #888; margin-top: 4px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 28px; }
    .info-box { background: #f9fafb; border-radius: 10px; padding: 18px; }
    .info-box h3 { font-size: 12px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 12px; }
    .info-box p { color: #374151; line-height: 1.7; font-size: 13px; }
    .info-box .highlight { font-weight: 700; color: #1a1a1a; font-size: 14px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    thead th { background: #f3f4f6; padding: 10px 8px; text-align: left; font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; }
    thead th:nth-child(2) { text-align: center; }
    thead th:nth-child(3), thead th:nth-child(4) { text-align: right; }
    .totals { margin-left: auto; width: 280px; }
    .totals-row { display: flex; justify-content: space-between; padding: 6px 0; color: #555; font-size: 13px; }
    .totals-row.total { border-top: 2px solid #e5e7eb; margin-top: 8px; padding-top: 12px; font-size: 16px; font-weight: 800; color: #1a1a1a; }
    .totals-row.free { color: #10b981; font-weight: 600; }
    .badge { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; background: #dbeafe; color: #1d4ed8; }
    .footer { margin-top: 36px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #9ca3af; font-size: 12px; }
    @media print {
      body { padding: 20px; }
      @page { margin: 1cm; size: A4; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">Boutique<span>E-commerce</span></div>
    <div class="receipt-title">
      <h2>Facture</h2>
      <p>N° ${order.id.slice(0, 8).toUpperCase()}</p>
      <p>${new Date(order.createdAt).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
    </div>
  </div>

  <div class="grid">
    <div class="info-box">
      <h3>Facturé et Livré à</h3>
      <p class="highlight">${order.shippingName}</p>
      <p>${order.shippingStreet}<br/>
      ${order.shippingPostal} ${order.shippingCity}<br/>
      ${order.shippingCountry}<br/>
      ${order.shippingPhone}</p>
    </div>
    <div class="info-box">
      <h3>Détails</h3>
      <p><strong>Statut :</strong> <span class="badge">${getStatusText(order.status)}</span></p>
      <p style="margin-top:8px;"><strong>Mode de paiement :</strong><br/>${getPaymentMethodText(order.paymentMethod)}</p>
      <p style="margin-top:8px;"><strong>Email :</strong><br/>${order.shippingEmail}</p>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Article</th>
        <th>Qté</th>
        <th>Prix unitaire</th>
        <th>Total</th>
      </tr>
    </thead>
    <tbody>
      ${itemsHtml}
    </tbody>
  </table>

  <div class="totals">
    <div class="totals-row">
      <span>Sous-total</span>
      <span>${order.subtotal.toFixed(2)} €</span>
    </div>
    <div class="totals-row ${order.shippingCost === 0 ? 'free' : ''}">
      <span>Livraison</span>
      <span>${order.shippingCost === 0 ? 'Gratuite' : order.shippingCost.toFixed(2) + ' €'}</span>
    </div>
    <div class="totals-row total">
      <span>Total TTC</span>
      <span>${order.total.toFixed(2)} €</span>
    </div>
  </div>

  <div class="footer">
    <p>Boutique E-commerce - Facture générée le ${new Date().toLocaleDateString('fr-FR')}</p>
    <p style="margin-top:4px;">Pour toute question : contact@boutique.com</p>
  </div>

  <script>
    window.onload = function() {
      window.print();
    };
  </script>
</body>
</html>`

    printWindow.document.write(html)
    printWindow.document.close()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Gestion des commandes</h1>
              <p className="text-gray-600 text-lg">
                {orders.length} commande{orders.length > 1 ? 's' : ''} au total
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => window.location.reload()}
                className="flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Actualiser
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">En attente</p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {orders.filter(o => o.status === 'PENDING').length}
                    </p>
                  </div>
                  <Clock className="w-8 h-8 text-yellow-600 opacity-20" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">En traitement</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {orders.filter(o => o.status === 'PROCESSING').length}
                    </p>
                  </div>
                  <RefreshCw className="w-8 h-8 text-blue-600 opacity-20" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Livrées</p>
                    <p className="text-2xl font-bold text-green-600">
                      {orders.filter(o => o.status === 'DELIVERED').length}
                    </p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-600 opacity-20" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Annulées</p>
                    <p className="text-2xl font-bold text-red-600">
                      {orders.filter(o => o.status === 'CANCELLED').length}
                    </p>
                  </div>
                  <XCircle className="w-8 h-8 text-red-600 opacity-20" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Filters */}
        <Card className="bg-white border-0 shadow-sm mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Filter className="w-5 h-5 text-gray-500" />
              <h3 className="font-semibold text-gray-900">Filtres et recherche</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              <div className="relative md:col-span-2">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Rechercher par commande, client, produit..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-11 border-gray-200 focus:border-blue-500"
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-11 border-gray-200">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="PENDING">En attente</SelectItem>
                  <SelectItem value="PROCESSING">En traitement</SelectItem>
                  <SelectItem value="SHIPPED">Expédiée</SelectItem>
                  <SelectItem value="DELIVERED">Livrée</SelectItem>
                  <SelectItem value="CANCELLED">Annulée</SelectItem>
                </SelectContent>
              </Select>

              <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                <SelectTrigger className="h-11 border-gray-200">
                  <SelectValue placeholder="Paiement" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les paiements</SelectItem>
                  <SelectItem value="COD">Paiement à la livraison</SelectItem>
                  <SelectItem value="CARD">Carte bancaire</SelectItem>
                  <SelectItem value="PAYPAL">PayPal</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="h-11 border-gray-200">
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="created-desc">Plus récentes</SelectItem>
                  <SelectItem value="created-asc">Plus anciennes</SelectItem>
                  <SelectItem value="total-desc">Prix décroissant</SelectItem>
                  <SelectItem value="total-asc">Prix croissant</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('')
                  setStatusFilter('all')
                  setPaymentFilter('all')
                  setSortBy('created-desc')
                }}
                className="h-11 border-gray-200 hover:bg-gray-50"
              >
                <Filter className="w-4 h-4 mr-2" />
                Réinitialiser
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <Card className="bg-white border-0 shadow-sm">
            <CardContent className="p-12">
              <div className="text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {orders.length === 0 ? 'Aucune commande' : 'Aucune commande trouvée'}
                </h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  {orders.length === 0 
                    ? 'Aucune commande n\'a été passée pour le moment'
                    : 'Essayez de modifier vos filtres de recherche pour trouver la commande que vous cherchez'
                  }
                </p>
                {orders.length > 0 && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm('')
                      setStatusFilter('all')
                      setPaymentFilter('all')
                      setSortBy('created-desc')
                    }}
                    className="flex items-center gap-2 mx-auto"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Réinitialiser les filtres
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <Card key={order.id} className="bg-white border-0 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden">
                <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-3 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <h3 className="font-bold text-lg text-gray-900">
                        #{order.id.slice(-8)}
                      </h3>
                      <Badge className={`${getStatusColor(order.status)} border-0 font-medium`}>
                        {getStatusText(order.status)}
                      </Badge>
                      <Badge variant="outline" className="border-gray-200">
                        {getPaymentMethodText(order.paymentMethod)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-lg font-bold text-gray-900">
                      <DollarSign className="w-5 h-5 text-green-600" />
                      {order.total.toFixed(2)} €
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Order Info */}
                    <div className="lg:col-span-2 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <Calendar className="w-5 h-5 text-blue-600" />
                          <div>
                            <p className="text-xs text-gray-600">Date</p>
                            <p className="font-medium text-sm">{new Date(order.createdAt).toLocaleDateString('fr-FR')}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <Package className="w-5 h-5 text-purple-600" />
                          <div>
                            <p className="text-xs text-gray-600">Articles</p>
                            <p className="font-medium text-sm">{order.items.length} article{order.items.length > 1 ? 's' : ''}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <User className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="text-xs text-gray-600">Client</p>
                            <p className="font-medium text-sm line-clamp-1">{order.shippingName}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <User className="w-5 h-5 text-gray-400 mt-0.5" />
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{order.shippingName}</p>
                            <p className="text-sm text-gray-600">{order.shippingEmail}</p>
                            <p className="text-sm text-gray-600">{order.shippingPhone}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">
                              {order.shippingStreet}, {order.shippingCity}
                            </p>
                            <p className="text-sm text-gray-600">
                              {order.shippingPostal}, {order.shippingCountry}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-3">
                      <Link href={`/admin/orders/${order.id}`}>
                        <Button className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white">
                          <Eye className="w-4 h-4 mr-2" />
                          Voir les détails
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>

                      {getNextStatusOptions(order.status).length > 0 && (
                        <Select onValueChange={(value) => updateOrderStatus(order.id, value)} disabled={isUpdating}>
                          <SelectTrigger className="w-full h-11 border-gray-200">
                            <SelectValue placeholder="Mettre à jour le statut" />
                          </SelectTrigger>
                          <SelectContent>
                            {getNextStatusOptions(order.status).map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}

                      <Button 
                        variant="outline" 
                        className="w-full h-11 border-gray-200 hover:bg-gray-50"
                        onClick={() => handleDownloadInvoice(order)}
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Télécharger la facture
                      </Button>
                    </div>
                  </div>

                  {/* Products preview */}
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <div className="flex items-center gap-3 mb-3">
                      <Package className="w-5 h-5 text-gray-400" />
                      <h4 className="font-medium text-gray-900">Articles dans cette commande</h4>
                    </div>
                    <div className="flex gap-4 overflow-x-auto pb-2">
                      {order.items.slice(0, 3).map((item, index) => (
                        <div key={index} className="flex items-center gap-3 flex-shrink-0 p-3 bg-gray-50 rounded-lg">
                          {item.productImage ? (
                            <img
                              src={item.productImage}
                              alt={item.productName}
                              className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                              <Package className="w-6 h-6 text-gray-400" />
                            </div>
                          )}
                          <div>
                            <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.productName}</p>
                            <p className="text-xs text-gray-600">
                              {item.quantity}x {item.price.toFixed(2)} €
                            </p>
                            {(item.size || item.color) && (
                              <p className="text-xs text-gray-500">
                                {item.size && `Taille: ${item.size}`}
                                {item.size && item.color && ' | '}
                                {item.color && `Couleur: ${item.color}`}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
                          <span className="text-xs font-medium text-gray-600">+{order.items.length - 3}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
