import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function checkAdmin() {
  try {
    const admin = await prisma.user.findUnique({
      where: { email: 'admin@boutique.com' }
    })

    if (admin) {
      console.log('✅ Utilisateur admin trouvé:')
      console.log('   Email:', admin.email)
      console.log('   Nom:', admin.name)
      console.log('   Rôle:', admin.role)
      console.log('   Actif:', admin.isActive)
      console.log('   Bloqué:', admin.isBlocked)
      console.log('   Statut:', admin.status)
    } else {
      console.log('❌ Aucun utilisateur admin trouvé')
    }
  } catch (error) {
    console.error('❌ Erreur:', error)
  } finally {
    await prisma.$disconnect()
  }
}

checkAdmin()
