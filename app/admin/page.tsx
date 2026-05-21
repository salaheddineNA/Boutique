'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAdminAuth } from '@/hooks/use-admin-auth'
import { useLogout } from '@/hooks/use-logout'
import { LogoutDialog } from '@/components/ui/logout-dialog'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  Users, 
  ShoppingCart, 
  Package, 
  DollarSign, 
  TrendingUp,
  TrendingDown,
  Eye,
  ArrowRight,
  Activity,
  CreditCard,
  Settings,
  PlusCircle,
  RefreshCw,
  Download,
  Filter,
  Calendar,
  Clock,
  CheckCircle,
  BarChart3,
  Zap,
  Target,
  Award,
  Globe,
  Headphones,
  MessageCircle,
  Shield,
  LogOut
} from 'lucide-react'

interface DashboardStats {
  totalOrders: number
  totalRevenue: number
  totalProducts: number
  totalUsers: number
  unreadMessages: number
  recentOrders: Array<{
    id: string
    status: string
    total: number
    customerName: string
    createdAt: string
  }>
  topProducts: Array<{
    name: string
    sales: number
    revenue: number
  }>
  monthlyRevenue: Array<{
    month: string
    revenue: number
    orders: number
  }>
  orderStatus: Array<{
    status: string
    count: number
    color: string
  }>
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false)
  const router = useRouter()
  const { logout, isLoggingOut } = useLogout()

  // Use admin auth hook
  useAdminAuth()

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch('/api/admin/dashboard')

      if (response.ok) {
        const data = await response.json()
        setStats(data)
      } else if (response.status === 401) {
        router.push('/admin/login')
      }
    } catch (error) {
      console.error('Error fetching dashboard stats:', error)
    } finally {
      setIsLoading(false)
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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Erreur de chargement</h2>
          <p className="text-gray-600">Impossible de charger les statistiques du tableau de bord</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Tableau de bord
                </h1>
                <p className="text-gray-600 mt-3 text-xl">
                  Vue d'ensemble de votre boutique e-commerce
                </p>
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-600">Système en ligne</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    {new Date().toLocaleDateString('fr-FR', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => window.location.reload()}
                  className="bg-white/50 backdrop-blur-sm border-white/30 hover:bg-white/70"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Actualiser
                </Button>
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Exporter
                </Button>
                <Button 
                  variant="destructive"
                  onClick={() => setIsLogoutDialogOpen(true)}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Déconnexion
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="border-0 shadow-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-700 opacity-20"></div>
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
          </div>
          <CardHeader className="relative z-10">
            <CardTitle className="text-2xl flex items-center">
              <Zap className="w-6 h-6 mr-3 text-yellow-300" />
              Actions rapides
            </CardTitle>
            <CardDescription className="text-blue-100 text-lg">
              Accédez rapidement aux fonctionnalités principales
            </CardDescription>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link href="/admin/products/create">
                <Button className="w-full justify-start bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/40 text-white hover:text-white transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                  <PlusCircle className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Ajouter un produit</div>
                    <div className="text-xs text-blue-100">Créer un nouvel article</div>
                  </div>
                </Button>
              </Link>
              <Link href="/admin/orders">
                <Button variant="outline" className="w-full justify-start bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 text-white hover:text-white transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                  <ShoppingCart className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Gérer les commandes</div>
                    <div className="text-xs text-blue-100">Voir les commandes</div>
                  </div>
                </Button>
              </Link>
              <Link href="/admin/users">
                <Button variant="outline" className="w-full justify-start bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 text-white hover:text-white transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                  <Users className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Gérer les utilisateurs</div>
                    <div className="text-xs text-blue-100">Admin et clients</div>
                  </div>
                </Button>
              </Link>
              <Link href="/admin/administrators">
                <Button variant="outline" className="w-full justify-start bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 text-white hover:text-white transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                  <Shield className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Gérer les administrateurs</div>
                    <div className="text-xs text-blue-100">Créer des comptes admin</div>
                  </div>
                </Button>
              </Link>
              <Link href="/admin/messages">
                <Button variant="outline" className="w-full justify-start bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 text-white hover:text-white transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                  <Headphones className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Messages</div>
                    <div className="text-xs text-blue-100">Support client</div>
                  </div>
                </Button>
              </Link>
              <Link href="/admin/settings">
                <Button variant="outline" className="w-full justify-start bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 text-white hover:text-white transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                  <Settings className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Paramètres</div>
                    <div className="text-xs text-blue-100">Email et mot de passe</div>
                  </div>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-0 shadow-lg bg-white/80 backdrop-blur-sm m-5">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-0 group-hover:opacity-5 rounded-lg transition-opacity duration-500"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-gray-700">Commandes totales</CardTitle>
              <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-gray-900">{stats.totalOrders}</div>
              <div className="flex items-center mt-4 text-sm">
                <div className="flex items-center text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span className="font-medium">+12%</span>
                </div>
                <span className="text-gray-500 ml-2">vs mois dernier</span>
              </div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-0 shadow-lg bg-white/80 backdrop-blur-sm m-5">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600 opacity-0 group-hover:opacity-5 rounded-lg transition-opacity duration-500"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-gray-700">Revenus totaux</CardTitle>
              <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-gray-900">{stats.totalRevenue.toFixed(2)} €</div>
              <div className="flex items-center mt-4 text-sm">
                <div className="flex items-center text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span className="font-medium">+8%</span>
                </div>
                <span className="text-gray-500 ml-2">vs mois dernier</span>
              </div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-0 shadow-lg bg-white/80 backdrop-blur-sm m-5">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-600 opacity-0 group-hover:opacity-5 rounded-lg transition-opacity duration-500"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-gray-700">Produits</CardTitle>
              <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Package className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-gray-900">{stats.totalProducts}</div>
              <div className="flex items-center mt-4 text-sm">
                <div className="flex items-center text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span className="font-medium">+3</span>
                </div>
                <span className="text-gray-500 ml-2">nouveaux ce mois</span>
              </div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-0 shadow-lg bg-white/80 backdrop-blur-sm m-5">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 opacity-0 group-hover:opacity-5 rounded-lg transition-opacity duration-500"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-gray-700">Utilisateurs</CardTitle>
              <div className="p-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-gray-900">{stats.totalUsers}</div>
              <div className="flex items-center mt-4 text-sm">
                <div className="flex items-center text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span className="font-medium">+15%</span>
                </div>
                <span className="text-gray-500 ml-2">vs mois dernier</span>
              </div>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-0 shadow-lg bg-white/80 backdrop-blur-sm m-5">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-600 opacity-0 group-hover:opacity-5 rounded-lg transition-opacity duration-500"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-gray-700">Messages non lus</CardTitle>
              <div className="p-3 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-gray-900">{stats.unreadMessages || 0}</div>
              <div className="flex items-center mt-4 text-sm">
                <div className="flex items-center text-red-600 bg-red-50 px-2 py-1 rounded-full">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span className="font-medium">Nouveaux</span>
                </div>
                <Link href="/admin/messages" className="text-blue-600 hover:text-blue-800 ml-2 underline">
                  Voir tous
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Revenue Chart */}
          <Card className="shadow-xl border-0 hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm m-5">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                    <BarChart3 className="w-6 h-6 mr-3 text-blue-600" />
                    Revenus mensuels
                  </CardTitle>
                  <CardDescription className="text-gray-600 mt-2">Évolution des revenus sur 6 mois</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="border-gray-200 hover:bg-gray-50">
                  <Filter className="w-4 h-4 mr-2" />
                  Filtrer
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={stats.monthlyRevenue}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    formatter={(value) => `${value} €`}
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: 'none', 
                      borderRadius: '12px',
                      color: '#f3f4f6',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#3b82f6" 
                    strokeWidth={4}
                    dot={{ fill: '#3b82f6', r: 8, strokeWidth: 2 }}
                    activeDot={{ r: 10 }}
                    fill="url(#colorRevenue)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Order Status Chart */}
          <Card className="shadow-xl border-0 hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm m-5">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                    <Target className="w-6 h-6 mr-3 text-purple-600" />
                    Statut des commandes
                  </CardTitle>
                  <CardDescription className="text-gray-600 mt-2">Répartition par statut</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="border-gray-200 hover:bg-gray-50">
                  <Eye className="w-4 h-4 mr-2" />
                  Détails
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <defs>
                    <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.6}/>
                    </linearGradient>
                    <linearGradient id="colorProcessing" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.6}/>
                    </linearGradient>
                    <linearGradient id="colorDelivered" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.6}/>
                    </linearGradient>
                  </defs>
                  <Pie
                    data={stats.orderStatus}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ status, count }) => `${getStatusText(status)}: ${count}`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {stats.orderStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: 'none', 
                      borderRadius: '12px',
                      color: '#f3f4f6',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Orders & Top Products */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <Card className="shadow-xl border-0 hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm m-5">
            <CardHeader className="flex flex-row items-center justify-between pb-6">
              <div>
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                  <Clock className="w-6 h-6 mr-3 text-blue-600" />
                  Commandes récentes
                </CardTitle>
                <CardDescription className="text-gray-600 mt-2">Dernières commandes passées</CardDescription>
              </div>
              <Link href="/admin/orders">
                <Button variant="outline" size="sm" className="border-gray-200 hover:bg-blue-50 transition-colors">
                  <Eye className="w-4 h-4 mr-2" />
                  Voir tout
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.recentOrders.slice(0, 5).map((order, index) => (
                  <div key={order.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 border border-transparent hover:border-blue-200">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">#{order.id.slice(-8)}</p>
                        <p className="text-sm text-gray-600">{order.customerName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={`${getStatusColor(order.status)} font-medium px-3 py-1 border-0`}>
                        {getStatusText(order.status)}
                      </Badge>
                      <p className="text-sm font-bold mt-2 text-gray-900">{order.total.toFixed(2)} €</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Products */}
          <Card className="shadow-xl border-0 hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm m-5">
            <CardHeader className="flex flex-row items-center justify-between pb-6">
              <div>
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                  <Award className="w-6 h-6 mr-3 text-purple-600" />
                  Produits populaires
                </CardTitle>
                <CardDescription className="text-gray-600 mt-2">Les plus vendus ce mois</CardDescription>
              </div>
              <Link href="/admin/products">
                <Button variant="outline" size="sm" className="border-gray-200 hover:bg-purple-50 transition-colors">
                  <Eye className="w-4 h-4 mr-2" />
                  Voir tout
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.topProducts.slice(0, 5).map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 border border-transparent hover:border-purple-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.sales} ventes</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">{product.revenue.toFixed(2)} €</p>
                      <div className="flex items-center text-green-600 text-sm mt-1">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        <span>Top</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <LogoutDialog
        isOpen={isLogoutDialogOpen}
        onClose={() => setIsLogoutDialogOpen(false)}
        onConfirm={async () => {
          await logout()
          setIsLogoutDialogOpen(false)
        }}
        isLoading={isLoggingOut}
      />
    </div>
  )
}
