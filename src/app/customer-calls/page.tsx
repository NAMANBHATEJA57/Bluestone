"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, Search, SlidersHorizontal, ArrowUpDown, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function CustomerCallsPage() {
  const router = useRouter();

  // Exact data from Figma
  const pendingCalls = [
    {
      id: "1",
      initials: "AK",
      name: "Anita Kapoor",
      product: "Diamond Solitaire Ring",
      price: "₹1,45,000",
      lastVisit: "Last visit: 3 days ago",
      tag: "HIGH",
      tagStyle: "bg-[#fef2f2] text-[#dc2626]",
      daysSinceCart: "5",
    },
    {
      id: "2",
      initials: "SR",
      name: "Suresh Reddy",
      product: "Gold Chain 22K",
      price: "₹78,500",
      lastVisit: "Last visit: 3 days ago",
      tag: "MEDIUM",
      tagStyle: "bg-[#fffbeb] text-[#f59e0b]",
      daysSinceCart: "3",
    },
    {
      id: "3",
      initials: "PM",
      name: "Priya Menon",
      product: "Pearl Necklace Set",
      price: "₹2,10,000",
      lastVisit: "Last visit: 3 days ago",
      tag: "LOW",
      tagStyle: "bg-[#ecfdf5] text-[#22c55e]",
      daysSinceCart: "1",
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F8F6] pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#e5e7eb] h-[56px] px-[16px] flex items-center justify-between">
        <button 
          onClick={() => router.back()}
          className="flex items-center text-[#1e4e8c] font-semibold text-[16px]"
        >
          <ChevronLeft className="w-5 h-5 mr-1" /> Back
        </button>
        <h1 className="font-bold text-[16px] absolute left-1/2 -translate-x-1/2 text-[#1a1a1a]">
          Today's Customer Calls
        </h1>
        <div className="w-16" /> {/* Placeholder */}
      </header>
      
      <main className="p-4 max-w-md mx-auto">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4">
          
          {/* Progress Card */}
          <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm flex flex-col gap-3">
            <div className="w-full h-2 bg-[#e5e7eb] rounded-full overflow-hidden">
              <div className="h-full bg-[#1e4e8c] w-1/5" />
            </div>
            
            <div className="flex justify-between items-center">
              <span className="font-bold text-[16px] text-[#1a1a1a]">1 of 5 completed</span>
              <span className="text-[13px] font-medium text-[#6b7280]">20%</span>
            </div>
            <p className="text-[13px] text-[#6b7280]">Remaining follow-ups for today</p>
          </div>

          {/* Search Bar */}
          <div className="flex gap-3 mt-1">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280]" />
              <input 
                type="text" 
                placeholder="Search by name, SKU..." 
                className="w-full h-[48px] pl-10 pr-4 rounded-xl border border-[#e5e7eb] bg-white text-[15px] focus:outline-none focus:border-[#1e4e8c]"
              />
            </div>
            <button className="w-[48px] h-[48px] bg-white border border-[#e5e7eb] rounded-xl flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-5 h-5 text-[#1a1a1a]" />
            </button>
            <button className="w-[48px] h-[48px] bg-white border border-[#e5e7eb] rounded-xl flex items-center justify-center shrink-0">
              <ArrowUpDown className="w-5 h-5 text-[#1a1a1a]" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-[#e5e7eb] mt-1">
            <button className="flex-1 py-3 border-b-2 border-[#1e4e8c] text-[#1e4e8c] font-bold text-[14px]">
              Pending
            </button>
            <button className="flex-1 py-3 text-[#6b7280] font-medium text-[14px]">
              Completed
            </button>
          </div>

          {/* Cards */}
          <div className="flex flex-col gap-4 mt-2">
            {pendingCalls.map((call) => (
              <div 
                key={call.id} 
                onClick={() => router.push(`/customer/${call.id}`)}
                className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm flex items-start justify-between cursor-pointer active:bg-gray-50 transition-colors"
              >
                
                <div className="flex gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#eff6ff] flex items-center justify-center shrink-0">
                    <span className="text-[#1e4e8c] font-bold text-[15px]">{call.initials}</span>
                  </div>
                  
                  <div className="flex flex-col">
                    <h3 className="font-bold text-[16px] text-[#1a1a1a]">{call.name}</h3>
                    <p className="text-[14px] text-[#6b7280] mt-0.5">{call.product}</p>
                    <p className="text-[13px] text-[#6b7280] mt-1.5">
                      <span className="font-bold text-[#1a1a1a]">{call.price}</span> • {call.lastVisit}
                    </p>
                    
                    <div className="flex items-center gap-2 mt-2.5">
                      <div className={cn("px-2 py-0.5 rounded-md", call.tagStyle)}>
                        <span className="text-[10px] font-bold uppercase tracking-wider">{call.tag}</span>
                      </div>
                      <span className="text-[13px] text-[#6b7280]">Days since cart: {call.daysSinceCart}</span>
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent card click
                    // Phone action here
                  }}
                  className="w-11 h-11 rounded-full bg-[#ecfdf5] flex items-center justify-center shrink-0 mt-2 active:scale-95 transition-transform"
                >
                  <PhoneCall className="w-5 h-5 text-[#22c55e]" />
                </button>

              </div>
            ))}
          </div>

        </motion.div>
      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[428px] bg-[#f8f8f6] border-t border-[#e5e7eb] p-4 z-50 flex items-center justify-center">
        <button className="w-full h-[52px] bg-[#1e4e8c] rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
          <span className="text-[16px] font-bold text-white">Resume Calls</span>
          <PhoneCall className="w-5 h-5 text-white" />
        </button>
      </div>

    </div>
  );
}
