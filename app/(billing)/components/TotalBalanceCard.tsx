import { PropsWithoutRef } from "react";

export default function TotalBalanceCard(props: PropsWithoutRef<{ className: string }>) {
    const className = props.className;
    return (
        <div className={`w-full p-4 h-full min-h-[150px] overflow-scroll rounded-2xl flex  flex-col justify-between text-white ${className}`}>
            <div className="min-w-[200px]">
                <div>total balance</div>
                <div className="text-2xl">¥ 232423</div>
            </div>
            <div className="flex w-full min-w-[250px] justify-between">
                <div>
                    <div>
                        income
                    </div>
                    <div>¥ 3241241</div>
                </div>
                <div>
                    <div>expense</div>
                    <div>¥ 23423214</div>
                </div>
            </div>
        </div>
    )
}