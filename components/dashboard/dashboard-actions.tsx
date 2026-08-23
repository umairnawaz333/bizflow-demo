"use client";

import { Download, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function DashboardActions() {
  return (
    <>
      <Button
        variant="outline"
        onClick={() => toast.success("Export started — demo only")}
      >
        <Download className="h-4 w-4" aria-hidden />
        Export
      </Button>
      <Button
        onClick={() => toast("New order creation is disabled in the demo")}
      >
        <Plus className="h-4 w-4" aria-hidden />
        New Order
      </Button>
    </>
  );
}
