import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getToken } from 'next-auth/jwt'

export const dynamic = 'force-dynamic'

// PUT - Update administrator status
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  let action: string = ''
  let token: any = null
  
  try {
    const body = await request.json()
    action = body.action

    if (!['activate', 'deactivate', 'block', 'unblock'].includes(action)) {
      return NextResponse.json(
        { error: 'Action non valide' },
        { status: 400 }
      )
    }

    // Get NextAuth token
    token = await getToken({ 
      req: request, 
      secret: process.env.NEXTAUTH_SECRET || "default_secret_for_development_please_change" 
    })
    
    if (!token) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    // Check if super admin
    if (token.role !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Accès non autorisé. Seul l\'administrateur principal peut gérer les administrateurs.' },
        { status: 403 }
      )
    }

    // Find current user
    const currentUser = await prisma.user.findUnique({
      where: { id: token.id as string }
    })

    if (!currentUser) {
      return NextResponse.json(
        { error: 'Utilisateur non trouvé' },
        { status: 404 }
      )
    }

    // Find target administrator
    const targetAdmin = await prisma.user.findUnique({
      where: { id: params.id }
    })

    if (!targetAdmin) {
      return NextResponse.json(
        { error: 'Administrateur non trouvé' },
        { status: 404 }
      )
    }

    if (!['ADMIN', 'SUPER_ADMIN'].includes(targetAdmin.role)) {
      return NextResponse.json(
        { error: 'Cet utilisateur n\'est pas un administrateur' },
        { status: 400 }
      )
    }

    // Prevent admin from managing themselves
    if (targetAdmin.id === currentUser.id) {
      return NextResponse.json(
        { error: 'Vous ne pouvez pas modifier votre propre compte' },
        { status: 400 }
      )
    }

    // Update status based on action
    let updateData: any = {}
    let message = ''

    switch (action) {
      case 'activate':
        updateData = { isActive: true, isBlocked: false, status: 'ACTIVE' }
        message = 'Administrateur activé avec succès'
        break
      case 'deactivate':
        updateData = { isActive: false, isBlocked: false, status: 'INACTIVE' }
        message = 'Administrateur désactivé avec succès'
        break
      case 'block':
        updateData = { isActive: false, isBlocked: true, status: 'BLOCKED' }
        message = 'Administrateur bloqué avec succès'
        break
      case 'unblock':
        updateData = { isActive: true, isBlocked: false, status: 'ACTIVE' }
        message = 'Administrateur débloqué avec succès'
        break
    }

    const updatedAdmin = await prisma.user.update({
      where: { id: params.id },
      data: updateData,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true,
        isActive: true,
        isBlocked: true,
        createdAt: true
      }
    })

    return NextResponse.json({
      message,
      administrator: updatedAdmin
    })
  } catch (error) {
    console.error('Update administrator status error:', error)
    console.error('Error details:', {
      action,
      targetId: params.id,
      currentUser: token?.id,
      error: error instanceof Error ? error.message : 'Unknown error'
    })
    return NextResponse.json(
      { error: 'Erreur lors de la mise à jour du statut de l\'administrateur' },
      { status: 500 }
    )
  }
}

// DELETE - Delete administrator
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  let token: any = null
  
  try {
    // Get NextAuth token
    token = await getToken({ 
      req: request, 
      secret: process.env.NEXTAUTH_SECRET || "default_secret_for_development_please_change" 
    })
    
    if (!token) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    // Check if super admin
    if (token.role !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Accès non autorisé. Seul l\'administrateur principal peut gérer les administrateurs.' },
        { status: 403 }
      )
    }

    // Find current user
    const currentUser = await prisma.user.findUnique({
      where: { id: token.id as string }
    })

    if (!currentUser) {
      return NextResponse.json(
        { error: 'Utilisateur non trouvé' },
        { status: 404 }
      )
    }

    // Find target administrator
    const targetAdmin = await prisma.user.findUnique({
      where: { id: params.id }
    })

    if (!targetAdmin) {
      return NextResponse.json(
        { error: 'Administrateur non trouvé' },
        { status: 404 }
      )
    }

    if (!['ADMIN', 'SUPER_ADMIN'].includes(targetAdmin.role)) {
      return NextResponse.json(
        { error: 'Cet utilisateur n\'est pas un administrateur' },
        { status: 400 }
      )
    }

    // Prevent admin from deleting themselves
    if (targetAdmin.id === currentUser.id) {
      return NextResponse.json(
        { error: 'Vous ne pouvez pas supprimer votre propre compte' },
        { status: 400 }
      )
    }

    // Check if this is the last admin
    const adminCount = await prisma.user.count({
      where: { role: { in: ['ADMIN', 'SUPER_ADMIN'] } }
    })

    if (adminCount <= 1) {
      return NextResponse.json(
        { error: 'Impossible de supprimer le dernier administrateur' },
        { status: 400 }
      )
    }

    // Delete the administrator
    await prisma.user.delete({
      where: { id: params.id }
    })

    return NextResponse.json({
      message: 'Administrateur supprimé avec succès'
    })
  } catch (error) {
    console.error('Delete administrator error:', error)
    console.error('Error details:', {
      targetId: params.id,
      currentUser: token?.id,
      error: error instanceof Error ? error.message : 'Unknown error'
    })
    return NextResponse.json(
      { error: 'Erreur lors de la suppression de l\'administrateur' },
      { status: 500 }
    )
  }
}
