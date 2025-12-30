// app/api/register/route.ts
import { NextResponse } from "next/server"
import { hash } from "@node-rs/argon2"
import { prisma } from "@/prisma"
import * as zod from 'zod'

const HASH_OPTIONS = {
  memoryCost: 2 ** 16, // 64MB
  timeCost: 3,
  parallelism: 1,
}

export async function POST(req: Request) {
  const userInfo = await req.json()

  const RegisterSchema = zod.object({
    email: zod.email('invalid email format'),
    password: zod.string().min(8, 'password should be more than 8 characters'),
    name: zod.string()
  })
  const validatedResult = RegisterSchema.safeParse(userInfo);
  if (!validatedResult.success) {
    return NextResponse.json({ error: validatedResult.error.issues[0].message });
  }
  const { email, password, name } = validatedResult.data;
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 })
  }

  // 2) Hash password with Argon2id
  const passwordHash = await hash(password, HASH_OPTIONS)

  // 3) Store in DB
  const user = await prisma.user.create({
    data: {
      email,
      name,
      passwordHash,
    },
  })

  return NextResponse.json({ id: user.id, email: user.email })
}
