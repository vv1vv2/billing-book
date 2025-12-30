'use client'
import { CartesianGrid, Tooltip, Legend, Line, LineChart, XAxis, YAxis } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';
import BillingList from '../components/BillingList';
import type { Billing } from '../types/billing';

// #region Sample data
const data = [
    {
        name: 'Mon',
        uv: 400,
        pv: 2400,
        amt: 2400,
    },
    {
        name: 'Tue',
        uv: 300,
        pv: 4567,
        amt: 2400,
    },
    {
        name: 'Wed',
        uv: 320,
        pv: 1398,
        amt: 2400,
    },
    {
        name: 'Thu',
        uv: 200,
        pv: 9800,
        amt: 2400,
    },
    {
        name: 'Fri',
       
       
        amt: 2400,
    },
    {
        name: 'Sat',
        uv: 189,
        pv: 4800,
        amt: 2400,
    }, {
        name: 'Sun',
        uv: 189,
        pv: 4800,
        amt: 2400,
    }];
const mockBillings: Array<Billing> = [
    { name: '幼儿奶粉', channel: '京东', amount: 12421, type: "expense" },
    { name: '显卡', channel: '支付宝', amount: 1421, type: "income" },
    { name: '幼儿奶粉', channel: '京东', amount: 12421, type: "expense" },
    { name: '显卡', channel: '支付宝', amount: 1421, type: "income" },
    { name: '幼儿奶粉', channel: '京东', amount: 12421, type: "expense" },
    { name: '显卡', channel: '支付宝', amount: 1421, type: "income" },
    { name: '幼儿奶粉', channel: '京东', amount: 12421, type: "expense" },
    { name: '显卡', channel: '支付宝', amount: 1421, type: "income" },
    { name: '幼儿奶粉', channel: '京东', amount: 12421, type: "expense" },
    { name: '显卡', channel: '支付宝', amount: 1421, type: "income" },
    { name: '幼儿奶粉', channel: '京东', amount: 12421, type: "expense" }
]
// #endregion
export default function Statistic() {
    return (
        <div className='flex flex-col justify-start h-full'>
            <div className='flex flex-col items-center pl-6 pr-6 mt-20'>
                <div className='*:w-18 hw:bg-red-500 *:h-9 *:tracking-wider *:rounded-md mb-3 self-start *:text-gray-500'>
                    <button className='bg-teal-600 text-white!'>Day</button>
                    <button>Week</button>
                    <button>Month</button>
                    <button>Year</button>
                </div>
                <LineChart
                    style={{ width: '100%', aspectRatio: 1.5 }}
                    responsive
                    data={data}
                >
                    <Line type="monotone" dataKey="pv" stroke="pink" strokeWidth={2} name='家成' />
                    <Line type="monotone" dataKey="uv" stroke="skyblue" strokeWidth={2} name='家禾' />
                    <Legend />
                    <RechartsDevtools />
                    <Tooltip />
                    <XAxis dataKey="name" interval={'preserveStartEnd'} />
                </LineChart>
            </div>
            <div className='flex-1 min-h-0 p-5'>
                <BillingList billings={mockBillings}/>
            </div>
        </div>
    );
}