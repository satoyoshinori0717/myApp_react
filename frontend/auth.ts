import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import { prisma } from '@/lib/prisma'

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],
  callbacks: {
    async signIn({ user }) {
      const email = user.email

      if (!email) return false

      // DBに登録済みかチェック
      const registeredUser = await prisma.user.findUnique({
        where: { email }
      })

      if (!registeredUser) return false // 未登録
      return true // 登録済み
    }
  }
})