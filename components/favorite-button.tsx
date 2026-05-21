'use client'

import { useState } from 'react'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface FavoriteButtonProps {
  productId: string
  variant?: 'icon' | 'full'
}

export default function FavoriteButton({ productId, variant = 'icon' }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsFavorite(!isFavorite)
    console.log('Toggle favorite for product:', productId)
    // Logique d'ajout/retrait des favoris à implémenter
  }

  if (variant === 'full') {
    return (
      <Button 
        variant="outline" 
        className="flex-1" 
        size="lg"
        onClick={toggleFavorite}
      >
        <Heart className={`mr-2 h-5 w-5 ${
          isFavorite ? 'fill-red-500 text-red-500' : ''
        }`} />
        {isFavorite ? 'Favoris' : 'Favoris'}
      </Button>
    )
  }

  return (
    <button 
      onClick={toggleFavorite}
      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 transition-colors"
    >
      <Heart className={`w-5 h-5 transition-colors ${
        isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'
      }`} />
    </button>
  )
}
