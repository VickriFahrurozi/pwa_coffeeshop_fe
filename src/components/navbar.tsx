
"use client";

import { motion } from "motion/react-sync";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Access = {
    isLogin: boolean;
    role : Role
}

type Role = "owner" | "staff" | "customer"

type NavbarItem = {
    name: string;
    href: string;
};

const MotionLink = motion.create(Link)


const Navbar = ({ isLogin, role }: Access) => {
    const pathname = usePathname()
    const dataNavbar: NavbarItem[] = [
        { name: "Statistics", href: "/staff/statistics" },
        { name: "Menu", href: "/staff/menu" },
        { name: "Accounts", href: "/staff/accounts" },
    ];

    const renderLinks = () => dataNavbar.map((item) => {
        const isActive = pathname == item.href
        return (
        <MotionLink
            key={item.name}
            href={item.href}
            animate={{
                color: isActive ? "var(--main)" : "#171717",
                backgroundColor: isActive ? "#ffffff" : "rgba(255,255,255,0)",
            }}
            transition={{
                duration: 0.3,
                ease: "easeInOut",
            }}
            className={`w-fit rounded px-2 justify-self-center`}
        >
            {item.name}
        </MotionLink >
    )
});

    return (
        <>
            <header className="sticky top-0 z-50 grid h-20 w-full items-center bg-white font-bold grid-cols-5">
                <span className="bg-black text-white py-1 px-3 rounded w-fit mx-2">Logo</span>
                <nav aria-label="Primary navigation" className="col-span-4 grid grid-cols-3">
                    {renderLinks()}
                </nav>
            </header>
            <hr className="sticky top-20 z-50 h-px w-full border-0 bg-black" />
        </>
)
}

export default Navbar;