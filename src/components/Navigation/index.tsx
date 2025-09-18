import Link from "next/link";
import { usePathname } from "next/navigation";

const Navigation = () => {
    const pathUrl = usePathname();

    return (
        <menu className="border-b-green-700 bg-orange-100 border-style:dashed; text-lg md:text-3xl border-2 ">
            <ul className="flex justify-around">
                <li ><Link className={`${pathUrl === '/' ? 'bg-green-300' : ''}`} href='/'>Home</Link></li>
                <li ><Link className={`${pathUrl === '/category' ? 'bg-green-300' : ''}`}  href='/category'>Category</Link></li>
                <li ><Link className={`${pathUrl === '/profilepage' ? 'bg-green-300' : ''}`}  href='/profilepage'>Profile</Link></li>             
            </ul>
        </menu>
    )
}

export default Navigation;