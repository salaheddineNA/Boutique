import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CartItem {
  id: string
  productId: string
  variantId?: string
  quantity: number
  product: {
    id: string
    name: string
    price: number
    image: string
  }
  variant?: {
    id: string
    size?: string
    color?: string
    price: number
  }
}

interface CartStore {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (productId: string, variantId?: string) => void
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void
  updateItemVariant: (productId: string, oldVariantId: string | undefined, newVariant: any) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
  cleanupInvalidItems: () => void
  initialize: () => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      // Nettoyage automatique au démarrage
      initialize: () => {
        const { items, cleanupInvalidItems } = get()
        const hasInvalidItems = items.some(item => !item.product)
        if (hasInvalidItems) {
          cleanupInvalidItems()
        }
      },
      
      addItem: (item) => {
        console.log('Store addItem appelé avec:', item)
        
        // Validation de l'item avant ajout
        if (!item.product) {
          console.error('Cannot add item without product data:', item)
          return
        }
        
        const { items } = get()
        console.log('Items actuels dans le panier:', items.length)
        
        const existingItem = items.find(
          (i) => i.productId === item.productId && i.variantId === item.variantId
        )

        if (existingItem) {
          console.log('Item existant trouvé, mise à jour de la quantité')
          set({
            items: items.map((i) =>
              i.productId === item.productId && i.variantId === item.variantId
                ? { ...i, quantity: i.quantity + 1 }
                : i
            )
          })
        } else {
          console.log('Nouvel item, ajout au panier')
          set({ items: [...items, { ...item, quantity: 1 }] })
        }
        
        console.log('Panier après ajout:', get().items.length, 'items')
      },

      removeItem: (productId, variantId) => {
        set({
          items: get().items.filter(
            (item) => !(item.productId === productId && item.variantId === variantId)
          )
        })
      },

      updateQuantity: (productId, quantity, variantId) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId)
          return
        }

        set({
          items: get().items.map((item) =>
            item.productId === productId && item.variantId === variantId
              ? { ...item, quantity }
              : item
          )
        })
      },

      updateItemVariant: (productId, oldVariantId, newVariant) => {
        const { items } = get()
        const oldItemIndex = items.findIndex(i => i.productId === productId && i.variantId === oldVariantId)
        
        if (oldItemIndex === -1) return

        const existingItemIndex = items.findIndex(i => i.productId === productId && i.variantId === newVariant.id)
        const newItems = [...items]
        
        if (existingItemIndex !== -1 && existingItemIndex !== oldItemIndex) {
          // Merge quantities
          newItems[existingItemIndex].quantity += newItems[oldItemIndex].quantity
          newItems.splice(oldItemIndex, 1)
        } else {
          // Just update the variant
          newItems[oldItemIndex] = {
            ...newItems[oldItemIndex],
            variantId: newVariant.id,
            variant: newVariant
          }
        }
        
        set({ items: newItems })
      },

      clearCart: () => {
        set({ items: [] })
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => {
          // Vérification de sécurité pour éviter les erreurs
          if (!item.product) {
            console.warn('Cart item without product data:', item)
            return total
          }
          const price = item.variant?.price || item.product.price
          return total + price * item.quantity
        }, 0)
      },

      cleanupInvalidItems: () => {
        const { items } = get()
        const validItems = items.filter(item => item.product)
        if (validItems.length !== items.length) {
          console.log(`Cleaning up ${items.length - validItems.length} invalid cart items`)
          set({ items: validItems })
        }
      }
    }),
    {
      name: 'cart-storage',
      storage: typeof window !== 'undefined' ? {
        getItem: (name) => {
          const item = window.localStorage.getItem(name)
          return item ? JSON.parse(item) : null
        },
        setItem: (name, value) => {
          window.localStorage.setItem(name, JSON.stringify(value))
        },
        removeItem: (name) => {
          window.localStorage.removeItem(name)
        }
      } : undefined
    }
  )
)
