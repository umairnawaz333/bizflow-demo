"use client";

import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft, Download, Printer, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InvoiceDetailActions({ invoiceId }: { invoiceId: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
      <Button variant="ghost" render={<Link href="/invoices" />}>
        <ArrowLeft className="h-4 w-4" />
        Back to invoices
      </Button>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" onClick={() => window.print()}>
          <Printer className="h-4 w-4" />
          Print
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast(`PDF download for ${invoiceId} — demo only`)
          }
        >
          <Download className="h-4 w-4" />
          Download PDF
        </Button>
        <Button
          onClick={() =>
            toast.success(`${invoiceId} sent to customer — demo only`)
          }
        >
          <Send className="h-4 w-4" />
          Send Invoice
        </Button>
      </div>
    </div>
  );
}
