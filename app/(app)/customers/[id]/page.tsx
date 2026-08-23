import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  FileText,
  Plus,
  ShoppingCart,
  Wallet,
  WalletMinimal,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import {
  CustomerDetailTabs,
  EditCustomerButton,
} from "@/components/customers/customer-detail-tabs";
import {
  customers,
  customerTotals,
  getCustomer,
  invoicesForCustomer,
  ordersForCustomer,
} from "@/lib/data";
import { formatCurrency, formatNumber, initials } from "@/lib/format";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return customers.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const customer = getCustomer(id);
  return { title: customer ? customer.company : "Customer" };
}

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const customer = getCustomer(id);
  if (!customer) notFound();

  const orders = ordersForCustomer(customer.id);
  const invoices = invoicesForCustomer(customer.id);
  const totals = customerTotals(customer.id);

  const stats = [
    {
      label: "Total Orders",
      value: formatNumber(totals.orderCount),
      icon: ShoppingCart,
    },
    {
      label: "Total Spent",
      value: formatCurrency(totals.totalSpent),
      icon: Wallet,
    },
    {
      label: "Outstanding Balance",
      value: formatCurrency(totals.outstanding),
      icon: WalletMinimal,
    },
    {
      label: "Invoices",
      value: formatNumber(totals.invoiceCount),
      icon: FileText,
    },
  ];

  return (
    <>
      <div className="space-y-4">
        <Link
          href="/customers"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to customers
        </Link>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14">
              <AvatarFallback className="text-lg">
                {initials(customer.company)}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-semibold tracking-tight">
                  {customer.company}
                </h1>
                <StatusBadge status={customer.status} />
              </div>
              <p className="text-sm text-muted-foreground">
                {customer.name} · {customer.city}, {customer.country}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <EditCustomerButton company={customer.company} />
            <Link href="/orders" className={cn(buttonVariants())}>
              <Plus className="h-4 w-4" />
              New Order
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <CardContent className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="text-2xl font-semibold tabular-nums">{value}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <Icon className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <CustomerDetailTabs
        customer={customer}
        orders={orders}
        invoices={invoices}
      />
    </>
  );
}
