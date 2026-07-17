"use client";

import { AppHeader } from "@/components/navigation/AppHeader";
import { employeeData } from "@/data/mock";
import { Card } from "@/components/ui/card";
import { Megaphone, Phone, Package, AlertTriangle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#F8F8F6]">
      <AppHeader variant="dashboard" />
      
      <main className="p-4 pb-24 max-w-md mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col gap-6"
        >
          {/* Greeting Section */}
          <div className="flex flex-col gap-2 pt-2">
            <h1 className="text-[22px] font-bold text-[#1a1a1a]">Good Morning, {employeeData.name.split(" ")[0]} 👋</h1>
            <div className="flex flex-col gap-1 text-[13px] text-[#6b7280]">
              <p className="font-medium">Phoenix Mall, Mumbai</p>
              <p className="font-normal">Tuesday, 17 July</p>
            </div>
          </div>

          {/* Hero Card */}
          <Card className="p-4 rounded-2xl border border-[#e5e7eb] shadow-sm flex flex-col gap-4 bg-white">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center w-full">
                <p className="text-[14px] font-bold text-[#6b7280] uppercase">Today's Progress</p>
                <p className="text-[13px] font-semibold text-[#1e4e8c]">25% complete</p>
              </div>
              <div className="flex items-center gap-4">
                {/* Circular Progress */}
                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#1e4e8c" strokeWidth="8" strokeDasharray="175.93" strokeDashoffset="131.95" strokeLinecap="round" />
                  </svg>
                  <span className="absolute text-[15px] font-bold text-[#1a1a1a]">25%</span>
                </div>
                <div className="flex flex-col gap-1 flex-1">
                  <p className="text-[16px] font-bold text-[#1a1a1a]">1 of 4 Tasks Completed</p>
                  <p className="text-[13px] text-[#6b7280]">
                    Estimated Remaining Time: <span className="font-bold text-[#00c70d]">28 mins</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-[#e5e7eb]" />

            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <p className="text-[14px] font-bold text-[#1e4e8c] uppercase">Recommended Next Task</p>
                <div className="bg-[#fef2f2] px-2 py-1 rounded-md">
                  <p className="text-[11px] font-bold text-[#dc2626] uppercase">Critical</p>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <p className="text-[18px] font-extrabold text-[#1a1a1a]">Resolve Customer Complaint</p>
                <p className="text-[13px] text-[#6b7280] leading-[18px]">Delayed delivery affecting customer satisfaction.</p>
              </div>
              <Link href="/complaint/CPL-101">
                <div className="h-12 bg-[#1e4e8c] rounded-xl flex items-center justify-center active:scale-[0.98] transition-transform">
                  <p className="text-[14px] font-bold text-white">Resolve Now</p>
                </div>
              </Link>
            </div>
          </Card>

          {/* Today's Tasks Listing */}
          <div className="flex flex-col gap-3">
            <p className="text-[16px] font-bold text-[#1a1a1a]">Today's Tasks</p>
            
            <div className="flex flex-col gap-3">
              {/* Task 1 */}
              <Card className="p-4 rounded-2xl border border-[#e5e7eb] shadow-sm flex flex-col gap-3 bg-white">
                <div className="flex justify-between items-center">
                  <div className="flex gap-2 items-center">
                    <div className="w-7 h-7 bg-[#eff6ff] rounded-lg flex items-center justify-center">
                      <Megaphone className="w-4 h-4 text-[#1e4e8c]" />
                    </div>
                    <p className="text-[13px] font-semibold text-[#6b7280]">Communication</p>
                  </div>
                  <div className="bg-[#fffbeb] px-2 py-1 rounded-md">
                    <p className="text-[11px] font-bold text-[#c7a15a] uppercase">Medium</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-[16px] font-bold text-[#1a1a1a]">Today's Announcement</p>
                  <div className="flex gap-1 items-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#6b7280]"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    <p className="text-[13px] text-[#6b7280]">3 mins</p>
                  </div>
                  <div>
                    <span className="bg-[#f3f4f6] px-2 py-1 rounded-md text-[11px] font-semibold text-[#6b7280]">Open</span>
                  </div>
                </div>
                <Link href="/announcement">
                  <div className="h-12 bg-[#f3f4f6] rounded-xl flex items-center justify-center active:scale-[0.98] transition-transform">
                    <p className="text-[14px] font-semibold text-[#1e4e8c]">Listen</p>
                  </div>
                </Link>
              </Card>

              {/* Task 2 */}
              <Card className="p-4 rounded-2xl border border-[#e5e7eb] shadow-sm flex flex-col gap-3 bg-white">
                <div className="flex justify-between items-center">
                  <div className="flex gap-2 items-center">
                    <div className="w-7 h-7 bg-[#ecfdf5] rounded-lg flex items-center justify-center">
                      <Phone className="w-4 h-4 text-[#00c70d]" />
                    </div>
                    <p className="text-[13px] font-semibold text-[#6b7280]">Customer Follow-up</p>
                  </div>
                  <div className="bg-[#ecfdf5] px-2 py-1 rounded-md">
                    <p className="text-[11px] font-bold text-[#00c70d] uppercase">High</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-[16px] font-bold text-[#1a1a1a]">Abandoned Cart Calls</p>
                  <div className="flex gap-1 items-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#6b7280]"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    <p className="text-[13px] text-[#6b7280]">15 mins</p>
                  </div>
                  <div>
                    <span className="bg-[#f3f4f6] px-2 py-1 rounded-md text-[11px] font-semibold text-[#6b7280]">Open</span>
                  </div>
                </div>
                <Link href="/customer-calls">
                  <div className="h-12 bg-[#f3f4f6] rounded-xl flex items-center justify-center active:scale-[0.98] transition-transform">
                    <p className="text-[14px] font-semibold text-[#1e4e8c]">Start Calling</p>
                  </div>
                </Link>
              </Card>

              {/* Task 3 */}
              <Card className="p-4 rounded-2xl border border-[#e5e7eb] shadow-sm flex flex-col gap-3 bg-white">
                <div className="flex justify-between items-center">
                  <div className="flex gap-2 items-center">
                    <div className="w-7 h-7 bg-[#eff6ff] rounded-lg flex items-center justify-center">
                      <Package className="w-4 h-4 text-[#1e4e8c]" />
                    </div>
                    <p className="text-[13px] font-semibold text-[#6b7280]">Inventory</p>
                  </div>
                  <div className="bg-[#fffbeb] px-2 py-1 rounded-md">
                    <p className="text-[11px] font-bold text-[#c7a15a] uppercase">Medium</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-[16px] font-bold text-[#1a1a1a]">Stock Transfer</p>
                  <div className="flex gap-1 items-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#6b7280]"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    <p className="text-[13px] text-[#6b7280]">5 mins</p>
                  </div>
                  <div>
                    <span className="bg-[#f3f4f6] px-2 py-1 rounded-md text-[11px] font-semibold text-[#6b7280]">Open</span>
                  </div>
                </div>
                <Link href="/stock-transfer">
                  <div className="h-12 bg-[#f3f4f6] rounded-xl flex items-center justify-center active:scale-[0.98] transition-transform">
                    <p className="text-[14px] font-semibold text-[#1e4e8c]">Request Stock</p>
                  </div>
                </Link>
              </Card>

              {/* Task 4 */}
              <Card className="p-4 rounded-2xl border border-[#e5e7eb] shadow-sm flex flex-col gap-3 bg-white">
                <div className="flex justify-between items-center">
                  <div className="flex gap-2 items-center">
                    <div className="w-7 h-7 bg-[#fef2f2] rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4 text-[#dc2626]" />
                    </div>
                    <p className="text-[13px] font-semibold text-[#6b7280]">Customer Support</p>
                  </div>
                  <div className="bg-[#fef2f2] px-2 py-1 rounded-md">
                    <p className="text-[11px] font-bold text-[#dc2626] uppercase">Critical</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-[16px] font-bold text-[#1a1a1a]">Customer Complaint</p>
                  <div className="flex gap-1 items-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#6b7280]"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    <p className="text-[13px] text-[#6b7280]">10 mins</p>
                  </div>
                  <div>
                    <span className="bg-[#f3f4f6] px-2 py-1 rounded-md text-[11px] font-semibold text-[#6b7280]">Open</span>
                  </div>
                </div>
                <Link href="/complaint/CPL-101">
                  <div className="h-12 bg-[#f3f4f6] rounded-xl flex items-center justify-center active:scale-[0.98] transition-transform">
                    <p className="text-[14px] font-semibold text-[#1e4e8c]">Resolve</p>
                  </div>
                </Link>
              </Card>
            </div>
          </div>

          {/* Quick Stats Section */}
          <div className="flex flex-col gap-3">
            <p className="text-[16px] font-bold text-[#1a1a1a]">Quick Stats</p>
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-4 rounded-2xl border border-[#e5e7eb] shadow-sm bg-white flex flex-col gap-2">
                <p className="text-[12px] font-medium text-[#6b7280]">Tasks Completed</p>
                <p className="text-[20px] font-bold text-[#1a1a1a]">1</p>
              </Card>
              <Card className="p-4 rounded-2xl border border-[#e5e7eb] shadow-sm bg-white flex flex-col gap-2">
                <p className="text-[12px] font-medium text-[#6b7280]">Calls Remaining</p>
                <p className="text-[20px] font-bold text-[#1a1a1a]">5</p>
              </Card>
              <Card className="p-4 rounded-2xl border border-[#e5e7eb] shadow-sm bg-white flex flex-col gap-2">
                <p className="text-[12px] font-medium text-[#6b7280]">Pending Requests</p>
                <p className="text-[20px] font-bold text-[#1a1a1a]">1</p>
              </Card>
              <Card className="p-4 rounded-2xl border border-[#dc2626] shadow-sm bg-[#fef2f2] flex flex-col gap-2">
                <p className="text-[12px] font-medium text-[#dc2626]">Critical Issues</p>
                <p className="text-[20px] font-bold text-[#dc2626]">1</p>
              </Card>
            </div>
          </div>

        </motion.div>
      </main>
    </div>
  );
}
