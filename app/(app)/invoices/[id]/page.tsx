import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Zap } from "lucide-react";
import { getCustomer, getInvoice, invoices } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";
import { DemoBadge } from "@/components/demo-badge";
import { InvoiceDetailActions } from "@/components/invoices/invoice-detail-actions";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function generateStaticParams() {
  return invoices.map((invoice) => ({ id: invoice.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return { title: `${id} — BizFlow` };
}

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const invoice = getInvoice(id);
  if (!invoice) notFound();

  const customer = getCustomer(invoice.customerId);
  const subtotal = invoice.items.reduce(
    (s, item) => s + item.quantity * item.price,
    0
  );
  const balanceDue = invoice.amount - invoice.amountPaid;

  return (
    <>
      <InvoiceDetailActions invoiceId={invoice.id} />

      <div className="mx-auto w-full max-w-3xl">
        <div className="rounded-xl bg-card p-6 text-card-foreground shadow-sm ring-1 ring-foreground/10 sm:p-10 print:rounded-none print:p-0 print:shadow-none print:ring-0">
          {/* Header: business identity + invoice meta */}
          <div className="flex flex-col justify-between gap-6 sm:flex-row">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Zap className="h-5 w-5" aria-hidden />
                </div>
                <span className="text-lg font-semibold tracking-tight">
                  BizFlow
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground">BizFlow Demo LLC</p>
                <p>42 Business Bay</p>
                <p>Dubai, UAE</p>
                <p>billing@bizflow.demo</p>
                <p>+971 4 000 0000</p>
              </div>
            </div>
            <div className="space-y-2 sm:text-right">
              <p className="text-2xl font-semibold uppercase tracking-widest text-muted-foreground">
                Invoice
              </p>
              <p className="font-mono text-sm font-medium">{invoice.id}</p>
              <div className="sm:flex sm:justify-end">
                <StatusBadge status={invoice.status} />
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          {/* Billed to + dates */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-1 text-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Billed To
              </p>
              <p className="font-medium">{invoice.customerName}</p>
              {customer ? (
                <>
                  <p className="text-muted-foreground">{customer.name}</p>
                  <p className="text-muted-foreground">{customer.email}</p>
                  <p className="text-muted-foreground">
                    {customer.city}, {customer.country}
                  </p>
                </>
              ) : null}
            </div>
            <div className="space-y-2 text-sm sm:text-right">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Issue Date
                </p>
                <p>{formatDate(invoice.issueDate)}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Due Date
                </p>
                <p
                  className={cn(
                    invoice.status === "Overdue" &&
                      "font-medium text-red-600 dark:text-red-400"
                  )}
                >
                  {formatDate(invoice.dueDate)}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Related Order
                </p>
                <Link
                  href={`/orders/${invoice.orderId}`}
                  className="font-mono text-primary hover:underline"
                >
                  {invoice.orderId}
                </Link>
              </div>
            </div>
          </div>

          {/* Line items */}
          <div className="mt-8 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead className="w-16 text-right">Qty</TableHead>
                  <TableHead className="w-28 text-right">Unit Price</TableHead>
                  <TableHead className="w-28 text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.items.map((item) => (
                  <TableRow key={item.productId}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {item.quantity}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(item.price)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(item.quantity * item.price)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Totals */}
          <div className="mt-6 flex justify-end">
            <div className="w-full max-w-xs space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="tabular-nums">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Discount</span>
                <span className="tabular-nums">
                  {invoice.discount > 0
                    ? `−${formatCurrency(invoice.discount)}`
                    : formatCurrency(0)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Tax</span>
                <span className="tabular-nums">
                  {formatCurrency(invoice.tax)}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between font-medium">
                <span>Total</span>
                <span className="tabular-nums">
                  {formatCurrency(invoice.amount)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Amount Paid</span>
                <span className="tabular-nums">
                  {formatCurrency(invoice.amountPaid)}
                </span>
              </div>
              <Separator />
              <div
                className={cn(
                  "flex items-center justify-between text-base font-semibold",
                  balanceDue > 0 && "text-red-600 dark:text-red-400"
                )}
              >
                <span>Balance Due</span>
                <span className="tabular-nums">
                  {formatCurrency(balanceDue)}
                </span>
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          {/* Footer */}
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">
              Payment is due within 14 days. Thank you for your business.
            </p>
            <DemoBadge />
          </div>
        </div>
      </div>
    </>
  );
}
