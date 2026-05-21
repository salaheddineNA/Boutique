'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAdminAuth } from '@/hooks/use-admin-auth'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Users, 
  UserPlus, 
  CheckCircle, 
  AlertCircle,
  Mail,
  Shield,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react'

interface Admin {
  id: string
  email: string
  name: string
  role: string
  status: string
  isActive: boolean
  isBlocked: boolean
  createdAt: string
}

export default function AdminAdministrators() {
  const [administrators, setAdministrators] = useState<Admin[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  
  // Form states
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  
  // Action states
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  const [showConfirmDialog, setShowConfirmDialog] = useState<{
    show: boolean
    adminId: string
    adminName: string
    action: string
    actionText: string
  }>({
    show: false,
    adminId: '',
    adminName: '',
    action: '',
    actionText: ''
  })
  
  const router = useRouter()
  const { data: session } = useSession()

  // Use admin auth hook with super admin requirement
  useAdminAuth({ requireSuperAdmin: true })

  useEffect(() => {
    console.log('User is SUPER_ADMIN and not blocked, proceeding to fetch administrators')
    fetchAdministrators()
  }, [])

  const fetchAdministrators = async () => {
    try {
      const response = await fetch('/api/admin/administrators')

      console.log('Fetch administrators response status:', response.status)

      if (response.ok) {
        const data = await response.json()
        console.log('Fetched administrators data:', data)
        setAdministrators(data)
      } else if (response.status === 401) {
        router.push('/admin/login')
      } else if (response.status === 403) {
        router.push('/admin')
      }
    } catch (error) {
      console.error('Error fetching administrators:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name || !email || !password || !confirmPassword) {
      setMessage({ type: 'error', text: 'Tous les champs sont requis' })
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setMessage({ type: 'error', text: 'Veuillez entrer une adresse email valide' })
      return
    }

    // Password validation
    if (password.length < 6) {
      setMessage({ type: 'error', text: 'Le mot de passe doit contenir au moins 6 caractères' })
      return
    }

    if (password !== confirmPassword) {
      setMessage({ type: 'error', text: 'Les mots de passe ne correspondent pas' })
      return
    }

    setIsCreating(true)
    setMessage(null)

    try {
      const response = await fetch('/api/admin/administrators', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          password
        })
      })

      const data = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: 'Administrateur créé avec succès' })
        // Reset form
        setName('')
        setEmail('')
        setPassword('')
        setConfirmPassword('')
        setShowCreateForm(false)
        // Refresh list
        fetchAdministrators()
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur lors de la création de l\'administrateur' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Erreur lors de la création de l\'administrateur' })
    } finally {
      setIsCreating(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusBadge = (admin: Admin) => {
    if (admin.isBlocked) {
      return { color: 'bg-red-100 text-red-800 border-red-200', text: 'Bloqué', icon: '🚫' }
    }
    if (!admin.isActive) {
      return { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', text: 'Inactif', icon: '⏸️' }
    }
    return { color: 'bg-green-100 text-green-800 border-green-200', text: 'Actif', icon: '✅' }
  }


  const handleAction = (adminId: string, adminName: string, action: string, actionText: string) => {
    console.log('handleAction called:', { adminId, adminName, action, actionText })
    setShowConfirmDialog({
      show: true,
      adminId,
      adminName,
      action,
      actionText
    })
  }

  const confirmAction = async () => {
    const { adminId, action } = showConfirmDialog
    setActionLoading(adminId)
    setMessage(null)

    console.log('Executing action:', { action, adminId, adminName: showConfirmDialog.adminName })

    try {
      console.log('Making API request to:', `/api/admin/administrators/${adminId}`)
      
      const response = await fetch(`/api/admin/administrators/${adminId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ action })
      })

      console.log('API response status:', response.status)
      
      const data = await response.json()
      console.log('API response data:', data)

      if (response.ok) {
        setMessage({ type: 'success', text: data.message })
        setShowConfirmDialog({ show: false, adminId: '', adminName: '', action: '', actionText: '' })
        // Attendre un peu avant de rafraîchir pour laisser le temps à la BDD de se mettre à jour
        setTimeout(() => {
          fetchAdministrators()
        }, 500)
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur lors de l\'action' })
      }
    } catch (error) {
      console.error('Action error:', error)
      setMessage({ type: 'error', text: 'Erreur lors de l\'action' })
    } finally {
      setActionLoading(null)
    }
  }

  const handleDelete = async (adminId: string, adminName: string) => {
    setActionLoading(adminId)
    setMessage(null)

    console.log('Executing delete:', { adminId, adminName })

    try {
      console.log('Making DELETE API request to:', `/api/admin/administrators/${adminId}`)
      
      const response = await fetch(`/api/admin/administrators/${adminId}`, {
        method: 'DELETE'
      })

      console.log('DELETE API response status:', response.status)
      
      const data = await response.json()
      console.log('DELETE API response data:', data)

      if (response.ok) {
        setMessage({ type: 'success', text: data.message })
        setShowConfirmDialog({ show: false, adminId: '', adminName: '', action: '', actionText: '' })
        // Attendre un peu avant de rafraîchir pour laisser le temps à la BDD de se mettre à jour
        setTimeout(() => {
          fetchAdministrators()
        }, 500)
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur lors de la suppression' })
      }
    } catch (error) {
      console.error('Delete error:', error)
      setMessage({ type: 'error', text: 'Erreur lors de la suppression' })
    } finally {
      setActionLoading(null)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="w-4/5 mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <Link href="/admin">
              <Button variant="outline" className="bg-white/50 backdrop-blur-sm border-white/30 hover:bg-white/70">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour au tableau de bord
              </Button>
            </Link>
            <Button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {showCreateForm ? 'Annuler' : 'Créer un administrateur'}
            </Button>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Gestion des administrateurs
                </h1>
                <p className="text-gray-600 mt-2 text-lg">
                  Créez et gérez les comptes administrateurs
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Message Alert */}
        {message && (
          <Alert className={`mb-6 ${
            message.type === 'success' 
              ? 'bg-green-50 border-green-200 text-green-800' 
              : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            <AlertDescription>{message.text}</AlertDescription>
          </Alert>
        )}

        {/* Create Admin Form */}
        {showCreateForm && (
          <Card className="shadow-xl border-0 hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm mb-8">
            <CardHeader className="pb-6">
              <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                <UserPlus className="w-6 h-6 mr-3 text-blue-600" />
                Créer un nouvel administrateur
              </CardTitle>
              <CardDescription className="text-gray-600">
                Remplissez les informations pour créer un nouveau compte administrateur
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateAdmin} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                      Nom complet
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Entrez le nom de l'administrateur"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Adresse email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Entrez l'adresse email"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Password */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                      Mot de passe
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Entrez le mot de passe"
                        className="pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-gray-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-500" />
                        )}
                      </Button>
                    </div>
                    <p className="text-xs text-gray-500">Minimum 6 caractères</p>
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
                      Confirmer le mot de passe
                    </Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirmez le mot de passe"
                        className="pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4 text-gray-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-500" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isCreating}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-3"
                >
                  {isCreating ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Création en cours...
                    </div>
                  ) : (
                    'Créer l\'administrateur'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Administrators List */}
        <Card className="shadow-xl border-0 hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-6">
            <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
              <Users className="w-6 h-6 mr-3 text-purple-600" />
              Liste des administrateurs ({administrators.length})
            </CardTitle>
            <CardDescription className="text-gray-600">
              Gérez les comptes administrateurs existants
            </CardDescription>
          </CardHeader>
          <CardContent>
            {administrators.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Aucun administrateur trouvé</p>
                <p className="text-gray-400 mt-2">Créez votre premier administrateur pour commencer</p>
              </div>
            ) : (
              <div className="space-y-4">
                {administrators.map((admin) => {
                    const currentUser = session?.user
                    const isCurrentUser = currentUser?.id === admin.id
                    const statusBadge = getStatusBadge(admin)
                    
                    console.log('Rendering admin:', {
                      adminId: admin.id,
                      adminName: admin.name,
                      adminRole: admin.role,
                      currentUser: currentUser,
                      isCurrentUser,
                      shouldShowActions: !isCurrentUser,
                      canDelete: admin.role !== 'SUPER_ADMIN'
                    })
                    
                    return (
                      <div key={admin.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 border border-transparent hover:border-blue-200">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                            {admin.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-gray-900 text-lg">{admin.name}</p>
                              {isCurrentUser && (
                                <Badge className="bg-blue-100 text-blue-800 border-blue-200 text-xs">
                                  Vous
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Mail className="w-4 h-4" />
                              {admin.email}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                              <Shield className="w-3 h-3" />
                              {admin.role}
                              <span>•</span>
                              {formatDate(admin.createdAt)}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={`${statusBadge.color} border`}>
                            <span className="mr-1">{statusBadge.icon}</span>
                            {statusBadge.text}
                          </Badge>
                          <Badge className={`${admin.role === 'SUPER_ADMIN' ? 'bg-red-100 text-red-800 border-red-200' : 'bg-purple-100 text-purple-800 border-purple-200'}`}>
                            {admin.role === 'SUPER_ADMIN' ? '👑 Super Admin' : admin.role}
                          </Badge>
                          
                          {!isCurrentUser && (
                            <div className="flex items-center gap-1">
                              {admin.isActive && !admin.isBlocked && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleAction(admin.id, admin.name, 'deactivate', 'désactiver')}
                                  className="h-8 px-2 text-xs hover:bg-yellow-50 hover:border-yellow-300"
                                  disabled={actionLoading === admin.id}
                                >
                                  ⏸️
                                </Button>
                              )}
                              
                              {(!admin.isActive || admin.isBlocked) && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleAction(admin.id, admin.name, 'activate', 'activer')}
                                  className="h-8 px-2 text-xs hover:bg-green-50 hover:border-green-300"
                                  disabled={actionLoading === admin.id}
                                >
                                  ✅
                                </Button>
                              )}
                              
                              {!admin.isBlocked && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleAction(admin.id, admin.name, 'block', 'bloquer')}
                                  className="h-8 px-2 text-xs hover:bg-red-50 hover:border-red-300"
                                  disabled={actionLoading === admin.id}
                                >
                                  🚫
                                </Button>
                              )}
                              
                              {admin.isBlocked && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleAction(admin.id, admin.name, 'unblock', 'débloquer')}
                                  className="h-8 px-2 text-xs hover:bg-blue-50 hover:border-blue-300"
                                  disabled={actionLoading === admin.id}
                                >
                                  🔓
                                </Button>
                              )}
                              
                              {/* Only show delete button for regular admins, not Super Admins */}
                              {admin.role !== 'SUPER_ADMIN' && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleAction(admin.id, admin.name, 'delete', 'supprimer')}
                                  className="h-8 px-2 text-xs hover:bg-red-50 hover:border-red-300"
                                  disabled={actionLoading === admin.id}
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Confirmation Dialog */}
        {showConfirmDialog.show && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 max-w-md mx-4 shadow-2xl">
              <div className="text-center">
                <div className="text-4xl mb-4">
                  {showConfirmDialog.action === 'delete' ? '⚠️' : 
                   showConfirmDialog.action === 'block' ? '🚫' :
                   showConfirmDialog.action === 'deactivate' ? '⏸️' : '✅'}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Confirmer l'action
                </h3>
                <p className="text-gray-600 mb-6">
                  Êtes-vous sûr de vouloir {showConfirmDialog.actionText} l'administrateur 
                  <span className="font-semibold"> {showConfirmDialog.adminName}</span> ?
                  {showConfirmDialog.action === 'delete' && (
                    <span className="block mt-2 text-red-600 font-medium">
                      Cette action est irréversible !
                    </span>
                  )}
                </p>
                <div className="flex gap-3 justify-center">
                  <Button
                    variant="outline"
                    onClick={() => setShowConfirmDialog({ show: false, adminId: '', adminName: '', action: '', actionText: '' })}
                    disabled={actionLoading === showConfirmDialog.adminId}
                  >
                    Annuler
                  </Button>
                  <Button
                    onClick={() => showConfirmDialog.action === 'delete' 
                      ? handleDelete(showConfirmDialog.adminId, showConfirmDialog.adminName)
                      : confirmAction()
                    }
                    disabled={actionLoading === showConfirmDialog.adminId}
                    className={
                      showConfirmDialog.action === 'delete' || showConfirmDialog.action === 'block' 
                        ? 'bg-red-600 hover:bg-red-700' 
                        : showConfirmDialog.action === 'deactivate'
                        ? 'bg-yellow-600 hover:bg-yellow-700'
                        : 'bg-green-600 hover:bg-green-700'
                    }
                  >
                    {actionLoading === showConfirmDialog.adminId ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Traitement...
                      </div>
                    ) : (
                      showConfirmDialog.action === 'delete' ? 'Supprimer' :
                      showConfirmDialog.action === 'block' ? 'Bloquer' :
                      showConfirmDialog.action === 'deactivate' ? 'Désactiver' : 'Activer'
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
