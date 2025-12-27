"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Wallet, LineChart, PiggyBank, Bitcoin } from "lucide-react"

export function MainNav() {
    const pathname = usePathname()

    const routes = [
        {
            href: "/savings",
            label: "Savings",
            active: pathname === "/savings",
            icon: PiggyBank
        },
        {
            href: "/bonds",
            label: "Bonds",
            active: pathname === "/bonds",
            icon: Wallet
        },
        {
            href: "/index-funds",
            label: "Index Funds",
            active: pathname === "/index-funds",
            icon: LineChart
        },
        {
            href: "/crypto",
            label: "Crypto",
            active: pathname === "/crypto",
            icon: Bitcoin
        },
    ]

    return (
        <nav
            className={cn("flex items-center space-x-4 lg:space-x-6 mx-6")}
        >
            <Link
                href="/"
                className="text-lg font-bold mr-4 text-primary"
            >
                RiskDash
            </Link>
            {routes.map((route) => (
                <Link
                    key={route.href}
                    href={route.href}
                    className={cn(
                        "text-sm font-medium transition-colors hover:text-primary flex items-center gap-2",
                        route.active
                            ? "text-primary"
                            : "text-muted-foreground"
                    )}
                >
                    <route.icon className="h-4 w-4" />
                    {route.label}
                </Link>
            ))}
        </nav>
    )
}
