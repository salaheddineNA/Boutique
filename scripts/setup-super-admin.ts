import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function setupSuperAdmin() {
  try {
    console.log('🔍 Recherche d\'utilisateurs existants...')
    
    // Check if any super admin already exists
    const existingSuperAdmin = await prisma.user.findFirst({
      where: { role: 'SUPER_ADMIN' }
    })

    if (existingSuperAdmin) {
      console.log('✅ Un SUPER_ADMIN existe déjà:', existingSuperAdmin.email)
      return
    }

    // Get all admins to promote the first one
    const admins = await prisma.user.findMany({
      where: { role: 'ADMIN' },
      orderBy: { createdAt: 'asc' }
    })

    if (admins.length === 0) {
      console.log('❌ Aucun administrateur trouvé. Création d\'un SUPER_ADMIN par défaut...')
      
      // Create a default super admin
      const defaultPassword = 'admin123456'
      const hashedPassword = await bcrypt.hash(defaultPassword, 12)
      
      const superAdmin = await prisma.user.create({
        data: {
          name: 'Super Administrateur',
          email: 'superadmin@example.com',
          password: hashedPassword,
          role: 'SUPER_ADMIN',
          status: 'ACTIVE',
          isActive: true,
          isBlocked: false
        }
      })

      console.log('✅ SUPER_ADMIN par défaut créé:')
      console.log('   Email:', superAdmin.email)
      console.log('   Mot de passe:', defaultPassword)
      console.log('⚠️  N\'oubliez pas de changer ce mot de passe par défaut !')
      
    } else {
      // Promote the first admin to super admin
      const firstAdmin = admins[0]
      
      const updatedAdmin = await prisma.user.update({
        where: { id: firstAdmin.id },
        data: { role: 'SUPER_ADMIN' }
      })

      console.log('✅ Premier administrateur promu en SUPER_ADMIN:')
      console.log('   Email:', updatedAdmin.email)
      console.log('   Nom:', updatedAdmin.name)
    }

    console.log('\n🎉 Configuration du SUPER_ADMIN terminée !')
    
  } catch (error) {
    console.error('❌ Erreur lors de la configuration:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Run the setup
setupSuperAdmin()
