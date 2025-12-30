import { useState } from "react"

export default function Avatar(props: React.PropsWithChildren) {
    const [isFocus, setIsFocus] = useState(false);
    function handleFocus() {
        
    }
    return <>
        <div className="border w-10 h-10 bg-amber-200 rounded-[10rem]" onFocus={}>
        </div>
        children
    </>
}