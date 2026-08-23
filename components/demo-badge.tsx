import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 text-xs text-muted-foreground",
        className
      )}
    >
      <FlaskConical className="h-3 w-3" aria-hidden />
      Demo Application · Sample Data
    </span>
  );
}
