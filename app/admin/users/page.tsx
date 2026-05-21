'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAdminAuth } from '@/hooks/use-admin-auth'
import { useSession } from 'next-auth/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Users, 
  CheckCircle, 
  AlertCircle,
  Mail,
  Shield,
  Trash2,
  Search,
  Filter,
  Download
} from 'lucide-react'

interface User {
  id: string
  email: string
  name: string
  role: string
  status: string
  isActive: boolean
  isBlocked: boolean
  createdAt: string
}

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [filteredUsers, setFilteredUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  
  // Action states
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  const [showConfirmDialog, setShowConfirmDialog] = useState<{
    show: boolean
    userId: string
    userName: string
    action: string
    actionText: string
  }>({
    show: false,
    userId: '',
    userName: '',
    action: '',
    actionText: ''
  })
  
  const router = useRouter()
  const { data: session } = useSession()

  // Use admin auth hook with super admin requirement
  useAdminAuth({ requireSuperAdmin: true })

  useEffect(() => {
    fetchUsers()
  }, [])

  useEffect(() => {
    // Filter users based on search term
    const filtered = users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredUsers(filtered)
  }, [users, searchTerm])

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/admin/users')

      if (response.ok) {
        const data = await response.json()
        setUsers(data)
        setFilteredUsers(data)
      } else if (response.status === 403) {
        router.push('/admin')
      }
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setIsLoading(false)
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

  const getStatusBadge = (user: User) => {
    if (user.isBlocked) {
      return { color: 'bg-red-100 text-red-800 border-red-200', text: 'Bloqué', icon: '🚫' }
    }
    if (!user.isActive) {
      return { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', text: 'Inactif', icon: '⏸️' }
    }
    return { color: 'bg-green-100 text-green-800 border-green-200', text: 'Actif', icon: '✅' }
  }


  const handleAction = (userId: string, userName: string, action: string, actionText: string) => {
    setShowConfirmDialog({
      show: true,
      userId,
      userName,
      action,
      actionText
    })
  }

  const confirmAction = async () => {
    const { userId, action } = showConfirmDialog
    setActionLoading(userId)
    setMessage(null)

    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ action })
      })

      const data = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: data.message })
        setShowConfirmDialog({ show: false, userId: '', userName: '', action: '', actionText: '' })
        fetchUsers()
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur lors de l\'action' })
      }
    } catch (error) {
      console.error('User action error:', error)
      setMessage({ type: 'error', text: 'Erreur lors de l\'action' })
    } finally {
      setActionLoading(null)
    }
  }

  const handleDelete = async (userId: string, userName: string) => {
    setActionLoading(userId)
    setMessage(null)

    try {
      const response = await fetch(`/api/admin/users/${userId}/block`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
      })

      const data = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: data.message })
        setShowConfirmDialog({ show: false, userId: '', userName: '', action: '', actionText: '' })
        fetchUsers()
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur lors de la suppression' })
      }
    } catch (error) {
      console.error('User delete error:', error)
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
            <div className="flex items-center gap-3">
              <Button variant="outline" className="bg-white/50 backdrop-blur-sm border-white/30 hover:bg-white/70">
                <Download className="w-4 h-4 mr-2" />
                Exporter
              </Button>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Gestion des utilisateurs
                </h1>
                <p className="text-gray-600 mt-2 text-lg">
                  Gérez tous les utilisateurs de la plateforme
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

        {/* Search and Filter */}
        <Card className="shadow-xl border-0 hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm mb-8">
          <CardHeader className="pb-6">
            <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
              <Search className="w-6 h-6 mr-3 text-blue-600" />
              Recherche et filtres
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="search" className="text-sm font-medium text-gray-700 mb-2 block">
                  Rechercher un utilisateur
                </Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="search"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Nom, email ou rôle..."
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Users List */}
        <Card className="shadow-xl border-0 hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-6">
            <CardTitle className="text-xl font-bold text-gray-900 flex items-center justify-between">
              <div className="flex items-center">
                <Users className="w-6 h-6 mr-3 text-purple-600" />
                Liste des utilisateurs ({filteredUsers.length})
              </div>
              <div className="text-sm text-gray-500">
                Total: {users.length} utilisateurs
              </div>
            </CardTitle>
            <CardDescription className="text-gray-600">
              Gérez les comptes utilisateurs de la plateforme
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredUsers.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">
                  {searchTerm ? 'Aucun utilisateur trouvé pour cette recherche' : 'Aucun utilisateur trouvé'}
                </p>
                <p className="text-gray-400 mt-2">
                  {searchTerm ? 'Essayez une autre recherche' : 'La plateforme n\'a aucun utilisateur pour le moment'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredUsers.map((user) => {
                    const currentUser = session?.user
                    const isCurrentUser = currentUser?.id === user.id
                    const statusBadge = getStatusBadge(user)
                    
                    return (
                      <div key={user.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 border border-transparent hover:border-blue-200">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-gray-900 text-lg">{user.name}</p>
                              {isCurrentUser && (
                                <Badge className="bg-blue-100 text-blue-800 border-blue-200 text-xs">
                                  Vous
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Mail className="w-4 h-4" />
                              {user.email}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                              <Shield className="w-3 h-3" />
                              {user.role}
                              <span>•</span>
                              {formatDate(user.createdAt)}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={`${statusBadge.color} border`}>
                            <span className="mr-1">{statusBadge.icon}</span>
                            {statusBadge.text}
                          </Badge>
                          <Badge className={`${
                            user.role === 'SUPER_ADMIN' ? 'bg-red-100 text-red-800 border-red-200' :
                            user.role === 'ADMIN' ? 'bg-purple-100 text-purple-800 border-purple-200' :
                            'bg-gray-100 text-gray-800 border-gray-200'
                          }`}>
                            {user.role === 'SUPER_ADMIN' ? '👑 Super Admin' : 
                             user.role === 'ADMIN' ? '🛡️ Admin' : '👤 Utilisateur'}
                          </Badge>
                          
                          {!isCurrentUser && (
                            <div className="flex items-center gap-1">
                              {user.isActive && !user.isBlocked && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleAction(user.id, user.name, 'deactivate', 'désactiver')}
                                  className="h-8 px-2 text-xs hover:bg-yellow-50 hover:border-yellow-300"
                                  disabled={actionLoading === user.id}
                                >
                                  ⏸️
                                </Button>
                              )}
                              
                              {(!user.isActive || user.isBlocked) && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleAction(user.id, user.name, 'activate', 'activer')}
                                  className="h-8 px-2 text-xs hover:bg-green-50 hover:border-green-300"
                                  disabled={actionLoading === user.id}
                                >
                                  ✅
                                </Button>
                              )}
                              
                              {!user.isBlocked && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleAction(user.id, user.name, 'block', 'bloquer')}
                                  className="h-8 px-2 text-xs hover:bg-red-50 hover:border-red-300"
                                  disabled={actionLoading === user.id}
                                >
                                  🚫
                                </Button>
                              )}
                              
                              {user.isBlocked && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleAction(user.id, user.name, 'unblock', 'débloquer')}
                                  className="h-8 px-2 text-xs hover:bg-blue-50 hover:border-blue-300"
                                  disabled={actionLoading === user.id}
                                >
                                  🔓
                                </Button>
                              )}
                              
                              {/* Only show delete button for regular users, not admins */}
                              {user.role === 'USER' && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleAction(user.id, user.name, 'delete', 'supprimer')}
                                  className="h-8 px-2 text-xs hover:bg-red-50 hover:border-red-300"
                                  disabled={actionLoading === user.id}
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
                  Êtes-vous sûr de vouloir {showConfirmDialog.actionText} l'utilisateur 
                  <span className="font-semibold"> {showConfirmDialog.userName}</span> ?
                  {showConfirmDialog.action === 'delete' && (
                    <span className="block mt-2 text-red-600 font-medium">
                      Cette action est irréversible !
                    </span>
                  )}
                </p>
                <div className="flex gap-3 justify-center">
                  <Button
                    variant="outline"
                    onClick={() => setShowConfirmDialog({ show: false, userId: '', userName: '', action: '', actionText: '' })}
                    disabled={actionLoading === showConfirmDialog.userId}
                  >
                    Annuler
                  </Button>
                  <Button
                    onClick={() => showConfirmDialog.action === 'delete' 
                      ? handleDelete(showConfirmDialog.userId, showConfirmDialog.userName)
                      : confirmAction()
                    }
                    disabled={actionLoading === showConfirmDialog.userId}
                    className={
                      showConfirmDialog.action === 'delete' || showConfirmDialog.action === 'block' 
                        ? 'bg-red-600 hover:bg-red-700' 
                        : showConfirmDialog.action === 'deactivate'
                        ? 'bg-yellow-600 hover:bg-yellow-700'
                        : 'bg-green-600 hover:bg-green-700'
                    }
                  >
                    {actionLoading === showConfirmDialog.userId ? (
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
