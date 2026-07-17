import Link from "next/link";
import { Bell, Search, Menu } from "lucide-react";
import { employeeData } from "@/data/mock";

export function AppHeader({ title, variant = "default" }: { title?: string, variant?: "dashboard" | "default" }) {
  if (variant === "dashboard") {
    return (
      <header className="sticky top-0 z-50 bg-white border-b border-border h-[56px] px-[16px] flex items-center justify-between">
        <div className="h-[21px] w-[112px] relative flex items-center">
           <img src="/bluestone-logo.svg" alt="Bluestone" className="h-full object-contain" />
        </div>
        <div className="flex items-center gap-[12px]">
          <div className="relative w-9 h-9 flex items-center justify-center">
            <Bell className="w-[22px] h-[22px] text-foreground" />
            <span className="absolute top-[6px] right-[6px] w-2 h-2 bg-destructive rounded-full" />
          </div>
          <div className="w-8 h-8 rounded-full bg-[#e5e7eb] flex items-center justify-center text-sm font-semibold overflow-hidden">
            <img src={employeeData.avatarUrl} alt={employeeData.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground p-16pt flex items-center justify-between shadow-crm">
      <div className="flex items-center gap-16pt">
        <Menu className="w-6 h-6" />
        <h1 className="font-semibold text-lg">{title || "Bluestone CRM"}</h1>
      </div>
      <div className="flex items-center gap-16pt">
        <Search className="w-6 h-6" />
        <div className="relative">
          <Bell className="w-6 h-6" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-destructive rounded-full" />
        </div>
        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-semibold overflow-hidden border border-primary-foreground/20">
          <img src={employeeData.avatarUrl} alt={employeeData.name} className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
}
