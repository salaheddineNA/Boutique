import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    
    console.log('Middleware - Path:', req.nextUrl.pathname)
    console.log('Middleware - Token:', JSON.stringify(token))
    
    // Protection des routes /admin
    if (req.nextUrl.pathname.startsWith("/admin") && !req.nextUrl.pathname.startsWith("/admin/login")) {
      console.log('Middleware - Checking admin access, role:', token?.role)
      if (token?.role !== "ADMIN" && token?.role !== "SUPER_ADMIN") {
        console.log('Middleware - Access denied, redirecting to login')
        return NextResponse.redirect(new URL("/admin/login", req.url))
      }
      console.log('Middleware - Access granted')
    }
    
    // Protection des routes /profile
    if (req.nextUrl.pathname.startsWith("/profile")) {
      if (!token) {
        return NextResponse.redirect(new URL("/login", req.url))
      }
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        // Allow access to /admin/login without authentication
        console.log('Middleware - Authorized callback, token exists:', !!token)
        return true
      },
    },
    pages: {
      signIn: '/admin/login',
    }
  }
)

export const config = {
  matcher: ["/admin/:path*", "/profile/:path*"],
}
