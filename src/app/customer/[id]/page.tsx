"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ChevronLeft, Phone, MapPin, Diamond, 
  CheckCircle2, Clock, ShoppingBag, PhoneOff, 
  Calendar, ChevronRight, ArrowRight 
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  
  const [notes, setNotes] = useState("");
  const [selectedOutcome, setSelectedOutcome] = useState("Interested");

  const handleNext = () => {
    router.push("/task-success");
  };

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
          Customer Detail
        </h1>
        <button className="w-9 h-9 rounded-full bg-[#ecfdf5] flex items-center justify-center shrink-0">
          <Phone className="w-4 h-4 text-[#22c55e]" />
        </button>
      </header>
      
      <main className="p-4 max-w-md mx-auto">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6">
          
          {/* Customer Profile Card */}
          <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div className="flex gap-3 items-center">
                <div className="w-12 h-12 rounded-full bg-[#eff6ff] flex items-center justify-center shrink-0">
                  <span className="text-[#1e4e8c] font-bold text-[16px]">AK</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-[16px] text-[#1a1a1a]">Anita Kapoor</span>
                  <span className="text-[13px] text-[#6b7280]">High Net Worth Individual</span>
                </div>
              </div>
              <div className="px-2.5 py-1 rounded-md border border-[#c7a15a] bg-[#fffbeb]">
                <span className="text-[11px] font-bold text-[#c7a15a] uppercase">VIP</span>
              </div>
            </div>
            
            <div className="h-px w-full bg-[#e5e7eb]" />
            
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-3 text-[13px] text-[#6b7280]">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-[13px] text-[#6b7280]">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Bluestone - Phoenix Mall, Mumbai</span>
              </div>
            </div>
          </div>

          {/* Interested Product */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-[13px] text-[#6b7280] tracking-wider uppercase">Interested Product</h3>
            <div className="rounded-2xl border border-[#e5e7eb] bg-white shadow-sm overflow-hidden flex flex-col">
              
              {/* Product Image Placeholder */}
              <div className="w-full h-[160px] relative bg-[#d4af37] bg-opacity-30 overflow-hidden flex items-center justify-center">
                <img 
                  src="/ring.png" 
                  alt="Diamond Ring" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                {/* Center Icon */}
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center z-10 shadow-md">
                  <Diamond className="w-5 h-5 text-[#c7a15a]" />
                </div>
              </div>

              <div className="p-4 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-[16px] text-[#1a1a1a]">Diamond Solitaire Ring</span>
                  <span className="font-bold text-[18px] text-[#1e4e8c]">₹1,45,000</span>
                </div>
                
                <div className="flex flex-col gap-2 text-[13px]">
                  <div className="flex justify-between items-center">
                    <span className="text-[#6b7280]">Metal Type</span>
                    <span className="font-medium text-[#1a1a1a]">18K White Gold</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#6b7280]">Size</span>
                    <span className="font-medium text-[#1a1a1a]">14 (US 7)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Timeline */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-[13px] text-[#6b7280] tracking-wider uppercase">Customer Timeline</h3>
            <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
              <div className="relative pl-6 py-2 flex flex-col gap-6">
                {/* Vertical Line */}
                <div className="absolute left-[7px] top-3 bottom-3 w-px border-l-2 border-dashed border-[#e5e7eb]" />
                
                <div className="relative flex flex-col gap-1">
                  <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#1e4e8c] z-10" />
                  <span className="font-bold text-[14px] text-[#1a1a1a] leading-none mt-0.5">Visited Store</span>
                  <span className="text-[12px] text-[#6b7280]">Jul 12, 3:45 PM • Phoenix Mall</span>
                </div>
                
                <div className="relative flex flex-col gap-1">
                  <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#1e4e8c] z-10" />
                  <span className="font-bold text-[14px] text-[#1a1a1a] leading-none mt-0.5">Added to Cart</span>
                  <span className="text-[12px] text-[#6b7280]">Jul 12, 4:10 PM • Online Catalog</span>
                </div>

                <div className="relative flex flex-col gap-1">
                  <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#1e4e8c] z-10" />
                  <span className="font-bold text-[14px] text-[#1a1a1a] leading-none mt-0.5">Left Store</span>
                  <span className="text-[12px] text-[#6b7280]">Jul 12, 4:30 PM • Session Ended</span>
                </div>

                <div className="relative flex flex-col gap-1">
                  <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#1e4e8c] z-10" />
                  <span className="font-bold text-[14px] text-[#1a1a1a] leading-none mt-0.5">Reminder Sent</span>
                  <span className="text-[12px] text-[#6b7280]">Jul 15, 10:00 AM • CRM Automated</span>
                </div>

              </div>
            </div>
          </div>

          {/* Call Notes */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-[13px] text-[#6b7280] tracking-wider uppercase">Call Notes</h3>
            <textarea 
              placeholder="Add notes from your conversation..."
              className="min-h-[120px] p-4 rounded-2xl border border-[#e5e7eb] bg-white resize-none text-[15px] focus:outline-none focus:border-[#1e4e8c]"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          {/* Outcome */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-[13px] text-[#6b7280] tracking-wider uppercase">Outcome</h3>
            
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setSelectedOutcome("Interested")}
                className={cn(
                  "h-[48px] px-3 rounded-xl border flex items-center gap-2 transition-colors",
                  selectedOutcome === "Interested" 
                    ? "bg-[#eff6ff] border-[#1e4e8c]" 
                    : "bg-white border-[#e5e7eb]"
                )}
              >
                <CheckCircle2 className={cn("w-4 h-4", selectedOutcome === "Interested" ? "text-[#1e4e8c]" : "text-[#6b7280]")} />
                <span className={cn("text-[13px] font-bold", selectedOutcome === "Interested" ? "text-[#1e4e8c]" : "text-[#1a1a1a]")}>
                  Interested
                </span>
              </button>

              <button 
                onClick={() => setSelectedOutcome("Call Back Later")}
                className={cn(
                  "h-[48px] px-3 rounded-xl border flex items-center gap-2 transition-colors",
                  selectedOutcome === "Call Back Later" 
                    ? "bg-[#eff6ff] border-[#1e4e8c]" 
                    : "bg-white border-[#e5e7eb]"
                )}
              >
                <Clock className={cn("w-4 h-4", selectedOutcome === "Call Back Later" ? "text-[#1e4e8c]" : "text-[#6b7280]")} />
                <span className={cn("text-[13px] font-bold", selectedOutcome === "Call Back Later" ? "text-[#1e4e8c]" : "text-[#1a1a1a]")}>
                  Call Back Later
                </span>
              </button>

              <button 
                onClick={() => setSelectedOutcome("Bought Else...")}
                className={cn(
                  "h-[48px] px-3 rounded-xl border flex items-center gap-2 transition-colors",
                  selectedOutcome === "Bought Else..." 
                    ? "bg-[#eff6ff] border-[#1e4e8c]" 
                    : "bg-white border-[#e5e7eb]"
                )}
              >
                <ShoppingBag className={cn("w-4 h-4", selectedOutcome === "Bought Else..." ? "text-[#1e4e8c]" : "text-[#6b7280]")} />
                <span className={cn("text-[13px] font-bold", selectedOutcome === "Bought Else..." ? "text-[#1e4e8c]" : "text-[#1a1a1a]")}>
                  Bought Else...
                </span>
              </button>

              <button 
                onClick={() => setSelectedOutcome("No Answer")}
                className={cn(
                  "h-[48px] px-3 rounded-xl border flex items-center gap-2 transition-colors",
                  selectedOutcome === "No Answer" 
                    ? "bg-[#eff6ff] border-[#1e4e8c]" 
                    : "bg-white border-[#e5e7eb]"
                )}
              >
                <PhoneOff className={cn("w-4 h-4", selectedOutcome === "No Answer" ? "text-[#1e4e8c]" : "text-[#6b7280]")} />
                <span className={cn("text-[13px] font-bold", selectedOutcome === "No Answer" ? "text-[#1e4e8c]" : "text-[#1a1a1a]")}>
                  No Answer
                </span>
              </button>
            </div>
          </div>

          {/* Next Follow-up */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-[13px] text-[#6b7280] tracking-wider uppercase">Next Follow-up</h3>
            <button className="w-full bg-white border border-[#e5e7eb] rounded-xl p-4 flex items-center justify-between active:bg-[#f9fafb] transition-colors">
              <div className="flex items-center gap-3 text-[#1a1a1a]">
                <Calendar className="w-5 h-5 text-[#1e4e8c]" />
                <span className="font-medium text-[15px]">Jul 20, 2025</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#6b7280]" />
            </button>
          </div>

        </motion.div>
      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[428px] bg-[#f8f8f6] border-t border-[#e5e7eb] p-4 z-50 flex items-center justify-center">
        <button 
          className="w-full h-[52px] bg-[#294c84] rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          onClick={handleNext}
        >
          <span className="text-[16px] font-bold text-white">Save & Next Customer</span>
          <ArrowRight className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}
