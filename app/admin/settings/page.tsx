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
import { 
  ArrowLeft, 
  Settings, 
  Key, 
  CheckCircle, 
  AlertCircle,
  Eye,
  EyeOff,
  Mail
} from 'lucide-react'

interface User {
  id: string
  email: string
  name: string
  role: string
}

export default function AdminSettings() {
  const [user, setUser] = useState<User | null>(null)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  
  // Email and password change states
  const [newEmail, setNewEmail] = useState('')
  const [confirmEmail, setConfirmEmail] = useState('')
  const [currentPasswordForEmail, setCurrentPasswordForEmail] = useState('')
  const [newPasswordForEmail, setNewPasswordForEmail] = useState('')
  const [confirmPasswordForEmail, setConfirmPasswordForEmail] = useState('')
  const [showCurrentPasswordForEmail, setShowCurrentPasswordForEmail] = useState(false)
  const [showNewPasswordForEmail, setShowNewPasswordForEmail] = useState(false)
  const [showConfirmPasswordForEmail, setShowConfirmPasswordForEmail] = useState(false)
  const [isEmailLoading, setIsEmailLoading] = useState(false)
  
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [activeTab, setActiveTab] = useState<'password' | 'email'>('password')
  const router = useRouter()
  const { data: session } = useSession()

  // Use admin auth hook
  useAdminAuth()

  useEffect(() => {
    if (session?.user) {
      setUser(session.user as User)
    }
  }, [session])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!currentPassword || !newPassword || !confirmPassword) {
      setMessage({ type: 'error', text: 'Tous les champs sont requis' })
      return
    }

    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'Les nouveaux mots de passe ne correspondent pas' })
      return
    }

    if (newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Le nouveau mot de passe doit contenir au moins 6 caractères' })
      return
    }

    setIsLoading(true)
    setMessage(null)

    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          currentPassword,
          newPassword
        })
      })

      const data = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: 'Mot de passe changé avec succès' })
        setCurrentPassword('')
        setNewPassword('')
        setConfirmPassword('')
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur lors du changement de mot de passe' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Erreur lors du changement de mot de passe' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleEmailAndPasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newEmail || !confirmEmail || !currentPasswordForEmail || !newPasswordForEmail || !confirmPasswordForEmail) {
      setMessage({ type: 'error', text: 'Tous les champs sont requis' })
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(newEmail)) {
      setMessage({ type: 'error', text: 'Veuillez entrer une adresse email valide' })
      return
    }

    if (newEmail !== confirmEmail) {
      setMessage({ type: 'error', text: 'Les adresses email ne correspondent pas' })
      return
    }

    if (newEmail === user?.email) {
      setMessage({ type: 'error', text: 'La nouvelle adresse email doit être différente de l\'actuelle' })
      return
    }

    // Password validation
    if (newPasswordForEmail !== confirmPasswordForEmail) {
      setMessage({ type: 'error', text: 'Les nouveaux mots de passe ne correspondent pas' })
      return
    }

    if (newPasswordForEmail.length < 6) {
      setMessage({ type: 'error', text: 'Le nouveau mot de passe doit contenir au moins 6 caractères' })
      return
    }

    setIsEmailLoading(true)
    setMessage(null)

    try {
      const response = await fetch('/api/auth/change-email-and-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          newEmail,
          currentPassword: currentPasswordForEmail,
          newPassword: newPasswordForEmail
        })
      })

      const data = await response.json()

      if (response.ok) {
        setMessage({ type: 'success', text: 'Email et mot de passe changés avec succès' })
        // Update user in state
        const updatedUser = { ...user!, email: newEmail }
        setUser(updatedUser)
        // Reset form
        setNewEmail('')
        setConfirmEmail('')
        setCurrentPasswordForEmail('')
        setNewPasswordForEmail('')
        setConfirmPasswordForEmail('')
      } else {
        setMessage({ type: 'error', text: data.error || 'Erreur lors du changement d\'email et de mot de passe' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Erreur lors du changement d\'email et de mot de passe' })
    } finally {
      setIsEmailLoading(false)
    }
  }

  if (!user) {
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
          <div className="flex items-center gap-4 mb-6">
            <Link href="/admin">
              <Button variant="outline" className="bg-white/50 backdrop-blur-sm border-white/30 hover:bg-white/70">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour au tableau de bord
              </Button>
            </Link>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Paramètres administrateur
                </h1>
                <p className="text-gray-600 mt-2 text-lg">
                  Gérez vos paramètres de compte
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Info Card */}
          <Card className="shadow-xl border-0 hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-6">
              <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold mr-3">
                  {user.name?.charAt(0).toUpperCase() || 'A'}
                </div>
                Informations du compte
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-600">Nom</Label>
                <p className="text-lg font-semibold text-gray-900">{user.name || 'Admin'}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">Email</Label>
                <p className="text-lg font-semibold text-gray-900">{user.email}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">Rôle</Label>
                <p className="text-lg font-semibold text-blue-600">Administrateur</p>
              </div>
            </CardContent>
          </Card>

          {/* Settings Card */}
          <Card className="lg:col-span-2 shadow-xl border-0 hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-bold text-gray-900">
                  Paramètres du compte
                </CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant={activeTab === 'password' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setActiveTab('password')}
                    className={activeTab === 'password' ? 'bg-purple-600 hover:bg-purple-700' : ''}
                  >
                    <Key className="w-4 h-4 mr-2" />
                    Mot de passe uniquement
                  </Button>
                  <Button
                    variant={activeTab === 'email' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setActiveTab('email')}
                    className={activeTab === 'email' ? 'bg-blue-600 hover:bg-blue-700' : ''}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email + Mot de passe
                  </Button>
                </div>
              </div>
              <CardDescription className="text-gray-600">
                {activeTab === 'password' 
                  ? 'Mettez à jour uniquement votre mot de passe'
                  : 'Pour des raisons de sécurité, le changement d\'email nécessite également un nouveau mot de passe'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Password Form */}
              {activeTab === 'password' && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Message Alert */}
                  {message && (
                    <Alert className={`${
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

                  {/* Current Password */}
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword" className="text-sm font-medium text-gray-700">
                      Mot de passe actuel
                    </Label>
                    <div className="relative">
                      <Input
                        id="currentPassword"
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="Entrez votre mot de passe actuel"
                        className="pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      >
                        {showCurrentPassword ? (
                          <EyeOff className="h-4 w-4 text-gray-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-500" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div className="space-y-2">
                    <Label htmlFor="newPassword" className="text-sm font-medium text-gray-700">
                      Nouveau mot de passe
                    </Label>
                    <div className="relative">
                      <Input
                        id="newPassword"
                        type={showNewPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Entrez votre nouveau mot de passe"
                        className="pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                      >
                        {showNewPassword ? (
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
                      Confirmer le nouveau mot de passe
                    </Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirmez votre nouveau mot de passe"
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

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium py-3"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Modification en cours...
                      </div>
                    ) : (
                      'Changer le mot de passe'
                    )}
                  </Button>
                </form>
              )}

              {/* Email and Password Form */}
              {activeTab === 'email' && (
                <form onSubmit={handleEmailAndPasswordChange} className="space-y-6">
                  {/* Message Alert */}
                  {message && (
                    <Alert className={`${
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

                  {/* Current Email Display */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Email actuel
                    </Label>
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-gray-900 font-medium">{user.email}</p>
                    </div>
                  </div>

                  {/* New Email */}
                  <div className="space-y-2">
                    <Label htmlFor="newEmail" className="text-sm font-medium text-gray-700">
                      Nouvelle adresse email
                    </Label>
                    <Input
                      id="newEmail"
                      type="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="Entrez votre nouvelle adresse email"
                      required
                    />
                  </div>

                  {/* Confirm Email */}
                  <div className="space-y-2">
                    <Label htmlFor="confirmEmail" className="text-sm font-medium text-gray-700">
                      Confirmer la nouvelle adresse email
                    </Label>
                    <Input
                      id="confirmEmail"
                      type="email"
                      value={confirmEmail}
                      onChange={(e) => setConfirmEmail(e.target.value)}
                      placeholder="Confirmez votre nouvelle adresse email"
                      required
                    />
                  </div>

                  {/* Current Password for Email Change */}
                  <div className="space-y-2">
                    <Label htmlFor="currentPasswordForEmail" className="text-sm font-medium text-gray-700">
                      Mot de passe actuel
                    </Label>
                    <div className="relative">
                      <Input
                        id="currentPasswordForEmail"
                        type={showCurrentPasswordForEmail ? 'text' : 'password'}
                        value={currentPasswordForEmail}
                        onChange={(e) => setCurrentPasswordForEmail(e.target.value)}
                        placeholder="Entrez votre mot de passe actuel"
                        className="pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowCurrentPasswordForEmail(!showCurrentPasswordForEmail)}
                      >
                        {showCurrentPasswordForEmail ? (
                          <EyeOff className="h-4 w-4 text-gray-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-500" />
                        )}
                      </Button>
                    </div>
                    <p className="text-xs text-gray-500">Requis pour confirmer votre identité</p>
                  </div>

                  {/* New Password for Email Change */}
                  <div className="space-y-2">
                    <Label htmlFor="newPasswordForEmail" className="text-sm font-medium text-gray-700">
                      Nouveau mot de passe
                    </Label>
                    <div className="relative">
                      <Input
                        id="newPasswordForEmail"
                        type={showNewPasswordForEmail ? 'text' : 'password'}
                        value={newPasswordForEmail}
                        onChange={(e) => setNewPasswordForEmail(e.target.value)}
                        placeholder="Entrez votre nouveau mot de passe"
                        className="pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowNewPasswordForEmail(!showNewPasswordForEmail)}
                      >
                        {showNewPasswordForEmail ? (
                          <EyeOff className="h-4 w-4 text-gray-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-500" />
                        )}
                      </Button>
                    </div>
                    <p className="text-xs text-gray-500">Minimum 6 caractères</p>
                  </div>

                  {/* Confirm New Password for Email Change */}
                  <div className="space-y-2">
                    <Label htmlFor="confirmPasswordForEmail" className="text-sm font-medium text-gray-700">
                      Confirmer le nouveau mot de passe
                    </Label>
                    <div className="relative">
                      <Input
                        id="confirmPasswordForEmail"
                        type={showConfirmPasswordForEmail ? 'text' : 'password'}
                        value={confirmPasswordForEmail}
                        onChange={(e) => setConfirmPasswordForEmail(e.target.value)}
                        placeholder="Confirmez votre nouveau mot de passe"
                        className="pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowConfirmPasswordForEmail(!showConfirmPasswordForEmail)}
                      >
                        {showConfirmPasswordForEmail ? (
                          <EyeOff className="h-4 w-4 text-gray-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-500" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isEmailLoading}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-3"
                  >
                    {isEmailLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Modification en cours...
                      </div>
                    ) : (
                      'Changer l\'email et le mot de passe'
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
