import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  ChevronRight,
  Clock,
  DollarSign,
  FileText,
  Package,
  ReceiptText,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { StatusBadge } from "@/components/status-badge";
import { DashboardActions } from "@/components/dashboard/dashboard-actions";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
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
import { activity, attentionItems, dashboardStats, orders } from "@/lib/data";
import {
  formatCurrency,
  formatDateShort,
  formatNumber,
  initials,
  timeAgo,
} from "@/lib/format";
import { cn } from "@/lib/utils";

interface StatCard {
  label: string;
  value: string;
  change: number;
  icon: LucideIcon;
}

const stats: StatCard[] = [
  {
    label: "Total Revenue",
    value: formatCurrency(dashboardStats.totalRevenue),
    change: dashboardStats.totalRevenueChange,
    icon: DollarSign,
  },
  {
    label: "Orders",
    value: formatNumber(dashboardStats.orders),
    change: dashboardStats.ordersChange,
    icon: ShoppingCart,
  },
  {
    label: "Customers",
    value: formatNumber(dashboardStats.customers),
    change: dashboardStats.customersChange,
    icon: Users,
  },
  {
    label: "Pending Invoices",
    value: formatCurrency(dashboardStats.pendingInvoices),
    change: dashboardStats.pendingInvoicesChange,
    icon: FileText,
  },
];

interface AttentionRow {
  label: string;
  description: string;
  count: number;
  href: string;
  icon: LucideIcon;
}

const attentionRows: AttentionRow[] = [
  {
    label: "Overdue invoices",
    description: "Payments past their due date",
    count: attentionItems.overdueInvoices,
    href: "/invoices",
    icon: ReceiptText,
  },
  {
    label: "Low-stock products",
    description: "Items below minimum stock level",
    count: attentionItems.lowStockProducts,
    href: "/products",
    icon: Package,
  },
  {
    label: "Approval requests",
    description: "Waiting on your sign-off",
    count: attentionItems.approvalRequests,
    href: "/tasks",
    icon: BadgeCheck,
  },
  {
    label: "Pending tasks",
    description: "Not yet started by the team",
    count: attentionItems.pendingTasks,
    href: "/tasks",
    icon: Clock,
  },
];

export default function DashboardPage() {
  const recentOrders = orders.slice(0, 6);
  const recentActivity = activity.slice(0, 6);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Welcome back, Ahmed — here's what's happening today."
        actions={<DashboardActions />}
      />

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const up = stat.change >= 0;
          return (
            <Card key={stat.label}>
              <CardContent className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-semibold tracking-tight tabular-nums">
                    {stat.value}
                  </p>
                  <p className="flex flex-wrap items-center gap-1 text-xs">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 font-medium",
                        up
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-red-600 dark:text-red-400"
                      )}
                    >
                      {up ? (
                        <TrendingUp className="h-3.5 w-3.5" aria-hidden />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5" aria-hidden />
                      )}
                      {up ? "+" : ""}
                      {stat.change}%
                    </span>
                    <span className="text-muted-foreground">vs last month</span>
                  </p>
                </div>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <stat.icon className="h-4 w-4" aria-hidden />
                </span>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Revenue chart + attention card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Tasks Requiring Attention</CardTitle>
            <CardDescription>Items that need a closer look</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {attentionRows.map((row) => (
              <Link
                key={row.label}
                href={row.href}
                className="flex items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <row.icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{row.label}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {row.description}
                  </span>
                </span>
                <Badge variant="secondary" className="tabular-nums">
                  {row.count}
                </Badge>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-muted-foreground"
                  aria-hidden
                />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent orders + recent activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>The latest orders across the store</CardDescription>
            <CardAction>
              <Link
                href="/orders"
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                View all
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <Link
                          href={`/orders/${order.id}`}
                          className="font-medium text-primary underline-offset-4 hover:underline"
                        >
                          {order.id}
                        </Link>
                      </TableCell>
                      <TableCell className="max-w-40 truncate">
                        {order.customerName}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-muted-foreground">
                        {formatDateShort(order.date)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatCurrency(order.total)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={order.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>What your team has been up to</CardDescription>
            <CardAction>
              <Link
                href="/activity"
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                View all
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {recentActivity.map((entry) => (
                <li key={entry.id} className="flex items-start gap-3">
                  <Avatar className="size-8">
                    <AvatarFallback className="text-xs">
                      {initials(entry.user)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="text-sm leading-snug">
                      <span className="font-medium">{entry.user}</span>{" "}
                      {entry.action}{" "}
                      <span className="font-medium">{entry.target}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {timeAgo(entry.time)} · {entry.module}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
