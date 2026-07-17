import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Package, AlertCircle, Gift, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type TaskCardProps = {
  task: {
    id: string;
    type: string;
    title: string;
    description: string;
    priority: string;
    status: string;
    time: string;
  };
};

const getIcon = (type: string) => {
  switch (type) {
    case "FOLLOW_UP": return <Phone className="w-5 h-5 text-primary" />;
    case "STOCK_CHECK": return <Package className="w-5 h-5 text-secondary" />;
    case "COMPLAINT": return <AlertCircle className="w-5 h-5 text-destructive" />;
    case "CUSTOMER_GREETING": return <Gift className="w-5 h-5 text-success" />;
    default: return <AlertCircle className="w-5 h-5" />;
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "HIGH": return "bg-destructive/10 text-destructive border-destructive/20";
    case "MEDIUM": return "bg-warning/10 text-warning border-warning/20";
    case "LOW": return "bg-success/10 text-success border-success/20";
    default: return "bg-muted text-muted-foreground";
  }
};

export function TaskCard({ task }: TaskCardProps) {
  const isCompleted = task.status === "COMPLETED";

  return (
    <Link href={task.type === "FOLLOW_UP" ? `/customer-calls` : (task.type === "STOCK_CHECK" ? "/stock-transfer" : "#")}>
      <Card className={cn(
        "p-16pt shadow-crm transition-all active:scale-[0.98] border-border hover:border-primary/30",
        isCompleted && "opacity-60 grayscale-[0.5]"
      )}>
        <div className="flex gap-16pt">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
            {getIcon(task.type)}
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className={cn("font-semibold text-base", isCompleted && "line-through")}>{task.title}</h3>
              <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">{task.time}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-1">{task.description}</p>
            <div className="flex justify-between items-center">
              <Badge variant="outline" className={cn("text-[10px] px-2 py-0 h-5 font-semibold", getPriorityColor(task.priority))}>
                {task.priority} PRIORITY
              </Badge>
              {!isCompleted && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
