import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type SearchBarProps = {
  placeholder?: string;
  onSearch?: (value: string) => void;
  onFilterClick?: () => void;
};

export function SearchBar({ placeholder = "Search...", onSearch, onFilterClick }: SearchBarProps) {
  return (
    <div className="flex gap-8pt mb-16pt">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder={placeholder}
          className="pl-9 h-11 bg-background border-border shadow-sm text-sm"
          onChange={(e) => onSearch?.(e.target.value)}
        />
      </div>
      {onFilterClick && (
        <Button 
          variant="outline" 
          size="icon" 
          className="h-11 w-11 shrink-0 bg-background border-border shadow-sm"
          onClick={onFilterClick}
        >
          <SlidersHorizontal className="w-4 h-4 text-foreground" />
        </Button>
      )}
    </div>
  );
}
