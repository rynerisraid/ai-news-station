import type { NextAuthOptions } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
    newUser: '/register',
  },
  providers: [
    // added later in auth.ts since it requires bcrypt which is only compatible with Node.js
    // while this file is also used in non-Node.js environments
  ],
  callbacks: {
    async signIn({ user, account, profile, email, credentials }: { 
      user: any; 
      account: any; 
      profile?: any; 
      email?: any; 
      credentials?: any; 
    }) {
      // 这里可以添加额外的登录验证逻辑
      return true;
    },
    async jwt({ token, user }: { token: any; user: any; }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }: { session: any; token: any; }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
} satisfies NextAuthOptions;