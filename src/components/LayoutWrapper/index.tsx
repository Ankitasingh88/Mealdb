'use client';

import Header from "@/components/Header";
import Login from "@/components/Login";
import { useUserContext } from "@/utils/contexts";
import { UserContextType } from "@/utils/types";
import Navigation from "../Navigation";
import Footer from "../Footer";


const LayoutWrapper = ({ children }: { children: React.ReactNode }) => {
    const { user, setUser } = useUserContext() as UserContextType;

    return (
        <>
            <div className="flex flex-col h-full">
                {!user?
                    <Login /> :
                    <>
                    <Header />
                    <Navigation/>
                    {children}  
                     <Footer/> 
                    </>
                }
            </div>
        </>
    )
}

export default LayoutWrapper;
