"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Label as ChartLabel,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
} from "recharts";
import {
  DollarSign,
  Download,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  UserPlus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import {
  dailyRevenue,
  monthlyStats,
  salesByCategory,
  topProducts,
} from "@/lib/data";
import { formatCurrency, formatDateShort, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const PERIODS = [
  "Today",
  "This Week",
  "This Month",
  "This Quarter",
  "This Year",
] as const;
type Period = (typeof PERIODS)[number];

const PERIOD_DAYS: Record<Period, number> = {
  Today: 1,
  "This Week": 7,
  "This Month": 30,
  "This Quarter": 90,
  "This Year": 365,
};

// Deterministic intra-day distribution used for the "Today" chart slice.
const HOURS = [
  "9:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];
const HOUR_SHARES = [
  0.02, 0.03, 0.05, 0.08, 0.1, 0.11, 0.1, 0.09, 0.1, 0.12, 0.11, 0.09,
];

const sliceFor = (days: number) => dailyRevenue.slice(dailyRevenue.length - days);

const prevSliceFor = (days: number) => {
  const end = dailyRevenue.length - days;
  return end - days >= 0 ? dailyRevenue.slice(end - days, end) : null;
};

const sum = (values: number[]) => values.reduce((s, v) => s + v, 0);

const pctChange = (current: number, previous: number | null): number | undefined =>
  previous && previous > 0 ? ((current - previous) / previous) * 100 : undefined;

const customerSeries = monthlyStats.map((m) => m.customers);
const lastCustomers = customerSeries[customerSeries.length - 1];
const NEW_CUSTOMERS: Record<Period, number> = {
  Today: Math.max(
    1,
    Math.round((lastCustomers - customerSeries[customerSeries.length - 2]) / 30)
  ),
  "This Week": Math.round(
    (lastCustomers - customerSeries[customerSeries.length - 2]) / 4
  ),
  "This Month": lastCustomers - customerSeries[customerSeries.length - 2],
  "This Quarter": lastCustomers - customerSeries[customerSeries.length - 4],
  "This Year": lastCustomers - customerSeries[0],
};

const revenueConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
} satisfies ChartConfig;

const ordersConfig = {
  orders: { label: "Orders", color: "var(--chart-1)" },
} satisfies ChartConfig;

const customersConfig = {
  customers: { label: "Customers", color: "var(--chart-1)" },
} satisfies ChartConfig;

const DONUT_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--muted-foreground)",
];

const topCategories = salesByCategory.slice(0, 5);
const otherRevenue = sum(salesByCategory.slice(5).map((c) => c.revenue));
const donutData = [
  ...topCategories,
  ...(otherRevenue > 0 ? [{ category: "Other", revenue: otherRevenue }] : []),
];
const donutTotal = sum(donutData.map((d) => d.revenue));

const categoryConfig = Object.fromEntries(
  donutData.map((d, i) => [d.category, { label: d.category, color: DONUT_COLORS[i] }])
) satisfies ChartConfig;

const maxProductRevenue = Math.max(...topProducts.map((p) => p.revenue));

function KpiCard({
  label,
  value,
  change,
  hint,
  icon: Icon,
}: {
  label: string;
  value: string;
  change?: number;
  hint?: string;
  icon: LucideIcon;
}) {
  return (
    <Card size="sm">
      <CardContent className="space-y-1">
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">{label}</p>
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
        <p className="text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
        {change !== undefined ? (
          <p
            className={cn(
              "flex items-center gap-1 text-xs",
              change >= 0
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-600 dark:text-red-400"
            )}
          >
            {change >= 0 ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {change >= 0 ? "+" : ""}
            {change.toFixed(1)}% vs previous period
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">{hint}</p>
        )}
      </CardContent>
    </Card>
  );
}

export function ReportCharts() {
  const [period, setPeriod] = useState<Period>("This Month");

  const kpis = useMemo(() => {
    const days = PERIOD_DAYS[period];
    const current = sliceFor(days);
    const previous = prevSliceFor(days);
    const revenue = sum(current.map((d) => d.revenue));
    const orders = sum(current.map((d) => d.orders));
    const prevRevenue = previous ? sum(previous.map((d) => d.revenue)) : null;
    const prevOrders = previous ? sum(previous.map((d) => d.orders)) : null;
    const avgOrder = orders > 0 ? revenue / orders : 0;
    const prevAvgOrder =
      prevRevenue !== null && prevOrders ? prevRevenue / prevOrders : null;
    return {
      revenue,
      orders,
      avgOrder,
      revenueChange: pctChange(revenue, prevRevenue),
      ordersChange: pctChange(orders, prevOrders),
      avgOrderChange: pctChange(avgOrder, prevAvgOrder),
      newCustomers: NEW_CUSTOMERS[period],
    };
  }, [period]);

  const revenueData = useMemo(() => {
    if (period === "Today") {
      const today = dailyRevenue[dailyRevenue.length - 1];
      return HOURS.map((label, i) => ({
        label,
        revenue: Math.round(today.revenue * HOUR_SHARES[i]),
      }));
    }
    return sliceFor(PERIOD_DAYS[period]).map((d) => ({
      label: formatDateShort(d.date),
      revenue: d.revenue,
    }));
  }, [period]);

  const ordersData = useMemo(() => {
    if (period === "Today") {
      const today = dailyRevenue[dailyRevenue.length - 1];
      return HOURS.map((label, i) => ({
        label,
        orders: Math.round(today.orders * HOUR_SHARES[i]),
      }));
    }
    if (period === "This Year") {
      return monthlyStats.map((m) => ({
        label: m.month.slice(0, 3),
        orders: m.orders,
      }));
    }
    const days = PERIOD_DAYS[period];
    const slice = sliceFor(days);
    if (days > 31) {
      const buckets: { label: string; orders: number }[] = [];
      for (let i = 0; i < slice.length; i += 7) {
        const chunk = slice.slice(i, i + 7);
        buckets.push({
          label: formatDateShort(chunk[0].date),
          orders: sum(chunk.map((d) => d.orders)),
        });
      }
      return buckets;
    }
    return slice.map((d) => ({ label: formatDateShort(d.date), orders: d.orders }));
  }, [period]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        description="Track revenue, orders and customer growth across your business."
        actions={
          <>
            <Select
              value={period}
              onValueChange={(value) => {
                if (value) setPeriod(value);
              }}
            >
              <SelectTrigger className="w-36" aria-label="Report period">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PERIODS.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              onClick={() =>
                toast.success("Report download started — demo only")
              }
            >
              <Download data-icon="inline-start" />
              Download Report
            </Button>
          </>
        }
      />

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Revenue"
          value={formatCurrency(Math.round(kpis.revenue))}
          change={kpis.revenueChange}
          hint="in this period"
          icon={DollarSign}
        />
        <KpiCard
          label="Orders"
          value={formatNumber(kpis.orders)}
          change={kpis.ordersChange}
          hint="in this period"
          icon={ShoppingCart}
        />
        <KpiCard
          label="Avg Order Value"
          value={formatCurrency(Math.round(kpis.avgOrder))}
          change={kpis.avgOrderChange}
          hint="in this period"
          icon={Wallet}
        />
        <KpiCard
          label="New Customers"
          value={formatNumber(kpis.newCustomers)}
          hint="in this period"
          icon={UserPlus}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue</CardTitle>
            <CardDescription>Revenue over {period.toLowerCase()}</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={revenueConfig} className="aspect-auto h-64 w-full">
              <AreaChart data={revenueData} margin={{ left: 4, right: 4 }}>
                <defs>
                  <linearGradient id="fillReportRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={32}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="line" />}
                />
                <Area
                  dataKey="revenue"
                  type="monotone"
                  fill="url(#fillReportRevenue)"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Orders</CardTitle>
            <CardDescription>
              Order volume over {period.toLowerCase()}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={ordersConfig} className="aspect-auto h-64 w-full">
              <BarChart data={ordersData} margin={{ left: 4, right: 4 }}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={32}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideIndicator />}
                />
                <Bar dataKey="orders" fill="var(--chart-1)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
            <CardDescription>Revenue share across product categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={categoryConfig}
              className="mx-auto aspect-square h-72 w-full max-w-md"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent nameKey="category" hideLabel />}
                />
                <Pie
                  data={donutData}
                  dataKey="revenue"
                  nameKey="category"
                  innerRadius={62}
                  stroke="var(--background)"
                  strokeWidth={2}
                >
                  {donutData.map((d, i) => (
                    <Cell key={d.category} fill={DONUT_COLORS[i]} />
                  ))}
                  <ChartLabel
                    content={({ viewBox }) => {
                      if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                        return (
                          <text
                            x={viewBox.cx}
                            y={viewBox.cy}
                            textAnchor="middle"
                            dominantBaseline="middle"
                          >
                            <tspan
                              x={viewBox.cx}
                              y={viewBox.cy}
                              className="fill-foreground text-lg font-semibold"
                            >
                              {formatCurrency(donutTotal)}
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy ?? 0) + 20}
                              className="fill-muted-foreground text-xs"
                            >
                              Total sales
                            </tspan>
                          </text>
                        );
                      }
                      return null;
                    }}
                  />
                </Pie>
                <ChartLegend
                  content={
                    <ChartLegendContent
                      nameKey="category"
                      className="flex-wrap gap-x-4 gap-y-1"
                    />
                  }
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Growth</CardTitle>
            <CardDescription>Total customers over the last 12 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={customersConfig}
              className="aspect-auto h-64 w-full"
            >
              <LineChart data={monthlyStats} margin={{ left: 4, right: 4 }}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={24}
                  tickFormatter={(value: string) => value.slice(0, 3)}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="line" />}
                />
                <Line
                  dataKey="customers"
                  type="monotone"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Products</CardTitle>
          <CardDescription>Best sellers by revenue, all time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10">#</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead className="text-right">Units</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead className="w-44">Share</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topProducts.map((product, index) => (
                  <TableRow key={product.productId}>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {index + 1}
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/products/${product.productId}`}
                        className="font-medium hover:underline"
                      >
                        {product.name}
                      </Link>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatNumber(product.units)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(product.revenue)}
                    </TableCell>
                    <TableCell>
                      <div className="h-2 w-full min-w-24 rounded-full bg-primary/20">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{
                            width: `${Math.max(
                              4,
                              Math.round((product.revenue / maxProductRevenue) * 100)
                            )}%`,
                          }}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
