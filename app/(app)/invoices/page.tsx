import type { Metadata } from "next";
import {
  AlertTriangle,
  CircleDollarSign,
  Clock,
  FileText,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import {
  InvoiceActions,
  InvoicesTable,
} from "@/components/invoices/invoices-table";
import { invoices } from "@/lib/data";
import { formatCurrency, formatNumber } from "@/lib/format";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Invoices — BizFlow",
};

export default function InvoicesPage() {
  const totalInvoiced = invoices.reduce((s, i) => s + i.amount, 0);
  const collected = invoices.reduce((s, i) => s + i.amountPaid, 0);
  const outstanding = invoices
    .filter((i) => i.status !== "Paid")
    .reduce((s, i) => s + (i.amount - i.amountPaid), 0);
  const overdueCount = invoices.filter((i) => i.status === "Overdue").length;

  const stats = [
    {
      label: "Total Invoiced",
      value: formatCurrency(Math.round(totalInvoiced)),
      icon: FileText,
      iconClass: "text-muted-foreground",
      iconBg: "bg-muted",
    },
    {
      label: "Collected",
      value: formatCurrency(Math.round(collected)),
      icon: CircleDollarSign,
      iconClass: "text-muted-foreground",
      iconBg: "bg-muted",
    },
    {
      label: "Outstanding",
      value: formatCurrency(Math.round(outstanding)),
      icon: Clock,
      iconClass: "text-muted-foreground",
      iconBg: "bg-muted",
    },
    {
      label: "Overdue Invoices",
      value: formatNumber(overdueCount),
      icon: AlertTriangle,
      iconClass: "text-red-600 dark:text-red-400",
      iconBg: "bg-red-500/10",
    },
  ];

  return (
    <>
      <PageHeader
        title="Invoices"
        description="Create, track and collect invoices across all customers."
        actions={<InvoiceActions />}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl tabular-nums">
                {stat.value}
              </CardTitle>
              <CardAction>
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${stat.iconBg}`}
                >
                  <stat.icon
                    className={`h-4 w-4 ${stat.iconClass}`}
                    aria-hidden
                  />
                </div>
              </CardAction>
            </CardHeader>
          </Card>
        ))}
      </div>

      <InvoicesTable />
    </>
  );
}
