'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAdminAuth } from '@/hooks/use-admin-auth'
import { useSession } from 'next-auth/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, CheckCircle, AlertCircle, Mail, Shield, Trash2 } from 'lucide-react'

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

export default function AdminDebug() {
  const [administrators, setAdministrators] = useState<Admin[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [currentUser, setCurrentUser] = useState<any>(null)
  
  const router = useRouter()
  const { data: session } = useSession()

  // Use admin auth hook with super admin requirement
  useAdminAuth({ requireSuperAdmin: true })

  useEffect(() => {
    if (session?.user) {
      setCurrentUser(session.user)
      console.log('=== DEBUG INFO ===')
      console.log('User from session:', session.user)
      console.log('User role:', session.user.role)
      fetchAdministrators()
    }
  }, [session])

  const fetchAdministrators = async () => {
    console.log('=== FETCHING ADMINISTRATORS ===')
    try {
      const response = await fetch('/api/admin/administrators')

      console.log('Fetch response status:', response.status)
      console.log('Fetch response ok:', response.ok)

      if (response.ok) {
        const data = await response.json()
        console.log('Fetched administrators:', data)
        setAdministrators(data)
      } else if (response.status === 403) {
        console.log('403 - redirecting to admin')
        router.push('/admin')
      }
    } catch (error) {
      console.error('Error fetching administrators:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const testAction = async (adminId: string, action: string) => {
    console.log('=== TESTING ACTION ===')
    console.log('Admin ID:', adminId)
    console.log('Action:', action)
    console.log('Current user:', currentUser)

    try {
      console.log('Making API request...')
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
        console.log('Action successful, refreshing...')
        setTimeout(() => {
          fetchAdministrators()
        }, 1000)
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur' })
      }
    } catch (error) {
      console.error('Action error:', error)
      setMessage({ type: 'error', text: 'Erreur' })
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/admin">
            <Button variant="outline" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </Link>
          
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">DEBUG - Gestion des administrateurs</CardTitle>
              <CardDescription>
                Page de debug pour tester les actions Super Admin
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
                <strong>Info Debug:</strong><br/>
                User: {currentUser?.name} ({currentUser?.role})<br/>
                Admins count: {administrators.length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Message */}
        {message && (
          <div className={`mb-6 p-4 rounded ${
            message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {message.text}
          </div>
        )}

        {/* Administrators List */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Administrateurs ({administrators.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {administrators.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Aucun administrateur trouvé</p>
              </div>
            ) : (
              <div className="space-y-4">
                {administrators.map((admin) => {
                  const isCurrentUser = currentUser?.id === admin.id
                  
                  return (
                    <div key={admin.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-bold">{admin.name}</p>
                            {isCurrentUser && (
                              <Badge className="bg-blue-100 text-blue-800">VOUS</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">{admin.email}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                            <Shield className="w-3 h-3" />
                            {admin.role}
                            <span>•</span>
                            Status: {admin.status}
                            <span>•</span>
                            Active: {admin.isActive ? 'Oui' : 'Non'}
                            <span>•</span>
                            Blocked: {admin.isBlocked ? 'Oui' : 'Non'}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Badge className={
                            admin.isBlocked ? 'bg-red-100 text-red-800' :
                            !admin.isActive ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }>
                            {admin.isBlocked ? 'Bloqué' : !admin.isActive ? 'Inactif' : 'Actif'}
                          </Badge>
                          
                          {!isCurrentUser && (
                            <div className="flex items-center gap-1">
                              {admin.isActive && !admin.isBlocked && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => testAction(admin.id, 'deactivate')}
                                  className="h-8 px-2"
                                >
                                  ⏸️ Désactiver
                                </Button>
                              )}
                              
                              {(!admin.isActive || admin.isBlocked) && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => testAction(admin.id, 'activate')}
                                  className="h-8 px-2"
                                >
                                  ✅ Activer
                                </Button>
                              )}
                              
                              {!admin.isBlocked && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => testAction(admin.id, 'block')}
                                  className="h-8 px-2"
                                >
                                  🚫 Bloquer
                                </Button>
                              )}
                              
                              {admin.isBlocked && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => testAction(admin.id, 'unblock')}
                                  className="h-8 px-2"
                                >
                                  🔓 Débloquer
                                </Button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
