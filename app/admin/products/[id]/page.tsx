'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { useAdminAuth } from '@/hooks/use-admin-auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Loader2, Plus, Trash2, ArrowLeft, Eye, Save } from 'lucide-react'

interface ProductVariant {
  id: string
  size: string
  color: string
  stock: number
  price?: number
}

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  inStock: boolean
  featured: boolean
  variants: ProductVariant[]
}

export default function EditProductPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [product, setProduct] = useState<Product | null>(null)
  const router = useRouter()
  const params = useParams()
  const productId = params.id as string

  // Use admin auth hook
  useAdminAuth()

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    category: '',
    inStock: true,
    featured: false
  })

  const [variants, setVariants] = useState<ProductVariant[]>([
    { id: '1', size: '', color: '', stock: 0, price: undefined }
  ])

  const categories = [
    'Chaussures',
    'Vêtements', 
    'Accessoires',
    'Électronique',
    'Sports',
    'Maison',
    'Beauté',
    'Livres',
    'Jouets',
    'Autre'
  ]

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47']
  const colors = ['Noir', 'Blanc', 'Rouge', 'Bleu', 'Vert', 'Jaune', 'Gris', 'Rose', 'Violet', 'Orange', 'Marron', 'Beige']

  useEffect(() => {
    fetchProduct()
  }, [productId, router])

  const fetchProduct = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`/api/admin/products/${productId}`)

      if (!response.ok) {
        if (response.status === 404) {
          setError('Produit non trouvé')
        } else {
          throw new Error('Erreur lors du chargement du produit')
        }
        return
      }

      const data = await response.json()
      setProduct(data)
      
      // Remplir le formulaire avec les données du produit
      setFormData({
        name: data.name,
        description: data.description,
        price: data.price.toString(),
        image: data.image,
        category: data.category,
        inStock: data.inStock,
        featured: data.featured
      })

      // Remplir les variantes
      if (data.variants && data.variants.length > 0) {
        setVariants(data.variants.map((v: ProductVariant) => ({
          ...v,
          price: v.price || undefined
        })))
      }

    } catch (error) {
      console.error('Error fetching product:', error)
      setError('Erreur lors du chargement du produit')
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleVariantChange = (id: string, field: keyof ProductVariant, value: string | number | undefined) => {
    setVariants(prev => prev.map(variant => 
      variant.id === id ? { ...variant, [field]: value } : variant
    ))
  }

  const addVariant = () => {
    const newVariant: ProductVariant = {
      id: Date.now().toString(),
      size: '',
      color: '',
      stock: 0,
      price: undefined
    }
    setVariants(prev => [...prev, newVariant])
  }

  const removeVariant = (id: string) => {
    if (variants.length > 1) {
      setVariants(prev => prev.filter(variant => variant.id !== id))
    }
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Le nom du produit est requis')
      return false
    }
    if (!formData.description.trim()) {
      setError('La description est requise')
      return false
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      setError('Le prix doit être supérieur à 0')
      return false
    }
    if (!formData.category) {
      setError('La catégorie est requise')
      return false
    }

    // Valider les variantes
    const validVariants = variants.filter(v => v.size && v.color && v.stock >= 0)
    if (validVariants.length === 0) {
      setError('Au moins une variante valide est requise')
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    try {
      setIsSaving(true)
      setError('')
      setSuccess('')

      // Préparer les données
      const productData = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        image: formData.image,
        category: formData.category,
        inStock: formData.inStock,
        featured: formData.featured,
        variants: variants.filter(v => v.size && v.color && v.stock >= 0).map(v => ({
          size: v.size,
          color: v.color,
          stock: parseInt(v.stock.toString()),
          price: v.price ? parseFloat(v.price.toString()) : undefined
        }))
      }

      console.log('Updating product:', productData)

      const response = await fetch(`/api/admin/products/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(productData)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Erreur lors de la mise à jour du produit')
      }

      const updatedProduct = await response.json()
      
      setSuccess('Produit mis à jour avec succès!')
      
      // Rediriger après un court délai
      setTimeout(() => {
        router.push('/admin/products')
      }, 2000)

    } catch (error: any) {
      console.error('Error updating product:', error)
      setError(error.message || 'Erreur lors de la mise à jour du produit')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Chargement du produit...</p>
        </div>
      </div>
    )
  }

  if (error && error.includes('non trouvé')) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Produit non trouvé</CardTitle>
            <CardDescription>
              Le produit que vous essayez de modifier n'existe pas.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/products">
              <Button className="w-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour aux produits
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Link href="/admin/products">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Modifier le produit</h1>
              <p className="text-gray-600 dark:text-gray-400">
                Mettre à jour les informations du produit
              </p>
            </div>
          </div>
          {product && (
            <Link href={`/products/${product.id}`} target="_blank">
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                Voir
              </Button>
            </Link>
          )}
        </div>

        {/* Alerts */}
        {error && (
          <Alert className="mb-6 border-red-200 bg-red-50 dark:bg-red-900/20">
            <AlertDescription className="text-red-700 dark:text-red-400">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-6 border-green-200 bg-green-50 dark:bg-green-900/20">
            <AlertDescription className="text-green-700 dark:text-green-400">
              {success}
            </AlertDescription>
          </Alert>
        )}

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>Informations du produit</CardTitle>
            <CardDescription>
              Modifiez les détails du produit ci-dessous
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">Nom du produit *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Entrez le nom du produit"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="category">Catégorie *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez une catégorie" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Décrivez le produit en détail..."
                  rows={4}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="price">Prix de base (€) *</Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="image">URL de l'image</Label>
                  <Input
                    id="image"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              {/* Variants */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Label>Variantes (taille, couleur, stock)</Label>
                  <Button type="button" onClick={addVariant} variant="outline" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Ajouter une variante
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {variants.map((variant, index) => (
                    <Card key={variant.id} className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        <div>
                          <Label>Taille</Label>
                          <Select value={variant.size} onValueChange={(value) => handleVariantChange(variant.id, 'size', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Taille" />
                            </SelectTrigger>
                            <SelectContent>
                              {sizes.map((size) => (
                                <SelectItem key={size} value={size}>
                                  {size}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label>Couleur</Label>
                          <Select value={variant.color} onValueChange={(value) => handleVariantChange(variant.id, 'color', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Couleur" />
                            </SelectTrigger>
                            <SelectContent>
                              {colors.map((color) => (
                                <SelectItem key={color} value={color}>
                                  {color}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label>Stock</Label>
                          <Input
                            type="number"
                            min="0"
                            value={variant.stock}
                            onChange={(e) => handleVariantChange(variant.id, 'stock', parseInt(e.target.value) || 0)}
                            placeholder="0"
                          />
                        </div>
                        
                        <div>
                          <Label>Prix spécifique (€)</Label>
                          <Input
                            type="number"
                            step="0.01"
                            min="0"
                            value={variant.price || ''}
                            onChange={(e) => handleVariantChange(variant.id, 'price', e.target.value ? parseFloat(e.target.value) : undefined)}
                            placeholder="Optionnel"
                          />
                        </div>
                        
                        <div className="flex items-end">
                          {variants.length > 1 && (
                            <Button
                              type="button"
                              onClick={() => removeVariant(variant.id)}
                              variant="outline"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Options */}
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="inStock"
                    checked={formData.inStock}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, inStock: checked as boolean }))}
                  />
                  <Label htmlFor="inStock">En stock</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked as boolean }))}
                  />
                  <Label htmlFor="featured">Produit mis en avant</Label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end space-x-4">
                <Link href="/admin/products">
                  <Button type="button" variant="outline">
                    Annuler
                  </Button>
                </Link>
                <Button type="submit" disabled={isSaving}>
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Mise à jour...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Mettre à jour le produit
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
