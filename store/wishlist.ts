import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WishlistStore {
  items: string[]
  toggleItem: (productId: string) => void
  removeItem: (productId: string) => void
  clearWishlist: () => void
  isFavorite: (productId: string) => boolean
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      toggleItem: (productId: string) => {
        const items = get().items
        const isFavorited = items.includes(productId)

        set({
          items: isFavorited
            ? items.filter((id) => id !== productId)
            : [...items, productId]
        })
      },

      removeItem: (productId: string) => {
        set({
          items: get().items.filter((id) => id !== productId)
        })
      },

      clearWishlist: () => {
        set({ items: [] })
      },

      isFavorite: (productId: string) => {
        return get().items.includes(productId)
      }
    }),
    {
      name: 'wishlist-storage',
      storage:
        typeof window !== 'undefined'
          ? {
              getItem: (name) => {
                const value = window.localStorage.getItem(name)
                return value ? JSON.parse(value) : null
              },
              setItem: (name, value) => {
                window.localStorage.setItem(name, JSON.stringify(value))
              },
              removeItem: (name) => {
                window.localStorage.removeItem(name)
              }
            }
          : undefined
    }
  )
)
