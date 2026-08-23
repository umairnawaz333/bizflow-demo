"use client";

import { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { dailyRevenue } from "@/lib/data";
import { formatCurrency, formatDateShort, formatNumber } from "@/lib/format";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartContainer, ChartTooltip, type ChartConfig } from "@/components/ui/chart";

type RangeKey = "7d" | "30d" | "3m" | "12m";
type MetricKey = "revenue" | "orders";

interface ChartPoint {
  label: string;
  revenue: number;
  orders: number;
}

const RANGES: { value: RangeKey; label: string; description: string }[] = [
  { value: "7d", label: "7 Days", description: "Daily totals for the last 7 days" },
  { value: "30d", label: "30 Days", description: "Daily totals for the last 30 days" },
  { value: "3m", label: "3 Months", description: "Weekly totals for the last 3 months" },
  { value: "12m", label: "12 Months", description: "Monthly totals for the last 12 months" },
];

const METRICS: { value: MetricKey; label: string }[] = [
  { value: "revenue", label: "Revenue" },
  { value: "orders", label: "Orders" },
];

const chartConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  orders: { label: "Orders", color: "var(--chart-2)" },
} satisfies ChartConfig;

const MONTH_LABEL = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "2-digit",
  timeZone: "UTC",
});

function buildSeries(range: RangeKey): ChartPoint[] {
  if (range === "7d" || range === "30d") {
    const days = range === "7d" ? 7 : 30;
    return dailyRevenue.slice(-days).map((d) => ({
      label: formatDateShort(d.date),
      revenue: d.revenue,
      orders: d.orders,
    }));
  }

  if (range === "3m") {
    // Aggregate the last ~13 weeks into weekly buckets.
    const days = dailyRevenue.slice(-91);
    const weeks: ChartPoint[] = [];
    for (let i = 0; i < days.length; i += 7) {
      const chunk = days.slice(i, i + 7);
      const first = chunk[0];
      if (!first) continue;
      weeks.push({
        label: formatDateShort(first.date),
        revenue: chunk.reduce((sum, d) => sum + d.revenue, 0),
        orders: chunk.reduce((sum, d) => sum + d.orders, 0),
      });
    }
    return weeks;
  }

  // 12 months: aggregate into monthly buckets, keep the last 12 full-ish months.
  const byMonth = new Map<string, { revenue: number; orders: number }>();
  for (const d of dailyRevenue) {
    const key = d.date.slice(0, 7); // YYYY-MM
    const bucket = byMonth.get(key) ?? { revenue: 0, orders: 0 };
    bucket.revenue += d.revenue;
    bucket.orders += d.orders;
    byMonth.set(key, bucket);
  }
  return [...byMonth.entries()].slice(-12).map(([key, bucket]) => ({
    label: MONTH_LABEL.format(new Date(`${key}-01T00:00:00Z`)),
    revenue: bucket.revenue,
    orders: bucket.orders,
  }));
}

function MetricTooltip({
  active,
  payload,
  metric,
}: {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: ChartPoint }>;
  metric?: MetricKey;
}) {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;
  return (
    <div className="grid min-w-36 gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl">
      <div className="font-medium">{point.label}</div>
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
            style={{
              backgroundColor:
                metric === "revenue" ? "var(--chart-1)" : "transparent",
            }}
            aria-hidden
          />
          Revenue
        </span>
        <span className="font-mono font-medium tabular-nums text-foreground">
          {formatCurrency(point.revenue)}
        </span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
            style={{
              backgroundColor:
                metric === "orders" ? "var(--chart-2)" : "transparent",
            }}
            aria-hidden
          />
          Orders
        </span>
        <span className="font-mono font-medium tabular-nums text-foreground">
          {formatNumber(point.orders)}
        </span>
      </div>
    </div>
  );
}

export function RevenueChart() {
  const [range, setRange] = useState<RangeKey>("30d");
  const [metric, setMetric] = useState<MetricKey>("revenue");

  const series = useMemo(() => buildSeries(range), [range]);
  const rangeMeta =
    RANGES.find((r) => r.value === range) ?? {
      value: range,
      label: "",
      description: "Performance for the selected period",
    };
  const color = metric === "revenue" ? "var(--chart-1)" : "var(--chart-2)";

  const yTickFormatter = (value: number) =>
    metric === "revenue"
      ? value >= 1000
        ? `$${Math.round(value / 100) / 10}k`
        : `$${value}`
      : formatNumber(value);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Overview</CardTitle>
        <CardDescription>{rangeMeta.description}</CardDescription>
        <CardAction className="flex flex-wrap items-center justify-end gap-2">
          <Tabs
            value={metric}
            onValueChange={(value) => setMetric(value as MetricKey)}
          >
            <TabsList>
              {METRICS.map((m) => (
                <TabsTrigger key={m.value} value={m.value} className="px-2.5">
                  {m.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <Tabs
            value={range}
            onValueChange={(value) => setRange(value as RangeKey)}
          >
            <TabsList>
              {RANGES.map((r) => (
                <TabsTrigger key={r.value} value={r.value} className="px-2.5">
                  {r.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-72 w-full">
          <AreaChart
            data={series}
            margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
          >
            <defs>
              <linearGradient id="fill-metric" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.35} />
                <stop offset="95%" stopColor={color} stopOpacity={0.04} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={28}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={52}
              tickFormatter={yTickFormatter}
            />
            <ChartTooltip
              cursor={false}
              content={<MetricTooltip metric={metric} />}
            />
            <Area
              type="monotone"
              dataKey={metric}
              stroke={color}
              strokeWidth={2}
              fill="url(#fill-metric)"
              dot={false}
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
