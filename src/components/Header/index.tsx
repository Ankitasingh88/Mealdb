'use client'

import { useUserContext } from "@/utils/contexts";
import { UserContextType } from "@/utils/types";
import Image from "next/image";

const Header = () => {
    const {user, setUser} = useUserContext() as UserContextType;

    return (
        <div className="bg-[#679c62]  flex items-center relative border-1 justify-between"> 
            <Image src="/MEAL-MINT.png" width={100} height={100} alt='mealmint' className="rounded-b-xl" />
            <h1 className="hidden lg:block text-black-800 text-7xl text-center p-5 font-(family-name:--font-style-script) absolute top:0 right-[50%] translate-x-[50%]">MEAL - MINT</h1> 
            <div>
                <span className="mr-5">Logged in as: {user!.name}</span>
                <button onClick={() => setUser(null)} className="bg-amber-100 px-6 py-3 text-black mr-6 rounded-sm cursor-pointer hover:bg-green-800 ">Logout</button>
            </div>
        </div>         
    )
}
export default Header

