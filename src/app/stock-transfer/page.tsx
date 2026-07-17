"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { stockData } from "@/data/mock";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Search, SlidersHorizontal, ArrowUpDown, MapPin, Check, Plus, Minus, ArrowRight, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// Diamond Icon SVG matching Figma
const DiamondIcon = ({ className }: { className?: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
    <path d="M6 3h12l4 6-10 13L2 9Z" />
    <path d="M11 3 8 9l4 13 4-13-3-6" />
    <path d="M2 9h20" />
  </svg>
);

export default function StockTransferPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProductSku, setSelectedProductSku] = useState<string | null>(null);
  
  const selectedProduct = selectedProductSku ? stockData.find(s => s.sku === selectedProductSku) : null;
  
  const [selectedStore, setSelectedStore] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("Stock transfer request submitted");
      router.push("/task-success");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8F8F6] pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#e5e7eb] h-[56px] px-[16px] flex items-center justify-between">
        <button 
          onClick={() => selectedProduct ? setSelectedProductSku(null) : router.back()}
          className="flex items-center text-[#1e4e8c] font-semibold text-[16px]"
        >
          <ChevronLeft className="w-5 h-5 mr-1" /> Back
        </button>
        <h1 className="font-bold text-[16px] absolute left-1/2 -translate-x-1/2">
          {selectedProduct ? "Stock Transfer" : "Stock Listing"}
        </h1>
        <div className="w-16" /> {/* Placeholder for balance */}
      </header>

      <main className="p-4 max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {!selectedProduct ? (
            <motion.div 
              key="listing"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              {/* Search and Filters */}
              <div className="flex gap-2 h-12">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280]" />
                  <input 
                    type="text" 
                    placeholder="Search by name, SKU..."
                    className="w-full h-full pl-10 pr-4 rounded-xl border border-[#e5e7eb] text-[14px] focus:outline-none focus:border-[#1e4e8c]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button className="w-12 h-12 rounded-xl border border-[#e5e7eb] bg-white flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="w-5 h-5 text-[#1a1a1a]" />
                </button>
                <button className="w-12 h-12 rounded-xl border border-[#e5e7eb] bg-white flex items-center justify-center shrink-0">
                  <ArrowUpDown className="w-5 h-5 text-[#1a1a1a]" />
                </button>
              </div>

              {/* Product List */}
              <div className="flex flex-col gap-3">
                {stockData.map(product => (
                  <Card 
                    key={product.sku} 
                    className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm cursor-pointer"
                    onClick={() => setSelectedProductSku(product.sku)}
                  >
                    <div className="flex gap-4 mb-4">
                      <div className="w-20 h-20 bg-[#f3f4f6] rounded-xl flex items-center justify-center shrink-0">
                        <DiamondIcon className="text-[#c7a15a] w-8 h-8" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <p className="text-[12px] font-bold text-[#6b7280] uppercase mb-1">SKU: {product.sku}</p>
                        <h3 className="text-[16px] font-bold text-[#1a1a1a] leading-tight">{product.name}</h3>
                        <p className="text-[13px] text-[#6b7280] mt-1">Variant: {product.variant}</p>
                      </div>
                    </div>
                    <div className="h-px w-full bg-[#e5e7eb] mb-3" />
                    <div className="flex justify-between items-center">
                      <p className="text-[13px] text-[#6b7280]">Availability</p>
                      <div className={cn(
                        "px-2 py-1 rounded-[4px] border",
                        product.availability === "OUT_OF_STOCK" ? "border-[#dc2626] text-[#dc2626]" : "border-[#00c70d] text-[#00c70d]"
                      )}>
                        <p className="text-[11px] font-bold uppercase">{product.availability.replace("_", " ")}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex flex-col gap-6"
            >
              {/* Product Info */}
              <Card className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
                <div className="flex gap-4 mb-4">
                  <div className="w-20 h-20 bg-[#f3f4f6] rounded-xl flex items-center justify-center shrink-0">
                    <DiamondIcon className="text-[#c7a15a] w-8 h-8" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-[12px] font-bold text-[#6b7280] uppercase mb-1">SKU: {selectedProduct.sku}</p>
                    <h3 className="text-[16px] font-bold text-[#1a1a1a] leading-tight">{selectedProduct.name}</h3>
                    <p className="text-[13px] text-[#6b7280] mt-1">Variant: {selectedProduct.variant}</p>
                  </div>
                </div>
                <div className="h-px w-full bg-[#e5e7eb] mb-3" />
                <div className="flex justify-between items-center">
                  <p className="text-[13px] text-[#6b7280]">Availability</p>
                  <div className={cn(
                    "px-2 py-1 rounded-[4px] border",
                    selectedProduct.availability === "OUT_OF_STOCK" ? "border-[#dc2626] text-[#dc2626]" : "border-[#00c70d] text-[#00c70d]"
                  )}>
                    <p className="text-[11px] font-bold uppercase">{selectedProduct.availability.replace("_", " ")}</p>
                  </div>
                </div>
              </Card>

              {/* Nearby Stores */}
              <div className="flex flex-col gap-3">
                <p className="text-[13px] font-bold text-[#6b7280] uppercase">Nearby Stores</p>
                
                {selectedProduct.nearbyStores.length > 0 ? (
                  <div className="flex flex-col gap-3">
                    {selectedProduct.nearbyStores.map((store) => {
                      const isSelected = selectedStore === store.id;
                      return (
                        <div 
                          key={store.id}
                          onClick={() => setSelectedStore(store.id)}
                          className={cn(
                            "p-4 rounded-xl border bg-white flex justify-between items-center cursor-pointer transition-colors",
                            isSelected ? "border-[#1e4e8c] bg-[#eff6ff]" : "border-[#e5e7eb]"
                          )}
                        >
                          <div className="flex gap-3">
                            <MapPin className="w-5 h-5 text-[#1e4e8c] shrink-0 mt-0.5" />
                            <div className="flex flex-col gap-1">
                              <p className="text-[15px] font-bold text-[#1a1a1a]">{store.name}</p>
                              <p className="text-[13px] text-[#6b7280]">
                                {store.distance} &bull; <span className="font-bold text-[#00c70d]">{store.stock} in stock</span>
                              </p>
                              <p className="text-[11px] text-[#6b7280]">Est. arrival: {store.estArrival}</p>
                            </div>
                          </div>
                          {isSelected ? (
                            <div className="w-7 h-7 bg-[#1e4e8c] rounded-full flex items-center justify-center shrink-0">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          ) : (
                            <button className="px-4 py-1.5 rounded-lg border border-[#1e4e8c] text-[#1e4e8c] text-[13px] font-semibold">
                              Select
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl border border-[#e5e7eb] bg-white flex justify-between items-center">
                    <p className="text-[15px] font-bold text-[#1a1a1a]">Not Available</p>
                    <button className="px-4 py-2 rounded-lg border border-[#1e4e8c] text-[#1e4e8c] text-[13px] font-semibold">
                      Contact Support
                    </button>
                  </div>
                )}
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-bold text-[#6b7280] uppercase">Quantity</p>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full border border-[#e5e7eb] bg-white flex items-center justify-center text-[#1a1a1a] active:scale-95"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="font-bold text-[18px] w-6 text-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full border border-[#e5e7eb] bg-white flex items-center justify-center text-[#1a1a1a] active:scale-95"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Reason */}
              <div className="flex flex-col gap-3">
                <p className="text-[13px] font-bold text-[#6b7280] uppercase">Reason</p>
                <select className="w-full h-12 px-4 rounded-xl border border-[#e5e7eb] bg-white text-[15px] text-[#1a1a1a] focus:outline-none focus:border-[#1e4e8c] appearance-none">
                  <option>Customer Waiting</option>
                  <option>Display Stock</option>
                  <option>Advance Order</option>
                </select>
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-3 pb-8">
                <p className="text-[13px] font-bold text-[#6b7280] uppercase">Notes</p>
                <Textarea 
                  placeholder="Additional notes..."
                  className="min-h-[100px] rounded-xl border-[#e5e7eb] bg-white resize-none text-[15px]"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Sticky Bottom CTA */}
      {selectedProduct && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[428px] bg-white border-t border-[#e5e7eb] p-4 z-50">
          <button 
            className={cn(
              "w-full h-[52px] rounded-xl flex items-center justify-center gap-2 transition-transform",
              isSubmitting || selectedProduct.nearbyStores.length === 0 ? "bg-[#9ca3af] text-white cursor-not-allowed" : "bg-[#1e4e8c] text-white active:scale-[0.98]"
            )}
            onClick={handleSubmit}
            disabled={isSubmitting || selectedProduct.nearbyStores.length === 0}
          >
            <span className="text-[16px] font-bold">{isSubmitting ? "Submitting..." : "Submit Request"}</span>
            {!isSubmitting && <ArrowRight className="w-5 h-5" />}
          </button>
        </div>
      )}
    </div>
  );
}
