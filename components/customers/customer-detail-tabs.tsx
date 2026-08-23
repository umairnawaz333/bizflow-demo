"use client";

import Link from "next/link";
import {
  Building2,
  CalendarDays,
  Mail,
  MapPin,
  Pencil,
  Phone,
  StickyNote,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/status-badge";
import type { Customer, Invoice, Order } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/format";

export function EditCustomerButton({ company }: { company: string }) {
  return (
    <Button
      variant="outline"
      onClick={() => toast(`Edit ${company} — demo only`)}
    >
      <Pencil className="h-4 w-4" />
      Edit
    </Button>
  );
}

interface TimelineEntry {
  id: string;
  title: string;
  description: string;
  date: string;
}

function buildTimeline(
  customer: Customer,
  orders: Order[],
  invoices: Invoice[]
): TimelineEntry[] {
  const entries: TimelineEntry[] = [];

  for (const order of orders.slice(0, 3)) {
    entries.push({
      id: `${order.id}-created`,
      title: `Order ${order.id} created`,
      description: `${order.items.length} ${
        order.items.length === 1 ? "item" : "items"
      } · ${formatCurrency(order.total)}`,
      date: order.date,
    });
  }

  for (const order of orders
    .filter((o) => o.status === "Completed")
    .slice(0, 2)) {
    entries.push({
      id: `${order.id}-completed`,
      title: `Order ${order.id} completed`,
      description: "Fulfilled and closed",
      date: order.date,
    });
  }

  for (const invoice of invoices.slice(0, 4)) {
    entries.push(
      invoice.status === "Paid"
        ? {
            id: `${invoice.id}-paid`,
            title: `Invoice ${invoice.id} paid`,
            description: `${formatCurrency(invoice.amountPaid)} received`,
            date: invoice.issueDate,
          }
        : {
            id: `${invoice.id}-issued`,
            title: `Invoice ${invoice.id} issued`,
            description: `${formatCurrency(invoice.amount)} due ${formatDate(
              invoice.dueDate
            )}`,
            date: invoice.issueDate,
          }
    );
  }

  if (orders.length > 0) {
    entries.push({
      id: `${customer.id}-updated`,
      title: "Customer profile updated",
      description: "Contact details reviewed and verified",
      date: orders[0].date,
    });
  }

  entries.push({
    id: `${customer.id}-created`,
    title: `${customer.company} added as a customer`,
    description: "Profile created in BizFlow",
    date: customer.joinedAt,
  });

  return entries
    .sort((a, b) =>
      a.date === b.date ? a.title.localeCompare(b.title) : b.date.localeCompare(a.date)
    )
    .slice(0, 8);
}

export function CustomerDetailTabs({
  customer,
  orders,
  invoices,
}: {
  customer: Customer;
  orders: Order[];
  invoices: Invoice[];
}) {
  const timeline = buildTimeline(customer, orders, invoices);

  return (
    <Tabs defaultValue="overview" className="space-y-4">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="orders">Orders</TabsTrigger>
        <TabsTrigger value="invoices">Invoices</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span>{customer.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span>
                  {customer.city}, {customer.country}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <CalendarDays className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span>Customer since {formatDate(customer.joinedAt)}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <StickyNote className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="text-muted-foreground">{customer.notes}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Company</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <div className="flex items-center gap-2.5">
                <Building2 className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="font-medium">{customer.company}</span>
              </div>
              <div className="grid gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Customer ID</span>
                  <span className="font-medium tabular-nums">{customer.id}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Contact person</span>
                  <span className="font-medium">{customer.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <StatusBadge status={customer.status} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Region</span>
                  <span className="font-medium">{customer.country}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="orders">
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Order</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Items</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="pr-4">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No orders yet for this customer.
                  </TableCell>
                </TableRow>
              ) : (
                orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="pl-4">
                      <Link
                        href={`/orders/${order.id}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {order.id}
                      </Link>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(order.date)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {order.items.length}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(order.total)}
                    </TableCell>
                    <TableCell className="pr-4">
                      <StatusBadge status={order.status} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </TabsContent>

      <TabsContent value="invoices">
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Invoice</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="pr-4">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No invoices yet for this customer.
                  </TableCell>
                </TableRow>
              ) : (
                invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="pl-4">
                      <Link
                        href={`/invoices/${invoice.id}`}
                        className="font-medium text-primary hover:underline"
                      >
                        {invoice.id}
                      </Link>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(invoice.issueDate)}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(invoice.dueDate)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(invoice.amount)}
                    </TableCell>
                    <TableCell className="pr-4">
                      <StatusBadge status={invoice.status} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </TabsContent>

      <TabsContent value="activity">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="relative space-y-6 before:absolute before:inset-y-1 before:left-[5px] before:w-px before:bg-border">
              {timeline.map((entry) => (
                <li key={entry.id} className="relative pl-7">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1 h-[11px] w-[11px] rounded-full border-2 border-primary bg-background"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium leading-none">
                      {entry.title}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {entry.description}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(entry.date)}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
