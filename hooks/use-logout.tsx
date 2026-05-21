'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { toast } from 'sonner'

export function useLogout() {
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const router = useRouter()

  const logout = async () => {
    setIsLoggingOut(true)
    
    try {
      // Nettoyage complet du localStorage (legacy)
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      
      // Nettoyage du panier
      localStorage.removeItem('cart-storage')
      localStorage.removeItem('wishlist-storage')
      
      await signOut({ redirect: false })
      toast.success("Vous êtes déconnecté")
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error)
      toast.error("Erreur lors de la déconnexion")
    } finally {
      setIsLoggingOut(false)
      
      // Redirection vers la page de connexion
      router.push('/admin/login')
      router.refresh()
    }
  }

  return {
    logout,
    isLoggingOut
  }
}
