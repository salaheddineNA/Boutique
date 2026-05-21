'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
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
import { Loader2, Plus, Trash2, ArrowLeft, Eye, Package, Tag, DollarSign, Image as ImageIcon, CheckCircle, AlertCircle, Sparkles, Zap } from 'lucide-react'

interface ProductVariant {
  id: string
  size: string
  color: string
  stock: number
  price?: number
}

export default function CreateProductPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()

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
    'Vêtements',
    'Chaussures',
    'Accessoires',
    'Électronique',
    'Maison',
    'Sports',
    'Beauté',
    'Livres',
    'Jouets',
    'Alimentation'
  ]

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45']
  const colors = ['Noir', 'Blanc', 'Rouge', 'Bleu', 'Vert', 'Jaune', 'Gris', 'Beige', 'Marron', 'Rose', 'Violet', 'Orange']

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleVariantChange = (index: number, field: keyof ProductVariant, value: string | number | undefined) => {
    setVariants(prev => prev.map((variant, i) => 
      i === index ? { ...variant, [field]: value } : variant
    ))
  }

  const addVariant = () => {
    setVariants(prev => [...prev, {
      id: Date.now().toString(),
      size: '',
      color: '',
      stock: 0,
      price: undefined
    }])
  }

  const removeVariant = (index: number) => {
    if (variants.length > 1) {
      setVariants(prev => prev.filter((_, i) => i !== index))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setSuccess('')

    try {
      // Validate form fields
      if (!formData.name || !formData.price || !formData.category) {
        setError('Les champs nom, prix et catégorie sont obligatoires')
        setIsLoading(false)
        return
      }

      // Validate variants
      const validVariants = variants.filter(v => v.size && v.color && v.stock > 0)
      console.log('Variants valides:', validVariants)
      
      if (validVariants.length === 0) {
        setError('Au moins une variante valide est requise (taille, couleur et stock > 0)')
        setIsLoading(false)
        return
      }

      const productData = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        image: formData.image || '',
        category: formData.category,
        inStock: formData.inStock,
        featured: formData.featured,
        variants: validVariants.map(v => ({
          size: v.size,
          color: v.color,
          stock: v.stock,
          price: v.price ? parseFloat(v.price.toString()) : null
        }))
      }

      console.log('Données envoyées:', productData)

      const response = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(productData)
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess('Produit créé avec succès!')
        setTimeout(() => {
          router.push('/admin/products')
        }, 2000)
      } else {
        setError(data.error || 'Erreur lors de la création du produit')
      }
    } catch (error) {
      console.error('Erreur lors de la soumission:', error)
      setError('Une erreur est survenue: ' + (error instanceof Error ? error.message : 'Erreur inconnue'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="w-4/5 mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/admin/products">
                  <Button variant="outline" size="sm" className="hover:bg-blue-50 transition-all duration-200 transform hover:scale-105">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Retour
                  </Button>
                </Link>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    Créer un produit
                  </h1>
                  <p className="text-gray-600 mt-2 text-lg">
                    Ajoutez un nouveau produit à votre catalogue
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-gray-600">Mode création</span>
                </div>
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-2xl border-0 hover:shadow-3xl transition-all duration-500 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 border-b border-blue-100">
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white mr-3 shadow-lg">
                    <Package className="w-5 h-5" />
                  </div>
                  Informations générales
                </CardTitle>
                <CardDescription className="text-gray-600 mt-2">
                  Informations de base du produit
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <Alert className="border-red-200 bg-red-50 mb-6">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <AlertDescription className="text-red-800 font-medium">
                        {error}
                      </AlertDescription>
                    </div>
                  </Alert>
                )}

                {success && (
                  <Alert className="border-green-200 bg-green-50 mb-6">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <AlertDescription className="text-green-800 font-medium">
                        {success}
                      </AlertDescription>
                    </div>
                  </Alert>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-sm font-bold text-gray-700 flex items-center gap-2">
                      <Package className="w-4 h-4 text-blue-600" />
                      Nom du produit <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Nom du produit"
                      className="h-12 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                      required
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="category" className="text-sm font-bold text-gray-700 flex items-center gap-2">
                      <Tag className="w-4 h-4 text-purple-600" />
                      Catégorie <span className="text-red-500">*</span>
                    </Label>
                    <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger className="h-12 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200">
                        <SelectValue placeholder="Sélectionner une catégorie" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category} className="hover:bg-blue-50 transition-colors">
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="description" className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-green-600" />
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Description détaillée du produit..."
                    rows={4}
                    className="border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="price" className="text-sm font-bold text-gray-700 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      Prix de base (€) <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 font-medium">€</span>
                      </div>
                      <Input
                        id="price"
                        name="price"
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.price}
                        onChange={handleInputChange}
                        placeholder="0.00"
                        className="h-12 pl-8 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="image" className="text-sm font-bold text-gray-700 flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-purple-600" />
                      URL de l'image
                    </Label>
                    <Input
                      id="image"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                      placeholder="https://example.com/image.jpg"
                      className="h-12 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                  <div className="flex items-center gap-4">
                    <Checkbox
                      id="inStock"
                      checked={formData.inStock}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, inStock: checked as boolean }))}
                      className="w-5 h-5"
                    />
                    <Label htmlFor="inStock" className="text-sm font-bold text-gray-700 cursor-pointer flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      En stock
                    </Label>
                  </div>

                  <div className="flex items-center gap-4">
                    <Checkbox
                      id="featured"
                      checked={formData.featured}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked as boolean }))}
                      className="w-5 h-5"
                    />
                    <Label htmlFor="featured" className="text-sm font-bold text-gray-700 cursor-pointer flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-yellow-600" />
                      Produit vedette
                    </Label>
                  </div>
                </div>

                {/* Variants */}
                <div className="space-y-6 p-6 bg-gradient-to-r from-purple-50 via-pink-50 to-indigo-50 rounded-xl border border-purple-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <Package className="w-6 h-6 text-purple-600" />
                        Variantes
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">Taille, couleur et stock</p>
                    </div>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      onClick={addVariant}
                      className="hover:bg-purple-50 border-purple-200 transition-all duration-200 transform hover:scale-105"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Ajouter une variante
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {variants.map((variant, index) => (
                      <div key={variant.id} className="grid grid-cols-1 md:grid-cols-6 gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200">
                        <div className="space-y-2">
                          <Label className="text-xs font-bold text-gray-600">Taille</Label>
                          <Select value={variant.size} onValueChange={(value) => handleVariantChange(index, 'size', value)}>
                            <SelectTrigger className="h-10 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200">
                              <SelectValue placeholder="Taille" />
                            </SelectTrigger>
                            <SelectContent>
                              {sizes.map((size) => (
                                <SelectItem key={size} value={size} className="hover:bg-purple-50 transition-colors">
                                  {size}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs font-bold text-gray-600">Couleur</Label>
                          <Select value={variant.color} onValueChange={(value) => handleVariantChange(index, 'color', value)}>
                            <SelectTrigger className="h-10 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200">
                              <SelectValue placeholder="Couleur" />
                            </SelectTrigger>
                            <SelectContent>
                              {colors.map((color) => (
                                <SelectItem key={color} value={color} className="hover:bg-purple-50 transition-colors">
                                  {color}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs font-bold text-gray-600">Stock</Label>
                          <Input
                            type="number"
                            min="0"
                            value={variant.stock}
                            onChange={(e) => handleVariantChange(index, 'stock', parseInt(e.target.value) || 0)}
                            placeholder="0"
                            className="h-10 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs font-bold text-gray-600">Prix optionnel</Label>
                          <Input
                            type="number"
                            step="0.01"
                            min="0"
                            value={variant.price || ''}
                            onChange={(e) => handleVariantChange(index, 'price', e.target.value ? parseFloat(e.target.value) : undefined)}
                            placeholder="Optionnel"
                            className="h-10 border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
                          />
                        </div>

                        <div className="flex items-end">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeVariant(index)}
                            disabled={variants.length === 1}
                            className="h-10 hover:bg-red-50 hover:border-red-300 hover:text-red-600 transition-all duration-200"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-8">
                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="h-12 px-8 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white font-bold transition-all duration-300 transform hover:scale-105 shadow-xl"
                  >
                    {isLoading && <Loader2 className="mr-3 h-5 w-5 animate-spin" />}
                    {isLoading ? 'Création en cours...' : 'Créer le produit'}
                  </Button>
                  <Link href="/admin/products">
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="h-12 px-8 border-gray-300 hover:bg-gray-50 transition-all duration-200"
                    >
                      Annuler
                    </Button>
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

          {/* Preview */}
          <div className="lg:col-span-1">
            <Card className="shadow-2xl border-0 hover:shadow-3xl transition-all duration-500 bg-white/80 backdrop-blur-sm sticky top-6">
              <CardHeader className="bg-gradient-to-r from-green-50 via-blue-50 to-purple-50 border-b border-green-100">
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-xl flex items-center justify-center text-white mr-3 shadow-lg">
                    <Eye className="w-5 h-5" />
                  </div>
                  Aperçu
                </CardTitle>
                <CardDescription className="text-gray-600 mt-2">
                  Prévisualisation du produit
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
              <div className="space-y-4">
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center overflow-hidden shadow-inner border-2 border-dashed border-gray-300">
                  {formData.image ? (
                    <img
                      src={formData.image}
                      alt={formData.name}
                      className="w-full h-full object-cover rounded-xl"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  ) : (
                    <div className="text-center">
                      <ImageIcon className="w-16 h-16 text-gray-400 mb-3" />
                      <p className="text-gray-500 font-medium">Aucune image</p>
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  <h3 className="font-bold text-2xl text-gray-900 mb-2">
                    {formData.name || 'Nom du produit'}
                  </h3>
                  <p className="text-sm text-gray-600 font-medium">
                    {formData.category || 'Catégorie'}
                  </p>
                </div>

                <div className="mt-4 text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {formData.price ? `${parseFloat(formData.price).toFixed(2)} €` : '0,00 €'}
                </div>

                <div className="mt-4 space-y-3">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {formData.description || 'Description du produit...'}
                  </p>
                </div>

                <div className="flex gap-2 mt-4">
                  {formData.inStock && (
                    <Badge className="bg-green-100 text-green-800 font-medium px-3 py-1 border border-green-200">
                      ✓ En stock
                    </Badge>
                  )}
                  {formData.featured && (
                    <Badge className="bg-yellow-100 text-yellow-800 font-medium px-3 py-1 border border-yellow-200">
                      ⭐ Vedette
                    </Badge>
                  )}
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-gray-700">Variantes valides:</span>
                      <span className="font-bold text-lg text-blue-600">
                        {variants.filter(v => v.size && v.color && v.stock > 0).length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-gray-700">Stock total:</span>
                      <span className="font-bold text-lg text-green-600">
                        {variants.reduce((sum, v) => sum + v.stock, 0)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
