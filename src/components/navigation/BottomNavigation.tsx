"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Phone, Package, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Home" },
  { href: "/customer-calls", icon: Phone, label: "Calls" },
  { href: "/stock-transfer", icon: Package, label: "Stock" },
  { href: "/complaints", icon: AlertCircle, label: "Complaints" }, // Mock route for icon
];

export function BottomNavigation() {
  const pathname = usePathname();

  // Don't show bottom nav on login screen
  if (pathname === "/login") return null;

  return (
    <nav className="fixed bottom-0 w-full max-w-[428px] bg-background border-t border-border shadow-[0_-4px_12px_rgba(0,0,0,0.05)] z-50">
      <div className="flex justify-around items-center h-[64px]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full gap-1 pt-1",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
