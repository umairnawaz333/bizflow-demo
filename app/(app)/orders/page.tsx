import type { Metadata } from "next";
import { CheckCircle2, Clock, DollarSign, ShoppingCart } from "lucide-react";
import { orders } from "@/lib/data";
import { formatCurrency, formatNumber } from "@/lib/format";
import { PageHeader } from "@/components/layout/page-header";
import {
  OrdersPageActions,
  OrdersTable,
} from "@/components/orders/orders-table";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Orders — BizFlow",
};

export default function OrdersPage() {
  const totalOrders = orders.length;
  const processing = orders.filter((o) =>
    ["New", "Processing", "Ready"].includes(o.status)
  ).length;
  const completed = orders.filter((o) => o.status === "Completed").length;
  const revenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((s, o) => s + o.total, 0);

  const stats = [
    {
      label: "Total Orders",
      value: formatNumber(totalOrders),
      icon: ShoppingCart,
    },
    { label: "Processing", value: formatNumber(processing), icon: Clock },
    { label: "Completed", value: formatNumber(completed), icon: CheckCircle2 },
    { label: "Revenue", value: formatCurrency(revenue), icon: DollarSign },
  ];

  return (
    <>
      <PageHeader
        title="Orders"
        description="Track, fulfil and manage all customer orders."
        actions={<OrdersPageActions />}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-semibold tabular-nums">
                  {s.value}
                </p>
              </div>
              <s.icon
                className="h-5 w-5 text-muted-foreground"
                aria-hidden="true"
              />
            </CardContent>
          </Card>
        ))}
      </div>

      <OrdersTable />
    </>
  );
}
