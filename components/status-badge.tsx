import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STYLES: Record<string, string> = {
  // greens — healthy / done
  Active: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border-emerald-500/25",
  Completed: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border-emerald-500/25",
  Paid: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border-emerald-500/25",
  Connected: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border-emerald-500/25",
  "In Stock": "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border-emerald-500/25",
  // blues — in motion
  Processing: "bg-blue-500/12 text-blue-700 dark:text-blue-400 border-blue-500/25",
  New: "bg-blue-500/12 text-blue-700 dark:text-blue-400 border-blue-500/25",
  "In Progress": "bg-blue-500/12 text-blue-700 dark:text-blue-400 border-blue-500/25",
  // ambers — needs attention
  Pending: "bg-amber-500/12 text-amber-700 dark:text-amber-400 border-amber-500/25",
  "Low Stock": "bg-amber-500/12 text-amber-700 dark:text-amber-400 border-amber-500/25",
  "Partially Paid": "bg-amber-500/12 text-amber-700 dark:text-amber-400 border-amber-500/25",
  Review: "bg-amber-500/12 text-amber-700 dark:text-amber-400 border-amber-500/25",
  Lead: "bg-violet-500/12 text-violet-700 dark:text-violet-400 border-violet-500/25",
  Ready: "bg-cyan-500/12 text-cyan-700 dark:text-cyan-400 border-cyan-500/25",
  // reds — problems
  Overdue: "bg-red-500/12 text-red-700 dark:text-red-400 border-red-500/25",
  Cancelled: "bg-red-500/12 text-red-700 dark:text-red-400 border-red-500/25",
  "Out of Stock": "bg-red-500/12 text-red-700 dark:text-red-400 border-red-500/25",
  Refunded: "bg-red-500/12 text-red-700 dark:text-red-400 border-red-500/25",
  // neutrals
  Inactive: "bg-muted text-muted-foreground border-border",
  Paused: "bg-muted text-muted-foreground border-border",
  "Not Connected": "bg-muted text-muted-foreground border-border",
  "To Do": "bg-muted text-muted-foreground border-border",
};

export function StatusBadge({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", STYLES[status] ?? "", className)}
    >
      {status}
    </Badge>
  );
}

const PRIORITY_STYLES: Record<string, string> = {
  Low: "bg-muted text-muted-foreground border-border",
  Medium: "bg-blue-500/12 text-blue-700 dark:text-blue-400 border-blue-500/25",
  High: "bg-amber-500/12 text-amber-700 dark:text-amber-400 border-amber-500/25",
  Urgent: "bg-red-500/12 text-red-700 dark:text-red-400 border-red-500/25",
};

export function PriorityBadge({
  priority,
  className,
}: {
  priority: string;
  className?: string;
}) {
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", PRIORITY_STYLES[priority] ?? "", className)}
    >
      {priority}
    </Badge>
  );
}
