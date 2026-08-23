"use client";

import { toast } from "sonner";
import { Download, Printer, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function OrderActions({ orderId }: { orderId: string }) {
  return (
    <>
      <Button
        variant="outline"
        onClick={() => toast.info(`Printing ${orderId} — demo only`)}
      >
        <Printer className="h-4 w-4" />
        Print
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.success(`Downloading ${orderId}.pdf — demo only`)}
      >
        <Download className="h-4 w-4" />
        Download
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.success(`Order ${orderId} sent to customer — demo only`)}
      >
        <Send className="h-4 w-4" />
        Send
      </Button>
    </>
  );
}
