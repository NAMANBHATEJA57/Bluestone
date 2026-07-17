import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, ChevronRight, History } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type CustomerCardProps = {
  customer: {
    id: string;
    name: string;
    phone: string;
    lastVisit: string;
    interestedIn: string[];
    status: string;
  };
};

export function CustomerCard({ customer }: CustomerCardProps) {
  const isHotLead = customer.status === "HOT_LEAD";

  return (
    <Card className="p-16pt shadow-crm border-border">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-base mb-1">{customer.name}</h3>
          <p className="text-sm text-muted-foreground">{customer.phone}</p>
        </div>
        {isHotLead && (
          <Badge className="bg-warning text-warning-foreground hover:bg-warning font-semibold text-[10px]">
            HOT LEAD
          </Badge>
        )}
      </div>
      
      <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
        <History className="w-3.5 h-3.5" />
        <span>Last visit: {customer.lastVisit}</span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {customer.interestedIn.map(interest => (
          <Badge key={interest} variant="secondary" className="font-normal text-xs bg-muted text-foreground">
            {interest}
          </Badge>
        ))}
      </div>

      <div className="flex gap-3">
        <Link href={`tel:${customer.phone.replace(/\s/g, '')}`} className="flex-1">
          <div className="w-full py-2 flex items-center justify-center gap-2 rounded-lg border border-primary text-primary font-medium text-sm active:bg-primary/5 transition-colors">
            <Phone className="w-4 h-4" />
            Call
          </div>
        </Link>
        <Link href={`/customer/${customer.id}`} className="flex-1">
          <div className="w-full py-2 flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm active:bg-primary/90 transition-colors shadow-sm shadow-primary/20">
            Details
            <ChevronRight className="w-4 h-4" />
          </div>
        </Link>
      </div>
    </Card>
  );
}
