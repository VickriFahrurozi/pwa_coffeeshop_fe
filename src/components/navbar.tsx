
"use client";

import { motion } from "motion/react-sync";
import { useState } from "react";
import Link from "next/link";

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
    const [isOpen, setIsOpen] = useState<string>("Statistics");
    const dataNavbar: NavbarItem[] = [
        { name: "Statistics", href: "/staff/statistics" },
        { name: "Menu", href: "/staff/menu" },
        { name: "Accounts", href: "/staff/accounts" },
    ];

    const renderLinks = () => dataNavbar.map((item) => (
        <MotionLink
            key={item.name}
            href={item.href}
            onClick={() => {
                setIsOpen(item.name);
            }}
            animate={{
                color: isOpen === item.name ? "var(--main)" : "#171717",
                backgroundColor: isOpen === item.name ? "#ffffff" : "rgba(255,255,255,0)",
            }}
            transition={{
                duration: 0.3,
                ease: "easeInOut",
            }}
            className={`w-fit rounded px-2 justify-self-center text-main`}
        >
            {item.name}
        </MotionLink>
    ));

    return (
        <>
            <header className="sticky top-0 z-50 grid h-20 w-full items-center bg-white font-bold grid-cols-5">
                <span className="bg-black text-white py-1 px-3 rounded w-fit">Logo</span>
                <nav aria-label="Primary navigation" className="col-span-4 grid grid-cols-3">
                    {renderLinks()}
                </nav>
            </header>
            <hr className="relative left-1/2 h-px w-screen -translate-x-1/2 border-0 bg-black mb-5" />
        </>
)
}

export default Navbar;