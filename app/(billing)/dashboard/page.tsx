import BillingList from "../components/BillingList"
import { Billing } from "../types/billing"
import TotalBalanceCard from "../components/TotalBalanceCard"
import { getBillingList } from "@/api/server_function/register"

export default async function Dashboard() {
  const billings = await getBillingList();
  // console.log(billings);
  // const billings: Array<Billing> = [
  //   { name: '幼儿奶粉', channel: '京东', amount: 12421, type: "EXPENSE" },
  //   { name: '显卡', channel: '支付宝', amount: 1421, type: "INCOME" },
  //   { name: '幼儿奶粉', channel: '京东', amount: 421, type: "EXPENSE" },
  //   { name: '显卡', channel: '支付宝', amount: 11, type: "INCOME" },
  //   { name: '幼儿奶粉', channel: '京东', amount: 124210000, type: "EXPENSE" },
  //   { name: '显卡', channel: '支付宝', amount: 1421, type: "INCOME" },
  //   { name: '幼儿奶粉', channel: '京东', amount: 12421, type: "EXPENSE" },
  //   { name: '显卡', channel: '支付宝', amount: 1421, type: "INCOME" },
  //   { name: '幼儿奶粉', channel: '京东', amount: 12421, type: "EXPENSE" },
  //   { name: '显卡', channel: '支付宝', amount: 1421, type: "INCOME" },
  //   { name: '幼儿奶粉', channel: '京东', amount: 12421, type: "EXPENSE" }
  // ]
  return (
    <div className="bg-gray-50 relative h-full">
     <div className="h-[35%] relative overflow-hidden">
        <div className="rounded-b-[285dvw] w-[285dvw] boder h-[130dvh] absolute top-[-105dvh] left-[-94dvw] bg-teal-600" />
     </div>
      <div className="p-5 box-border h-[65%] flex flex-col">
        <div className="w-full p-5 box-border h-[27%] absolute top-[5vh] left-0">
          <TotalBalanceCard className="bg-teal-700 shadow-xl/27"/>
        </div>
        <h3 className="text-2xl text-black mb-4">Transaction History</h3>
        <div className="flex-1 overflow-scroll">
          <BillingList billings={billings as Array<Billing>}/>
        </div>
      </div>
    </div>
  )
}