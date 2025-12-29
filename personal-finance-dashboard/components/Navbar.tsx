"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { DollarSign, LineChart, Shield, TrendingUp, Bitcoin } from "lucide-react";

export function Navbar() {
    const pathname = usePathname();

    const links = [
        { href: "/", label: "Home", icon: TrendingUp },
        { href: "/savings", label: "Savings", icon: DollarSign },
        { href: "/bonds", label: "Bonds", icon: Shield },
        { href: "/index-funds", label: "Index Funds", icon: LineChart },
        { href: "/crypto", label: "Crypto", icon: Bitcoin },
    ];

    return (
        <nav className="sticky top-0 z-50 border-b border-white/5 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-14 items-center px-4">
                <div className="mr-4 hidden md:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2 font-bold">
                        <TrendingUp className="h-6 w-6" />
                        <span>FinDash</span>
                    </Link>
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        {links.slice(1).map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "transition-colors hover:text-foreground/80",
                                    pathname === link.href ? "text-foreground" : "text-foreground/60"
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Mobile Nav could be added here */}
            </div>
        </nav>
    );
}
