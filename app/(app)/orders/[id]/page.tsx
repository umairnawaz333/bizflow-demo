import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  CreditCard,
  Landmark,
  Mail,
  MapPin,
  Phone,
  XCircle,
} from "lucide-react";
import { getCustomer, getOrder, orders } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/format";
import { PageHeader } from "@/components/layout/page-header";
import { OrderActions } from "@/components/orders/order-actions";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  return orders.map((o) => ({ id: o.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return { title: `Order ${id} — BizFlow` };
}

const hashId = (id: string): number =>
  [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 100000, 7);

interface TimelineStep {
  label: string;
  state: "done" | "future" | "cancelled";
}

function buildTimeline(
  status: string,
  paymentStatus: string
): TimelineStep[] {
  if (status === "Cancelled") {
    return [
      { label: "Order Created", state: "done" },
      {
        label: "Payment Received",
        state: paymentStatus === "Paid" ? "done" : "future",
      },
      { label: "Order Cancelled", state: "cancelled" },
    ];
  }
  const rank: Record<string, number> = {
    New: 0,
    Processing: 1,
    Ready: 2,
    Completed: 3,
  };
  const r = rank[status] ?? 0;
  return [
    { label: "Order Created", state: "done" },
    {
      label: "Payment Received",
      state: paymentStatus === "Paid" ? "done" : "future",
    },
    { label: "Processing", state: r >= 1 ? "done" : "future" },
    { label: "Ready", state: r >= 2 ? "done" : "future" },
    { label: "Completed", state: r >= 3 ? "done" : "future" },
  ];
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = getOrder(id);
  if (!order) notFound();

  const customer = getCustomer(order.customerId);
  const timeline = buildTimeline(order.status, order.paymentStatus);
  const method = hashId(order.id) % 2 === 0 ? "Bank transfer" : "Card";
  const MethodIcon = method === "Bank transfer" ? Landmark : CreditCard;
  const amountPaid = order.paymentStatus === "Paid" ? order.total : 0;
  const balanceDue =
    order.status === "Cancelled" || order.paymentStatus === "Refunded"
      ? 0
      : order.total - amountPaid;

  return (
    <>
      <PageHeader
        title={
          <span className="flex flex-wrap items-center gap-3">
            <span className="font-mono">Order {order.id}</span>
            <span className="flex items-center gap-2">
              <StatusBadge status={order.status} />
              <StatusBadge status={order.paymentStatus} />
            </span>
          </span>
        }
        description={`Placed on ${formatDate(order.date)} · ${order.customerName}`}
        actions={
          <>
            <Button variant="outline" render={<Link href="/orders" />}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <OrderActions orderId={order.id} />
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="py-0">
            <CardContent className="p-0">
              <div className="border-b p-4">
                <h2 className="text-base font-semibold">Items</h2>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead className="text-right">Qty</TableHead>
                      <TableHead className="text-right">Unit Price</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {order.items.map((item) => (
                      <TableRow key={item.productId}>
                        <TableCell>
                          <Link
                            href={`/products/${item.productId}`}
                            className="font-medium hover:underline"
                          >
                            {item.name}
                          </Link>
                          <div className="font-mono text-xs text-muted-foreground">
                            {item.productId}
                          </div>
                        </TableCell>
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
              <div className="border-t p-4">
                <dl className="ml-auto w-full max-w-xs space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Subtotal</dt>
                    <dd className="tabular-nums">
                      {formatCurrency(order.subtotal)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Discount</dt>
                    <dd className="tabular-nums">
                      −{formatCurrency(order.discount)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Tax</dt>
                    <dd className="tabular-nums">
                      {formatCurrency(order.tax)}
                    </dd>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-base font-semibold">
                    <dt>Total</dt>
                    <dd className="tabular-nums">
                      {formatCurrency(order.total)}
                    </dd>
                  </div>
                </dl>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Customer</CardTitle>
            </CardHeader>
            <CardContent>
              {customer ? (
                <div className="space-y-3 text-sm">
                  <div>
                    <Link
                      href={`/customers/${customer.id}`}
                      className="font-medium hover:underline"
                    >
                      {customer.company}
                    </Link>
                    <p className="text-muted-foreground">{customer.name}</p>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{customer.email}</span>
                    </p>
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {customer.phone}
                    </p>
                    <p className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {customer.city}, {customer.country}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Customer record not found.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Order Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <ol>
                {timeline.map((step, i) => {
                  const isLast = i === timeline.length - 1;
                  return (
                    <li key={step.label} className="relative flex gap-3 pb-6 last:pb-0">
                      {!isLast && (
                        <span
                          className={`absolute left-[9px] top-6 h-[calc(100%-0.75rem)] w-px ${
                            step.state === "done" ? "bg-primary" : "bg-border"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      {step.state === "done" ? (
                        <CheckCircle2
                          className="relative z-10 h-5 w-5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                      ) : step.state === "cancelled" ? (
                        <XCircle
                          className="relative z-10 h-5 w-5 shrink-0 text-red-600 dark:text-red-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle
                          className="relative z-10 h-5 w-5 shrink-0 text-muted-foreground/40"
                          aria-hidden="true"
                        />
                      )}
                      <div className="space-y-0.5">
                        <p
                          className={`text-sm font-medium leading-5 ${
                            step.state === "future"
                              ? "text-muted-foreground"
                              : step.state === "cancelled"
                                ? "text-red-600 dark:text-red-400"
                                : ""
                          }`}
                        >
                          {step.label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {step.state === "done"
                            ? "Completed"
                            : step.state === "cancelled"
                              ? formatDate(order.date)
                              : "Pending"}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Payment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted">
                    <MethodIcon
                      className="h-4 w-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{method}</p>
                    <p className="text-xs text-muted-foreground">
                      Payment method
                    </p>
                  </div>
                </div>
                <StatusBadge status={order.paymentStatus} />
              </div>
              <Separator />
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Order total</dt>
                  <dd className="tabular-nums">
                    {formatCurrency(order.total)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Amount paid</dt>
                  <dd className="tabular-nums">{formatCurrency(amountPaid)}</dd>
                </div>
                <div className="flex justify-between font-medium">
                  <dt>Balance due</dt>
                  <dd className="tabular-nums">{formatCurrency(balanceDue)}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
