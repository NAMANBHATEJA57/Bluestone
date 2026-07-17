"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Phone, Receipt, Calendar, AlertTriangle, Truck, ChevronRight, Gift, DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function ComplaintDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleResolve = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("Complaint resolved successfully!");
      router.push("/task-success");
    }, 1000);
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
          Customer Complaint
        </h1>
        <div className="px-2 py-1 rounded-md bg-[#dc2626]">
          <p className="text-[10px] font-bold text-white uppercase tracking-wider">CRITICAL</p>
        </div>
      </header>
      
      <main className="p-4 max-w-md mx-auto">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6">
          
          {/* Customer Card */}
          <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div className="flex gap-3 items-center">
                <div className="w-12 h-12 rounded-full bg-[#eff6ff] flex items-center justify-center">
                  <span className="text-[#1e4e8c] font-bold text-[16px]">RK</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-[16px] text-[#1a1a1a]">Rajesh Kumar</span>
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
                <span>+91 99887 76655</span>
              </div>
              <div className="flex items-center gap-3 text-[13px] text-[#6b7280]">
                <Receipt className="w-4 h-4 shrink-0" />
                <span>ORD-2025-4521</span>
              </div>
              <div className="flex items-center gap-3 text-[13px] text-[#6b7280]">
                <Calendar className="w-4 h-4 shrink-0" />
                <span>Purchase Date: Jun 28, 2025</span>
              </div>
            </div>
          </div>

          {/* Issue Details */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-[13px] text-[#6b7280] tracking-wider uppercase">Issue Details</h3>
            <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#dc2626]" />
                <span className="font-bold text-[16px] text-[#1a1a1a]">Delayed Delivery</span>
              </div>
              
              <div className="flex flex-col gap-2">
                <span className="text-[14px] text-[#6b7280]">Expected Delivery: Jul 10, 2025</span>
                <div className="flex items-center gap-2 text-[#dc2626]">
                  <Truck className="w-4 h-4 shrink-0" />
                  <span className="text-[14px] font-bold">Current Status: In Transit - Delayed</span>
                </div>
              </div>

              <div className="w-full bg-[#fef2f2] border border-[#fecaca] rounded-xl p-3 flex items-center gap-2 text-[#dc2626]">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span className="text-[13px] font-bold">Delayed by 2 days</span>
              </div>
            </div>
          </div>

          {/* Order Timeline */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-[13px] text-[#6b7280] tracking-wider uppercase">Order Timeline</h3>
            <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
              <div className="relative pl-6 py-2 flex flex-col gap-6">
                {/* Vertical Line */}
                <div className="absolute left-1.5 top-3 bottom-3 w-px border-l-2 border-dashed border-[#e5e7eb]" />
                
                {/* Timeline Items */}
                <div className="relative flex justify-between items-start">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-[#1e4e8c] z-10" />
                  <span className="font-bold text-[14px] text-[#1a1a1a]">Order Placed</span>
                  <span className="text-[13px] text-[#6b7280]">Jun 28</span>
                </div>
                
                <div className="relative flex justify-between items-start">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-[#1e4e8c] z-10" />
                  <span className="font-bold text-[14px] text-[#1a1a1a]">Manufacturing</span>
                  <span className="text-[13px] text-[#6b7280]">Jul 1 - Jul 5</span>
                </div>

                <div className="relative flex justify-between items-start">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-[#1e4e8c] z-10" />
                  <span className="font-bold text-[14px] text-[#1a1a1a]">Dispatch</span>
                  <span className="text-[13px] text-[#6b7280]">Jul 6</span>
                </div>

                <div className="relative flex justify-between items-start">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-[#1e4e8c] z-10" />
                  <span className="font-bold text-[14px] text-[#1a1a1a]">Courier Picked Up</span>
                  <span className="text-[13px] text-[#6b7280]">Jul 7</span>
                </div>

                <div className="relative flex justify-between items-start">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-[#dc2626] z-10" />
                  <div className="flex flex-col">
                    <span className="font-bold text-[14px] text-[#dc2626]">Delivery Delayed</span>
                    <span className="text-[12px] text-[#dc2626]">Courier delay - weather conditions</span>
                  </div>
                  <span className="text-[13px] text-[#6b7280]">Jul 10 - Expected</span>
                </div>

              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-[13px] text-[#6b7280] tracking-wider uppercase">Quick Actions</h3>
            <div className="flex flex-col gap-3">
              <button className="w-full bg-white border border-[#e5e7eb] rounded-xl p-4 flex items-center justify-between active:bg-[#f9fafb] transition-colors">
                <div className="flex items-center gap-3 text-[#1a1a1a]">
                  <Phone className="w-5 h-5 text-[#22c55e]" />
                  <span className="font-bold text-[15px]">Call Customer</span>
                </div>
                <ChevronRight className="w-5 h-5 text-[#6b7280]" />
              </button>
              
              <button className="w-full bg-white border border-[#e5e7eb] rounded-xl p-4 flex items-center justify-between active:bg-[#f9fafb] transition-colors">
                <div className="flex items-center gap-3 text-[#1a1a1a]">
                  <AlertTriangle className="w-5 h-5 text-[#dc2626]" />
                  <span className="font-bold text-[15px]">Escalate to Manager</span>
                </div>
                <ChevronRight className="w-5 h-5 text-[#6b7280]" />
              </button>

              <button className="w-full bg-white border border-[#e5e7eb] rounded-xl p-4 flex items-center justify-between active:bg-[#f9fafb] transition-colors">
                <div className="flex items-center gap-3 text-[#1a1a1a]">
                  <Calendar className="w-5 h-5 text-[#1e4e8c]" />
                  <span className="font-bold text-[15px]">Reschedule Delivery</span>
                </div>
                <ChevronRight className="w-5 h-5 text-[#6b7280]" />
              </button>

              <button className="w-full bg-white border border-[#e5e7eb] rounded-xl p-4 flex items-center justify-between active:bg-[#f9fafb] transition-colors">
                <div className="flex items-center gap-3 text-[#1a1a1a]">
                  <Gift className="w-5 h-5 text-[#c7a15a]" />
                  <span className="font-bold text-[15px]">Offer Compensation</span>
                </div>
                <ChevronRight className="w-5 h-5 text-[#6b7280]" />
              </button>

              <button className="w-full bg-white border border-[#e5e7eb] rounded-xl p-4 flex items-center justify-between active:bg-[#f9fafb] transition-colors">
                <div className="flex items-center gap-3 text-[#1a1a1a]">
                  <DollarSign className="w-5 h-5 text-[#1a1a1a]" />
                  <span className="font-bold text-[15px]">Issue Refund</span>
                </div>
                <ChevronRight className="w-5 h-5 text-[#6b7280]" />
              </button>
            </div>
          </div>

          {/* Resolution Notes */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-[13px] text-[#6b7280] tracking-wider uppercase">Resolution Notes</h3>
            <textarea 
              placeholder="Document the resolution..."
              className="min-h-[120px] p-4 rounded-2xl border border-[#e5e7eb] bg-white resize-none text-[15px] focus:outline-none focus:border-[#dc2626]"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

        </motion.div>
      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[428px] bg-white border-t border-[#e5e7eb] p-4 z-50">
        <button 
          className={cn(
            "w-full h-[52px] rounded-xl flex items-center justify-center gap-2 transition-transform",
            isSubmitting ? "bg-[#fca5a5] text-white cursor-not-allowed" : "bg-[#dc2626] text-white active:scale-[0.98]"
          )}
          onClick={handleResolve}
          disabled={isSubmitting}
        >
          <span className="text-[16px] font-bold">{isSubmitting ? "Submitting..." : "Resolve Complaint"}</span>
        </button>
      </div>
    </div>
  );
}
