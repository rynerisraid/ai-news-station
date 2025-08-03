import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { authConfig } from './auth.config'
import { compare } from 'bcrypt-ts'
import { UserService } from '@/lib/services/user.service'

interface UserWithRole {
  id: string
  email: string
  name: string
  role: string
}

interface ExtendedSession {
  user: {
    id: string
    role: string
    name?: string | null
    email?: string | null
    image?: string | null
  }
}

export const { handlers: { GET, POST }, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  secret: process.env.AUTH_SECRET,
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const { email, password } = credentials as {
          email: string
          password: string
        }

        if (!email || !password) {
          return null
        }

        try {
          // 从数据库获取用户
          const user = await UserService.getUserByEmail(email)
          
          if (!user || !user.is_active) {
            return null
          }

          // 比较密码
          const passwordsMatch = await compare(password, user.password_hash)
          
          if (!passwordsMatch) {
            return null
          }

          // 移除密码哈希并返回用户信息
          const { password_hash, ...userWithoutPassword } = user
          
          return {
            id: user.id.toString(),
            email: user.email,
            name: user.name,
            role: user.role,
          } as UserWithRole
        } catch (error) {
          console.error('Authorization error:', error)
          return null
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: { token: any; user: any }) {
      if (user) {
        token.id = user.id
        token.role = (user as UserWithRole).role
      }
      return token
    },
    async session({ session, token }: { session: any; token: any }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
  },
})