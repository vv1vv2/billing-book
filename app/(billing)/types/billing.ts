const channel = ["支付宝", "京东", "银行卡", "现金"] as const;
type Channel = (typeof channel)[number];
type BillingType = "INCOME" | "EXPENSE";

interface Billing {
    channel: Channel;
    name: string;
    amount: number;
    type: BillingType;
}

type TransactionForm = { 
    name: string,
    amount: number,
    channel: Channel,
    spendBy: number,
    spendFor: number,
    spender: string,
    type: BillingType
};

export type { Billing, TransactionForm, Channel, BillingType };
export  { channel }