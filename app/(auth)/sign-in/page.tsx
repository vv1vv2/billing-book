import { redirect } from 'next/navigation';
import { signIn } from '../../auth'
import { use } from 'react';
import { AuthError } from 'next-auth';
import Link from 'next/link';
export default function Signup(props: PageProps<'/sign-in'>) {
     const searchParams = use(props.searchParams);
     const isCodeExist = !!searchParams.error;
    return <>
        <div className="sm:bg-transparent sm:border sm:w-120 m-auto mt-40 rounded-md sm:shadow-2xl border-gray-300 p-10">
            <form action={async (formdata) => {
                 "use server"
                  try {
                    await signIn('credentials', formdata);
                  } catch (e: unknown) {
                    if (e instanceof AuthError)
                        redirect('/sign-in?error=' + e.cause!.message)
                    throw e;
                  }
                }
            }>
                <div className="flex gap-4 mt-5">
                     <input type="hidden" name="redirectTo" value="/dashboard" />
                    <label htmlFor="email" className="basis-16 h-9 text-right leading-9 pr-2">邮箱 :</label>
                    <input name="email" id="email" type="email" className="flex-1 h-9 p-3 border-gray-300 rounded-md border focus:outline-gray-300"></input>
                </div>
                <div className="flex gap-4 mt-10">
                    <label htmlFor="password" className="basis-16 h-9 text-right leading-9 pr-2">密码 :</label>
                    <input name="password" id="password" type="password" className="flex-1 h-9 p-3 border-gray-300 rounded-md border  focus:outline-gray-300"></input>
                </div>
                { isCodeExist && <div className="flex gap-4 mt-2 mb-2">
                    <label htmlFor="password" className="basis-16 h-9 text-right leading-9 pr-2"></label>
                    <div className="flex-1 h-9 p-1 text-red-500 text-center">{ searchParams.error }</div>
                </div>}
                <div className={`flex gap-4 ${isCodeExist || "mt-10"}`}>
                    <label htmlFor="password" className="basis-16 h-9 text-right leading-9 pr-2"></label>
                    <input type="submit" value="登录" className="flex-1 h-9 p-1 border-gray-300 rounded-md text-white bg-green-600 border"/>
                </div>
                <div className={`flex gap-4 ${"mt-6"}`}>
                    <label htmlFor="password" className="basis-16 h-9 text-right leading-9 pr-2"></label>
                    <div className='flex-1 flex flex-row justify-between text-sm text-gray-400'>
                        <Link href={'/modify-password'}>忘记密码</Link>
                        <Link href={'/sign-up'}>注册</Link>
                    </div>
                </div>
               
            </form>
        </div>
    </>
}