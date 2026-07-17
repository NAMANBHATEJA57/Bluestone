"use client";

import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/navigation/AppHeader";
import { employeeData, todayProgress } from "@/data/mock";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, TrendingUp, Clock, Target, LogOut } from "lucide-react";
import { motion } from "framer-motion";

export default function EndOfDayPage() {
  const router = useRouter();

  const handleEndDay = () => {
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-background pb-32pt">
      <AppHeader title="End of Day Summary" />
      
      <main className="p-16pt mt-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-24pt">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h1 className="text-2xl font-bold mb-1">Great Job Today!</h1>
            <p className="text-muted-foreground text-sm">Here is a summary of your performance.</p>
          </div>

          <div className="grid grid-cols-2 gap-16pt mb-24pt">
            <Card className="p-16pt border-border shadow-crm text-center">
              <div className="text-3xl font-bold text-primary mb-1">{todayProgress.completedTasks}</div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">Tasks Completed</p>
            </Card>
            <Card className="p-16pt border-border shadow-crm text-center">
              <div className="text-3xl font-bold text-success mb-1">{todayProgress.percentage}%</div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">Completion Rate</p>
            </Card>
          </div>

          <h3 className="font-semibold text-base mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-muted-foreground" /> Performance Metrics
          </h3>
          <Card className="p-16pt mb-24pt border-border shadow-crm space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-border">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-secondary" />
                <span className="font-semibold text-sm">Sales Target</span>
              </div>
              <span className="font-bold">{employeeData.performance.targetAchieved}%</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-border">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <span className="font-semibold text-sm">Hours Logged</span>
              </div>
              <span className="font-bold">8h 15m</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-success" />
                <span className="font-semibold text-sm">Follow-ups Done</span>
              </div>
              <span className="font-bold">{employeeData.performance.callsMade}</span>
            </div>
          </Card>

          <Button 
            className="w-full h-14 bg-destructive hover:bg-destructive/90 text-white font-semibold text-base gap-2"
            onClick={handleEndDay}
          >
            Clock Out & Exit <LogOut className="w-5 h-5 ml-1" />
          </Button>
        </motion.div>
      </main>
    </div>
  );
}
