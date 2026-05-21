import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

export function getTokenFromRequest(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization')
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7)
  }
  return null
}

export function verifyToken(token: string): any {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (error) {
    return null
  }
}

export async function verifyAdmin(request: NextRequest, requireSuperAdmin: boolean = false) {
  const token = getTokenFromRequest(request)
  
  if (!token) {
    return { error: 'Token manquant', status: 401 }
  }

  const decoded = verifyToken(token)
  
  if (!decoded) {
    return { error: 'Token invalide', status: 401 }
  }

  if (!['ADMIN', 'SUPER_ADMIN'].includes(decoded.role)) {
    return { error: 'Accès non autorisé', status: 403 }
  }

  if (requireSuperAdmin && decoded.role !== 'SUPER_ADMIN') {
    return { error: 'Accès réservé au super administrateur', status: 403 }
  }

  // Check if user is blocked or inactive
  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    select: { isBlocked: true, isActive: true, role: true }
  })

  if (!user) {
    return { error: 'Utilisateur non trouvé', status: 404 }
  }

  if (user.isBlocked) {
    return { error: 'Compte bloqué', status: 403 }
  }

  if (!user.isActive) {
    return { error: 'Compte désactivé', status: 403 }
  }

  return { decoded, user }
}
