import Link from "next/link";
import AuthButtons from "./auth-buttons";
import { HomeIcon } from "lucide-react";

export default function MainHeader() {
    return (
        <nav className="bg-sky-950 text-white p-5 h-24 flex items-center justify-between">
            <Link href="/" className="text-3xl tracking-widest flex gap-2 items-center uppercase">
            <HomeIcon />
            <span>

            Fire Home
            </span>
            </Link>
            <ul className="flex gap-6 items-center">
                <li ><Link href="/property-search" className="uppercase tracking-widest hover:underline">Property Search</Link></li>
                <li><AuthButtons /></li>
            </ul>
        </nav>
    )
}