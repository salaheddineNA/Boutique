import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: string
      isBlocked: boolean
      isActive: boolean
    } & DefaultSession["user"]
  }

  interface User {
    role: string
    isBlocked: boolean
    isActive: boolean
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    role: string
    isBlocked: boolean
    isActive: boolean
  }
}
