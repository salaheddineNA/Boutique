'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

interface UseAdminAuthOptions {
  requireSuperAdmin?: boolean
  redirectTo?: string
}

export function useAdminAuth(options: UseAdminAuthOptions = {}) {
  const { requireSuperAdmin = false, redirectTo = '/login' } = options
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'loading') return;

    if (status === 'unauthenticated' || !session?.user) {
      router.push(redirectTo)
      return
    }

    const user = session.user as any

    // Check if user has admin role
    if (!['ADMIN', 'SUPER_ADMIN'].includes(user.role)) {
      router.push('/profile')
      return
    }

    // Check if user is blocked
    if (user.isBlocked) {
      router.push('/admin/blocked')
      return
    }

    // Check if user is inactive
    if (!user.isActive) {
      router.push('/admin/inactive')
      return
    }

    // Check if super admin is required
    if (requireSuperAdmin && user.role !== 'SUPER_ADMIN') {
      router.push('/admin')
      return
    }
  }, [session, status, router, redirectTo, requireSuperAdmin])
}
