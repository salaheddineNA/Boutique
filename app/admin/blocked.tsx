'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Lock, 
  AlertTriangle, 
  Mail, 
  ArrowLeft,
  Shield
} from 'lucide-react'

export default function AdminBlocked() {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto w-20 h-20 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              Accès bloqué
            </CardTitle>
            <CardDescription className="text-gray-600">
              Votre compte administrateur a été bloqué
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <Alert className="bg-red-50 border-red-200 text-red-800">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Votre accès au tableau de bord administrateur a été restreint par l'administrateur principal.
              </AlertDescription>
            </Alert>

            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <h3 className="font-semibold text-gray-900 flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                Que faire ?
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">•</span>
                  Contacter l'administrateur principal pour lever le blocage
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">•</span>
                  Attendre que le blocage soit levé automatiquement
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">•</span>
                  Vous déconnecter et utiliser un autre compte si disponible
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-blue-800 flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                Pour toute question, contactez le support administratif.
              </p>
            </div>

            <div className="space-y-3">
              <Button 
                onClick={handleLogout}
                className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white"
              >
                Se déconnecter
              </Button>
              
              <Link href="/login">
                <Button 
                  variant="outline" 
                  className="w-full"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour à la connexion
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
