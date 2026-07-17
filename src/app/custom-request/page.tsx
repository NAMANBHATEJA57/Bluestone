"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronDown, Calendar, ImagePlus } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useState } from "react";

export default function CustomRequestPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("Custom request submitted to design team!");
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
          Custom Request
        </h1>
        <div className="w-16" /> {/* Placeholder */}
      </header>
      
      <main className="p-4 max-w-md mx-auto">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6">
          
          <div className="flex flex-col gap-3">
            <h2 className="text-[16px] font-bold text-[#1a1a1a]">Customer Details</h2>
            {/* Customer Card */}
            <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#1e4e8c] flex items-center justify-center text-white text-[16px] font-bold">
                  AK
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-[15px] text-[#1a1a1a]">Amit Kumar</span>
                  <span className="text-[13px] text-[#6b7280]">+91 98765 43211</span>
                </div>
              </div>
              <div className="px-2 py-1 rounded-md bg-[#f3f4f6] border border-[#e5e7eb]">
                <p className="text-[11px] font-bold text-[#6b7280] uppercase">Tier Platinum</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-[16px] font-bold text-[#1a1a1a]">Request Details</h2>
            
            {/* Form Card */}
            <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm flex flex-col gap-5">
              
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1a1a1a]">Request Type</label>
                <div className="relative">
                  <select className="w-full h-[48px] px-4 rounded-xl border border-[#e5e7eb] bg-white text-[15px] appearance-none focus:outline-none focus:border-[#1e4e8c]">
                    <option>Custom Design</option>
                    <option>Modification</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1a1a1a]">Budget Range</label>
                <div className="relative">
                  <select className="w-full h-[48px] px-4 rounded-xl border border-[#e5e7eb] bg-white text-[15px] appearance-none focus:outline-none focus:border-[#1e4e8c]">
                    <option>₹50,000 - ₹1,00,000</option>
                    <option>₹1,00,000 - ₹2,00,000</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1a1a1a]">Target Date</label>
                <div className="relative">
                  <input 
                    type="text" 
                    defaultValue="24 Nov 2023"
                    className="w-full h-[48px] pl-10 pr-4 rounded-xl border border-[#e5e7eb] bg-white text-[15px] focus:outline-none focus:border-[#1e4e8c]"
                  />
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280] pointer-events-none" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1a1a1a]">Reference Image</label>
                <div className="w-full h-[100px] rounded-xl border-2 border-dashed border-[#e5e7eb] bg-[#f8f8f6] flex flex-col items-center justify-center gap-2 cursor-pointer active:bg-[#f3f4f6] transition-colors">
                  <ImagePlus className="w-6 h-6 text-[#6b7280]" />
                  <span className="text-[13px] text-[#6b7280] font-medium">Tap to upload reference image (Optional)</span>
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1a1a1a]">Additional Notes</label>
                <textarea 
                  className="w-full min-h-[100px] p-4 rounded-xl border border-[#e5e7eb] bg-white text-[15px] resize-none focus:outline-none focus:border-[#1e4e8c]"
                  defaultValue="Customer wants a rose gold finish with..."
                />
              </div>

            </div>
          </div>

        </motion.div>
      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[428px] bg-white border-t border-[#e5e7eb] p-4 z-50">
        <div className="flex flex-col gap-3">
          <button 
            className={cn(
              "w-full h-[52px] bg-[#1e4e8c] text-white font-bold text-[16px] rounded-xl flex items-center justify-center active:scale-[0.98] transition-transform",
              isSubmitting ? "opacity-90 cursor-not-allowed" : ""
            )}
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit to Design Team"}
          </button>
          <button 
            className="w-full h-[52px] bg-white border border-[#1e4e8c] text-[#1e4e8c] font-bold text-[16px] rounded-xl flex items-center justify-center active:scale-[0.98] transition-transform"
          >
            Save as Draft
          </button>
        </div>
      </div>
    </div>
  );
}
