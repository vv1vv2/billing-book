'use client'
import { LuChartNoAxesColumnIncreasing } from "react-icons/lu";
import { GoHomeFill } from "react-icons/go";
import { BsCreditCardFill } from "react-icons/bs";
import { IoPersonSharp } from "react-icons/io5";
import { useState } from "react";
import { IoAddCircle } from "react-icons/io5";
import AddBillingModal from "./AddBillingModal";

import Link from "next/link";
import { IconType } from "react-icons";
import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";

export default function MobileNavigator(props: React.PropsWithChildren<{ className?: string }>) {
    const className = props.className;
    const currentPath = usePathname();
    const [currentTab, setCurrentTab] = useState(currentPath);
    const [isOpenModal, setIsOpenModal] = useState(false);
    const navigatorItems: Array<[string, IconType]> = [
        ['/dashboard', GoHomeFill],
        ['/statistic', LuChartNoAxesColumnIncreasing],
        ['/balance', BsCreditCardFill],
        ['/person', IoPersonSharp]
    ]
    let navigatorEl = navigatorItems.map(([path, Icon]): React.ReactNode=> { return (
        <Link href={path} key={path}>
            <Icon className={`${currentTab == path ? "text-teal-600" : "text-gray-500"}`} onClick={setCurrentTab.bind(null, path)} size={40} />
        </Link>
        )
    })
    if (currentTab == '/dashboard') {
        const prefixs = navigatorEl.slice(0, 2);
        const suffixs = navigatorEl.slice(2, 4);
        navigatorEl = [
            ...prefixs,
            <Link key="Add" href="#" onClick={setIsOpenModal.bind(null, !isOpenModal)}>
                <IoAddCircle size={70} className="text-teal-600 relative bottom-7"/>
            </Link>,
            suffixs];
    }

    return <>
        <div className={`h-15 bg-white border-t border-t-gray-300 shadow-sm flex justify-between items-center ${className}`}>
            {navigatorEl}
        </div> 
        {isOpenModal && (<>
            <div onClick={setIsOpenModal.bind(null, false)} className="w-screen h-screen bg-black/20 absolute"/>
            <div className="absolute top-6/100 left-[4%] w-92/100 h-80/100">
                <SessionProvider>
                    <AddBillingModal closeModal={ setIsOpenModal.bind(null, false) } />
                </SessionProvider>
            </div>
            </>
        )}
    </>
}