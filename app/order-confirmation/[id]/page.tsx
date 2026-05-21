'use client'

import { useEffect, useState, useRef } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Package, Truck, Home, ShoppingBag, Download, Printer } from 'lucide-react'

interface Order {
  id: string
  status: string
  total: number
  shippingName: string
  shippingEmail: string
  shippingPhone: string
  shippingStreet: string
  shippingCity: string
  shippingPostal: string
  shippingCountry: string
  createdAt: string
  items: Array<{
    id: string
    productName: string
    quantity: number
    price: number
    productImage: string
    size?: string
    color?: string
  }>
}

export default function OrderConfirmationPage() {
  const params = useParams()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const printRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (params.id) {
      fetchOrder()
    }
  }, [params.id])

  const fetchOrder = async () => {
    try {
      const response = await fetch(`/api/orders/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setOrder(data)
      }
    } catch (error) {
      console.error('Error fetching order:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadPDF = () => {
    if (!order) return

    const subtotal = order.total - 5.99
    const shippingCost = order.total > 50 ? 0 : 5.99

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
  <title>Reçu Commande #${order.id.slice(0, 8).toUpperCase()}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #333; background: #fff; padding: 40px; font-size: 14px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; padding-bottom: 24px; border-bottom: 2px solid #eee; }
    .brand { font-size: 26px; font-weight: 800; color: #1a1a1a; letter-spacing: -0.5px; }
    .brand span { color: #6366f1; }
    .receipt-title { text-align: right; }
    .receipt-title h2 { font-size: 20px; font-weight: 700; color: #1a1a1a; }
    .receipt-title p { font-size: 12px; color: #888; margin-top: 4px; }
    .success-banner { background: linear-gradient(135deg, #ecfdf5, #d1fae5); border-left: 4px solid #10b981; padding: 14px 18px; border-radius: 8px; margin-bottom: 28px; display: flex; align-items: center; gap: 10px; }
    .success-banner svg { color: #10b981; }
    .success-banner p { color: #065f46; font-weight: 600; font-size: 15px; }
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
      <h2>Reçu de commande</h2>
      <p>N° ${order.id.slice(0, 8).toUpperCase()}</p>
      <p>${new Date(order.createdAt).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
    </div>
  </div>

  <div class="success-banner">
    <p>✓ Commande confirmée — Merci pour votre achat !</p>
  </div>

  <div class="grid">
    <div class="info-box">
      <h3>Livraison à</h3>
      <p class="highlight">${order.shippingName}</p>
      <p>${order.shippingStreet}<br/>
      ${order.shippingPostal} ${order.shippingCity}<br/>
      ${order.shippingCountry}<br/>
      ${order.shippingPhone}</p>
    </div>
    <div class="info-box">
      <h3>Informations commande</h3>
      <p><strong>Statut :</strong> <span class="badge">${getStatusText(order.status)}</span></p>
      <p style="margin-top:8px;"><strong>Mode de paiement :</strong><br/>Paiement à la livraison</p>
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
      <span>${subtotal.toFixed(2)} €</span>
    </div>
    <div class="totals-row ${shippingCost === 0 ? 'free' : ''}">
      <span>Livraison</span>
      <span>${shippingCost === 0 ? 'Gratuite' : `${shippingCost.toFixed(2)} €`}</span>
    </div>
    <div class="totals-row total">
      <span>Total TTC</span>
      <span>${order.total.toFixed(2)} €</span>
    </div>
  </div>

  <div class="footer">
    <p>Ce document tient lieu de reçu — Boutique E-commerce</p>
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

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3 mx-auto"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Commande non trouvée</h2>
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800'
      case 'CONFIRMED': return 'bg-blue-100 text-blue-800'
      case 'PROCESSING': return 'bg-purple-100 text-purple-800'
      case 'SHIPPED': return 'bg-indigo-100 text-indigo-800'
      case 'DELIVERED': return 'bg-green-100 text-green-800'
      case 'CANCELLED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8" ref={printRef}>
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Commande confirmée!</h1>
        <p className="text-gray-600">
          Merci pour votre commande. Nous vous enverrons une confirmation par email.
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Numéro de commande: <span className="font-mono font-semibold">{order.id}</span>
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Détails de la commande */}
        <div className="lg:col-span-2 space-y-6">
          {/* Articles commandés */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Articles commandés ({order.items.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-start gap-4">
                  <div className="relative w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.productImage}
                      alt={item.productName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium">{item.productName}</h4>
                    <div className="text-sm text-gray-500 mb-1">
                      {item.size && <span>Taille: {item.size}</span>}
                      {item.size && item.color && <span> • </span>}
                      {item.color && <span>Couleur: {item.color}</span>}
                      <span> • Quantité: {item.quantity}</span>
                    </div>
                    <div className="font-medium text-primary">
                      {(item.price * item.quantity).toFixed(2)} €
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Informations de livraison */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Adresse de livraison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <p className="font-medium">{order.shippingName}</p>
                <p className="text-gray-600">{order.shippingStreet}</p>
                <p className="text-gray-600">
                  {order.shippingPostal} {order.shippingCity}
                </p>
                <p className="text-gray-600">{order.shippingCountry}</p>
                <p className="text-gray-600">{order.shippingPhone}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Résumé */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            {/* Statut */}
            <Card>
              <CardHeader>
                <CardTitle>Statut de la commande</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge className={getStatusColor(order.status)}>
                  {getStatusText(order.status)}
                </Badge>
                <p className="text-sm text-gray-500 mt-2">
                  Commande passée le {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                </p>
              </CardContent>
            </Card>

            {/* Résumé du paiement */}
            <Card>
              <CardHeader>
                <CardTitle>Résumé du paiement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span>{(order.total - 5.99).toFixed(2)} €</span>
                </div>
                <div className="flex justify-between">
                  <span>Livraison</span>
                  <span>5.99 €</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{order.total.toFixed(2)} €</span>
                  </div>
                </div>
                <div className="text-sm text-gray-500 pt-2">
                  <p>Paiement à la livraison</p>
                  <p>Vous paierez lorsque vous recevrez votre commande</p>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="space-y-3">
              {/* Bouton PDF */}
              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                size="lg"
                onClick={handleDownloadPDF}
              >
                <Download className="mr-2 h-4 w-4" />
                Télécharger le reçu PDF
              </Button>

              <Button className="w-full" asChild>
                <Link href="/products">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Continuer mes achats
                </Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/">
                  <Home className="mr-2 h-4 w-4" />
                  Retour à l'accueil
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function getStatusText(status: string) {
  switch (status) {
    case 'PENDING': return 'En attente'
    case 'CONFIRMED': return 'Confirmée'
    case 'PROCESSING': return 'En préparation'
    case 'SHIPPED': return 'Expédiée'
    case 'DELIVERED': return 'Livrée'
    case 'CANCELLED': return 'Annulée'
    default: return status
  }
}
