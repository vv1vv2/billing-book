import type { Billing } from "../types/billing"
export default function BillingList(props: React.PropsWithChildren<{ billings: Array<Billing> }>) {
    const billings = props.billings;
    const billingList = billings.map((item, index) => {
        const { name, channel, amount, type } = item;
        const formattedAmount = (type == 'EXPENSE' ? '-' : '+') + ' ¥' + amount
        return (
            <div className="contents" key={index}>
                <div className="rounded-2xl p-2 flex ">
                    <div className="rounded-xl bg-blue-200 mr-2 w-12 h-12"></div>
                    <div className="flex-1 flex">
                        <div>
                            <div className="text-md text-black font-bold">{name}</div>
                            <div className="text-sm text-gray-400">{channel}</div>
                        </div>
                    </div>
                </div>
                <div className={`text-xl font-semibold ${ type == "EXPENSE" ? 'text-red-500' : "text-green-600"}`} >{formattedAmount}</div>
            </div>
           
        )
    })
    return (
        <div className="overflow-scroll grid grid-cols-[1fr_max-content] items-center h-full">
            {billingList}
        </div>
    )
}