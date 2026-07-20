"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const loginSchema = z.object({
  employeeId: z.string().min(3, "Employee ID is required"),
  password: z.string().min(4, "Password must be at least 4 characters"),
});

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      employeeId: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof loginSchema>) {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Successfully logged in");
      router.push("/dashboard");
    }, 1000);
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#1e4e8c]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/banner-image.png" 
          alt="Bluestone Banner" 
          className="w-full h-full object-cover"
        />
        {/* Subtle gradient to ensure logo pops, but not too dark to match Figma */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e4e8c]/40 via-transparent to-[#1e4e8c]/90" />
      </div>

      <div className="absolute inset-0 flex flex-col items-center pt-[20vh] z-10 pointer-events-none">
        <img src="/logo.svg" alt="Bluestone Logo" className="w-[120px] h-[120px] text-white" />
      </div>

      {/* Login Card */}
      <motion.div 
        className="mt-auto px-4 pb-6 z-10 w-full max-w-md mx-auto"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="p-6 rounded-2xl bg-white shadow-xl flex flex-col gap-6">
          <h2 className="text-[20px] font-bold text-[#1e4e8c]">Bluestone Connect</h2>
          
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-bold text-[#1a1a1a]">Employee ID</label>
              <input 
                {...form.register("employeeId")} 
                placeholder="Enter your employee ID" 
                className={cn(
                  "h-[48px] px-4 bg-white border rounded-xl text-[15px] focus:outline-none focus:border-[#1e4e8c] transition-colors",
                  form.formState.errors.employeeId ? "border-[#dc2626]" : "border-[#e5e7eb]"
                )}
              />
              {form.formState.errors.employeeId && (
                <p className="text-[#dc2626] text-[12px]">{form.formState.errors.employeeId.message}</p>
              )}
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-bold text-[#1a1a1a]">Password</label>
              <input 
                type="password" 
                {...form.register("password")} 
                placeholder="Enter Password" 
                className={cn(
                  "h-[48px] px-4 bg-white border rounded-xl text-[15px] focus:outline-none focus:border-[#1e4e8c] transition-colors",
                  form.formState.errors.password ? "border-[#dc2626]" : "border-[#e5e7eb]"
                )}
              />
              {form.formState.errors.password && (
                <p className="text-[#dc2626] text-[12px]">{form.formState.errors.password.message}</p>
              )}
            </div>

            <button 
              type="submit" 
              className={cn(
                "w-full h-[52px] bg-[#1e4e8c] text-white font-bold text-[16px] rounded-xl flex items-center justify-center transition-transform",
                isLoading ? "opacity-90" : "active:scale-[0.98]"
              )}
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
