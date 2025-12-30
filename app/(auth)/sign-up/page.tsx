'use client'
import { ChangeEvent, InputEvent, useActionState, useEffect, useRef, useState } from 'react'
import { signup } from '../../api/server_function/register'
import { redirect } from 'next/navigation';

export default function Signup() {
    const [ state, action, isPending ] = useActionState<Record<string, any> | null, FormData>(signup, null);
    const [ formData, setFormData ]  = useState({
        name: "",
        email: "",
        password: ""
    });
    const preFormData = useRef(formData);
    console.log(state)
    useEffect(() => {
        if (isPending)
            preFormData.current = formData;
    }, [isPending])
    const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target!.name]: e.target.value })
    }
    useEffect(()=> {
        if (state?.success)
            redirect('/sign-in');
    }, [state])

    let fieldsErrorTipsObj = null; 
    if (!state?.existed && !state?.success) {
       if (Array.isArray(state)) {
            fieldsErrorTipsObj = state.reduce((result, item) => {
                result[item.path[0]] = item.message;
                return result;
            }, {})
       }
    }
    type FormData = typeof formData;
    const ifValueUpdated = Object.keys(preFormData.current).reduce((pre, item) => {
        pre[item] = preFormData.current[item as keyof FormData] !== formData[item as keyof FormData];
        return pre
    }, {} as Record<string, any>)
    return <>
        <div className="border w-120 p-4 m-auto mt-40 shadow-2xl rounded-md border-gray-300 p-10">
            <form action={action}>
                <div className="flex gap-4 mt-5">
                    <label htmlFor="name" className="basis-16 h-9 text-right leading-9 pr-2">名字 :</label>
                    <div className='flex-1 flex flex-col'>
                        <input onChange={onInputChange} value={formData.name} name="name" id="name" type="text" className="h-9 p-3 border-gray-300 rounded-md border  focus:outline-gray-300"></input>
                        <div className='text-center text-red-500 mt-2 leading-5 h-5 mb-2'>{ ifValueUpdated.name || fieldsErrorTipsObj?.name }</div>
                    </div>
                </div>
                <div className="flex gap-4">
                    <label htmlFor="email" className="basis-16 h-9 text-right leading-9 pr-2">邮箱 :</label>
                     <div className='flex-1 flex flex-col'>
                        <input onChange={onInputChange} value={formData.email} name="email" id="email" type="email" className="h-9 p-3 border-gray-300 rounded-md border focus:outline-gray-300"></input>
                        <div className='text-center text-red-500 mt-2 leading-5 h-5 mb-2'>{ (ifValueUpdated.email || fieldsErrorTipsObj?.email) || ((state as Record<string, any>)?.existed && 'account has existed') }</div>
                    </div>
                </div>
                <div className="flex gap-4">
                    <label htmlFor="password" className="basis-16 h-9 text-right leading-9 pr-2">密码 :</label>
                     <div className='flex-1 flex flex-col'>
                        <input placeholder='should be more than 8 characters' onChange={onInputChange} value={formData.password} name="password" id="password" type="password" className="h-9 p-3 border-gray-300 rounded-md border placeholder:text-gray-200 placeholder:from-neutral-50 focus:outline-gray-300"></input>
                        <div className='text-center text-red-500 mt-2 leading-5 h-5 mb-2'>{ ifValueUpdated.password || fieldsErrorTipsObj?.password }</div>
                    </div>
                </div>
                <div className="flex gap-4 mt-2">
                    <label htmlFor="password" className="basis-16 h-9 text-right leading-9 pr-2"></label>
                    <input  type="submit" className={`flex-1 h-9 p-1 border-gray-300 rounded-md text-white border ${isPending ? "bg-gray-200" : "bg-green-600"}`}/>
                </div>
            </form>
        </div>
    </>
}