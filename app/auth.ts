import NextAuth, { AuthError } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/prisma"
import { verify } from "@node-rs/argon2"
import * as zod from 'zod'
import { NextResponse } from "next/server"

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Credentials({
      authorize: async (credentials) => {
        let user = null
        const SignInfo = zod.object({
          email: zod.email("invalid email format"),
          password: zod.string()
        })
        const result = SignInfo.safeParse(credentials);
        console.log(result);
        if (!result.success) 
            throw new AuthError("Invalid credentials", { cause: {
              message: result.error.issues[0]?.message
          }});
        const signInfo = result.data;
        const { email, password } = signInfo;
        console.log(email, password);
        user = await prisma.user.findFirst({
          where: {
            email: email as string
          }
        });
        if (!user) {
          throw new AuthError("Invalid credentials", { cause: { message: "Invalid credentials" }});
        }

        if (user?.passwordHash) {
          if (await verify(user.passwordHash!, password as string)) {
            return user;
          } else {
            throw new AuthError("Invalid credentials", { cause: { message: "Invalid credentials" }});
          }
        } else {
          //other auth method
          console.log('trigger other auth method');
        }

        // logic to verify if the user exists
        // return user object with their profile data
        return user
      },
    })
  ],
   session: { 
    strategy: "jwt",
     maxAge: 7 * 24 * 60 * 60, // 7 天
  },
  pages: {
    signIn: "/sign-in",
  },
  callbacks: {
    authorized: async ({ request, auth }) => {
      // Logged user will be redirect to dashboard when accessing sign-in page
      if (request.nextUrl.pathname == '/sign-in' && !!auth) {
        return NextResponse.redirect(new URL('/dashboard', request.nextUrl));
      }
      // Logged in users are authenticated, otherwise redirect to login pag
      if (["/sign-up", "/modify-password"].includes(request.nextUrl.pathname))
        return true;
      return !!auth
    },
    jwt({ token, user }) {
      if (user) { // User is available during sign-in
        token.id = user.id
      }
      return token
    },
    session({ session, token }) {
      session.user.id = token.id as string
      return session
    }
  },
})