'use server'
import {prisma} from '../../prisma';
import * as argon2 from '@node-rs/argon2';
import * as zod from 'zod';
import { TransactionForm } from '@/(billing)/types/billing';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';

export async function signup(state: Record<string, string> | null, form: FormData){
    const RegisterSchema = zod.object({
    email: zod.email('invalid email format'),
    password: zod.string().min(8, 'password should be more than 8 characters'),
    name: zod.string().nonempty('name shouldn\'t be empty')
  })
    const userInfo = Object.fromEntries(form.entries());
    const validatedResult = RegisterSchema.safeParse(userInfo);
    if (!validatedResult.success)
        return validatedResult.error.issues
    const { name, email, password } = validatedResult.data;
    try {
        const isUserExisted = await prisma.user.findFirst({
            where: { email }
        })
        if (isUserExisted)
                return { existed: true }
        const user = await prisma.user.create({
            data: {
                email: email as string, 
                name: name as string,
                passwordHash: await argon2.hash(password),
            }
        })
        return { success: true }
       
    } catch (e) {
        console.log(e)
        return { error: " sign up failed"}
    }
}




export async function submitTransaction(state: Record<string, string>, transaction: TransactionForm) {
   
    console.log("user Info is : ", transaction)
    const RegisterSchema = zod.object({
        name: zod.string().nonempty('name shouldn\'t be empty'),
        amount: zod.coerce.number().min(0, 'amount must greater than zero'),
        channel: zod.string().nonempty('channel shouldn\'t be empty'),
        spendFor: zod.coerce.number(),
        spendBy: zod.coerce.number(),
        spender: zod.string(),
        type: zod.enum(["EXPENSE", "INCOME"])
    });

    const validatedResult = RegisterSchema.safeParse(transaction);
    console.log(validatedResult);
    if (!validatedResult.success)
        return validatedResult.error.issues
    const { name, amount, channel, spendBy, spendFor,  spender, type } = validatedResult.data;

    try {

        const result = await prisma.transaction.create({
           data: {
                name, amount, channel, type,
                forMember: { connect: { id: spendBy } }, 
                byMember: { connect: { id: spendFor } },
                user: { connect: { id: spender }}
           },
        })
        revalidatePath('/dashboard');
        return { success: true, error: '' }

    } catch (e) {
        console.log(e)
        return { error: " transaction adding failed", success: false }
    }
}

export async function getBillingList() {
    const session = await auth();
    const userId = session!.user!.id;
    const billings = await prisma.transaction.findMany({
        where: { spenderId: userId},
        orderBy: [
            {
                createdAt: "desc"
            }
        ]
    })
    return billings.map(item => ({ ...item, amount: item.amount.toNumber() }));
}