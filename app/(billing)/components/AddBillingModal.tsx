'use client'
import { useActionState, useEffect, useState } from "react"
import { channel } from "../types/billing"
import { submitTransaction } from '../../api/server_function/register'
import { useSession } from "next-auth/react"
import { formattedDate } from "../utility/billing"
import { TransactionForm, BillingType } from "../types/billing"
import * as zod from "zod";
export default function AddBillingModal({ closeModal }: { closeModal: () => void}) {
    const session = useSession();
    const [currentType, setCurrentType] = useState<BillingType>("EXPENSE");
    const [formData, setFormData] = useState<Record<string, number|string>>({ spendBy: 3, spendFor: 1 });
    const [state, formAction, isPending] = useActionState(submitTransaction, {} as any);
    useEffect(() => {
        if (state.success) 
            closeModal()
    }, [state])

    function onChange(e: React.FormEvent<HTMLFormElement>) {
        const target = e.target as HTMLInputElement;
        setFormData({ ...formData, [target.name]: target.value, spender: session.data!.user!.id!,  type: currentType })
    }
    
    function toggleType(e: React.MouseEvent<HTMLDivElement>) {
        const target = e.target as HTMLButtonElement;
        setCurrentType(target.id as BillingType);
        setFormData({ ...formData, type: target.id });
    }

    return (
        <div className="shadow-2xl/50 text-gray-500 rounded-4xl bg-white w-full h-full overflow-scroll">
            <div onClick={toggleType} className="mt-7 pl-15 *:h-10 *:bg-gray-50 *:w-18">
                <button id="EXPENSE" className={`${currentType == "EXPENSE" && "bg-teal-600! text-white"}`}>支出</button>
                <button id="INCOME" className={`${currentType == "INCOME" && "bg-teal-600! text-white"}`}>收入</button></div>
            <form onChange={onChange} action={async () => {
                formAction(formData as TransactionForm);
            }} className="flex flex-col items-stretch pl-15 pr-15">
                <div className="relative mt-14">
                    <label className="text-sm tracking-widest absolute bottom-12" htmlFor="name">NAME</label>
                    <input 
                        className="
                            pl-3 h-10 focus-visible:outline-gray-300 
                            focus-visible:outline-2 w-full border border-gray-300 rounded-md
                        "
                        name="name"
                        id="name"
                        type="text"
                    />
                </div>
                <div className="relative mt-14">
                    <label className="text-sm tracking-widest absolute bottom-12" htmlFor="amount">AMOUNT</label>
                    <input className="pl-3 h-10 border focus-visible:outline-gray-300 focus-visible:outline-2  w-full border-gray-300 rounded-md" name="amount" id="amount" type="number" step={0.1} />
                </div>
                <div className="relative mt-14">
                    <label className="text-sm tracking-widest absolute bottom-12" htmlFor="amount">DATE</label>
                    <div tabIndex={0} className="border-gray-300 border has-focus:outline-gray-300 has-focus:outline-2 box-border overflow-hidden rounded-md">
                        <input 
                            className="pl-3 pr-3 h-10 focus-visible:outline-transparent w-full box-border"
                            name="date"
                            id="date"
                            type="date"
                            defaultValue={formattedDate()}
                        />
                    </div>
                </div>
                <div className="relative mt-14  min-w-30 ">
                    <label className="text-sm tracking-widest absolute bottom-12" htmlFor="channel">CHANNEL</label>
                    <div className="flex flex-wrap h-10 justify-start">
                        {
                            channel.map(channel => {
                                return (
                                    <p className="mr-4 mb-1" key={channel}>
                                        <input name="channel" className="mr-2" value={channel} id={channel} type="radio" />
                                        <label htmlFor={channel}>{channel}</label>
                                    </p>
                                )
                            })
                        }
                    </div>
                </div>
                <div className="relative mt-14">
                    <label className="text-sm tracking-widest absolute bottom-12" htmlFor="photo">PHOTO</label>
                    <input 
                        accept="image/*"
                        className="
                            h-10 leading-10 pl-3  w-full border-dashed
                            border-2 border-gray-300 rounded-md
                        "
                        name="photo"
                        type='file'
                        id="photo"
                    />
                </div>
                <div className="relative mt-14 mb-12">
                    <input
                        disabled={isPending}
                        className={
                            `
                                disabled:bg-gray-300 h-10 leading-10 pl-3 
                                w-full bg-green-700 text-white tracking-[1em] 
                                border-gray-300 rounded-md
                            `
                        }
                        name="submit"
                        type='submit'
                        id="submit"
                    />
                </div>
            </form>

        </div>
    )
}