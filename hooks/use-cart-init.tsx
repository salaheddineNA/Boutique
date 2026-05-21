import { useEffect } from 'react'
import { useCartStore } from '@/store/cart'

export function useCartInit() {
  const initialize = useCartStore((state) => state.initialize)
  
  useEffect(() => {
    // Initialiser le panier au chargement du composant
    initialize()
  }, [initialize])
}
