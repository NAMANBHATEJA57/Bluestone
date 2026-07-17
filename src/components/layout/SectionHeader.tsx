import Link from "next/link";
import { ChevronRight } from "lucide-react";

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  actionHref?: string;
};

export function SectionHeader({ title, actionLabel, actionHref }: SectionHeaderProps) {
  return (
    <div className="flex justify-between items-center mb-16pt mt-24pt">
      <h2 className="font-semibold text-lg">{title}</h2>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="text-sm font-medium text-primary flex items-center">
          {actionLabel}
          <ChevronRight className="w-4 h-4 ml-0.5" />
        </Link>
      )}
    </div>
  );
}
