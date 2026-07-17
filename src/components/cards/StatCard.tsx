import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
};

export function StatCard({ title, value, icon, trend, className }: StatCardProps) {
  return (
    <Card className={cn("p-12pt flex flex-col justify-between shadow-sm border-border", className)}>
      <div className="flex justify-between items-start mb-2">
        <div className="text-muted-foreground w-8 h-8 rounded-full bg-muted flex items-center justify-center">
          {icon}
        </div>
        {trend && (
          <span className={cn(
            "text-[10px] font-semibold flex items-center gap-0.5",
            trend.isPositive ? "text-success" : "text-destructive"
          )}>
            {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
          </span>
        )}
      </div>
      <div>
        <h4 className="text-2xl font-bold mb-0.5">{value}</h4>
        <p className="text-xs text-muted-foreground font-medium">{title}</p>
      </div>
    </Card>
  );
}
