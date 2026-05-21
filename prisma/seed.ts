import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Créer des catégories de produits
  const categories = ['Vêtements', 'Électronique', 'Accessoires', 'Maison', 'Chaussures']
  
  // Créer des produits
  const products = [
    {
      name: 'T-shirt Premium',
      description: 'T-shirt en coton bio de haute qualité',
      price: 29.99,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
            category: 'Vêtements',
      inStock: true,
      featured: true,
      variants: [
        { size: 'S', color: 'Noir', stock: 10, price: 29.99 },
        { size: 'M', color: 'Noir', stock: 15, price: 29.99 },
        { size: 'L', color: 'Noir', stock: 12, price: 29.99 },
        { size: 'S', color: 'Blanc', stock: 8, price: 29.99 },
        { size: 'M', color: 'Blanc', stock: 20, price: 29.99 },
        { size: 'L', color: 'Blanc', stock: 14, price: 29.99 }
      ]
    },
    {
      name: 'Écouteurs Sans Fil',
      description: 'Écouteurs bluetooth avec réduction de bruit',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c67d30e?w=500',
            category: 'Électronique',
      inStock: true,
      featured: true,
      variants: [
        { size: 'Unique', color: 'Noir', stock: 25, price: 89.99 }
      ]
    },
    {
      name: 'Sac à Dos',
      description: 'Sac à dos imperméable avec compartiment laptop',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
            category: 'Accessoires',
      inStock: true,
      featured: false,
      variants: [
        { size: 'Unique', color: 'Gris', stock: 18, price: 49.99 },
        { size: 'Unique', color: 'Bleu', stock: 12, price: 49.99 }
      ]
    },
    {
      name: 'Lampe de Bureau',
      description: 'Lampe LED ajustable avec port USB',
      price: 34.99,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
            category: 'Maison',
      inStock: true,
      featured: false,
      variants: [
        { size: 'Unique', color: 'Noir', stock: 22, price: 34.99 },
        { size: 'Unique', color: 'Blanc', stock: 15, price: 34.99 }
      ]
    },
    {
      name: 'Jean Slim',
      description: 'Jean slim fit en denim stretch',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500',
            category: 'Vêtements',
      inStock: true,
      featured: false,
      variants: [
        { size: '30', color: 'Bleu', stock: 10, price: 59.99 },
        { size: '32', color: 'Bleu', stock: 15, price: 59.99 },
        { size: '34', color: 'Bleu', stock: 8, price: 59.99 },
        { size: '30', color: 'Noir', stock: 12, price: 59.99 },
        { size: '32', color: 'Noir', stock: 18, price: 59.99 },
        { size: '34', color: 'Noir', stock: 6, price: 59.99 }
      ]
    },
    {
      name: 'Montre Connectée',
      description: 'Smartwatch avec suivi fitness et notifications',
      price: 199.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
            category: 'Électronique',
      inStock: true,
      featured: true,
      variants: [
        { size: 'Unique', color: 'Noir', stock: 20, price: 199.99 },
        { size: 'Unique', color: 'Argent', stock: 15, price: 199.99 }
      ]
    },
    {
      name: 'Nike Air Max 270',
      description: 'Chaussures de running avec amorti maximal',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
            category: 'Chaussures',
      inStock: true,
      featured: true,
      variants: [
        { size: '40', color: 'Noir', stock: 15, price: 149.99 },
        { size: '41', color: 'Noir', stock: 20, price: 149.99 },
        { size: '42', color: 'Noir', stock: 18, price: 149.99 },
        { size: '43', color: 'Noir', stock: 12, price: 149.99 },
        { size: '40', color: 'Blanc', stock: 10, price: 149.99 },
        { size: '41', color: 'Blanc', stock: 15, price: 149.99 }
      ]
    },
    {
      name: 'Adidas Ultraboost',
      description: 'Chaussures de sport avec technologie Boost',
      price: 169.99,
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500',
            category: 'Chaussures',
      inStock: true,
      featured: true,
      variants: [
        { size: '40', color: 'Noir', stock: 12, price: 169.99 },
        { size: '41', color: 'Noir', stock: 18, price: 169.99 },
        { size: '42', color: 'Noir', stock: 15, price: 169.99 },
        { size: '40', color: 'Blanc', stock: 8, price: 169.99 },
        { size: '41', color: 'Blanc', stock: 14, price: 169.99 }
      ]
    },
    {
      name: 'Puma RS-X³',
      description: 'Chaussures lifestyle design rétro',
      price: 119.99,
      image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500',
            category: 'Chaussures',
      inStock: true,
      featured: false,
      variants: [
        { size: '40', color: 'Multicolor', stock: 10, price: 119.99 },
        { size: '41', color: 'Multicolor', stock: 15, price: 119.99 },
        { size: '42', color: 'Multicolor', stock: 12, price: 119.99 }
      ]
    },
    {
      name: 'Converse All Star',
      description: 'Baskets classiques intemporelles',
      price: 69.99,
      image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500',
            category: 'Chaussures',
      inStock: true,
      featured: false,
      variants: [
        { size: '39', color: 'Noir', stock: 20, price: 69.99 },
        { size: '40', color: 'Noir', stock: 25, price: 69.99 },
        { size: '41', color: 'Noir', stock: 22, price: 69.99 },
        { size: '42', color: 'Noir', stock: 18, price: 69.99 },
        { size: '39', color: 'Blanc', stock: 15, price: 69.99 },
        { size: '40', color: 'Blanc', stock: 20, price: 69.99 }
      ]
    }
  ]

  // Insérer les produits
  for (const productData of products) {
    const { variants, ...product } = productData
    
    await prisma.product.create({
      data: {
        ...product,
        variants: {
          create: variants
        }
      }
    })
  }

  // Créer un utilisateur admin
  await prisma.user.upsert({
    where: { email: 'admin@boutique.com' },
    update: {},
    create: {
      email: 'admin@boutique.com',
      name: 'Admin',
      password: '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6ukx.LFvO.', // password: admin123
      role: 'ADMIN'
    }
  })

  // Créer un utilisateur normal
  await prisma.user.upsert({
    where: { email: 'user@boutique.com' },
    update: {},
    create: {
      email: 'user@boutique.com',
      name: 'Utilisateur Test',
      password: '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6ukx.LFvO.', // password: admin123
      role: 'USER'
    }
  })

  console.log('Base de données peuplée avec succès!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
