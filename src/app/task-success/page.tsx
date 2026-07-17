"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { todayProgress, tasksData } from "@/data/mock";
import { TaskCard } from "@/components/cards/TaskCard";

export default function TaskSuccessPage() {
  const router = useRouter();
  const nextTask = tasksData.find(t => t.status === "PENDING" && t.id !== "T-101");

  return (
    <div className="min-h-screen bg-background flex flex-col p-24pt relative">
      <div className="flex-1 flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center mb-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <CheckCircle className="w-12 h-12 text-success" />
          </motion.div>
        </motion.div>

        <motion.h1 
          className="text-2xl font-bold mb-2 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Task Completed!
        </motion.h1>
        
        <motion.p 
          className="text-muted-foreground text-center mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Your daily progress has been updated to {todayProgress.percentage + 5}%. Keep it up!
        </motion.p>

        {nextTask && (
          <motion.div 
            className="w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="text-sm font-semibold text-muted-foreground mb-3 text-center uppercase tracking-wider">
              Up Next
            </div>
            <TaskCard task={nextTask} />
          </motion.div>
        )}
      </div>

      <motion.div 
        className="pt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Button 
          className="w-full h-14 text-base gap-2" 
          onClick={() => router.push("/dashboard")}
        >
          Back to Dashboard <ArrowRight className="w-5 h-5" />
        </Button>
      </motion.div>
    </div>
  );
}
