'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Check } from 'lucide-react'
import { useCartStore } from '@/store/cart'

interface AddToCartButtonProps {
  product: {
    id: string
    name: string
    price: number
    image: string
  }
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    addItem({
      id: `${product.id}-default`,
      productId: product.id,
      product: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      }
    })
    
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <Button
      onClick={handleAddToCart}
      size="lg"
      className={`flex-1 ${added ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}`}
    >
      {added ? (
        <>
          <Check className="mr-2 h-5 w-5" />
          Ajouté au panier
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-5 w-5" />
          Ajouter au panier
        </>
      )}
    </Button>
  )
}
