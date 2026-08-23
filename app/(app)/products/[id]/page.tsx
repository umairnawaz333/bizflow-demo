import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  DollarSign,
  Layers,
  Package,
  Percent,
  ShoppingCart,
  TrendingDown,
} from "lucide-react";
import {
  getProduct,
  ordersForProduct,
  products,
  stockStatus,
} from "@/lib/data";
import { formatCurrency, formatDate, formatNumber } from "@/lib/format";
import { PageHeader } from "@/components/layout/page-header";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  return { title: `${product?.name ?? "Product"} — BizFlow` };
}

interface HistoryRow {
  date: string;
  type: "Sale" | "Restock";
  quantity: number;
  reference: string;
}

const hashId = (id: string): number =>
  [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 100000, 7);

function buildHistory(productId: string): HistoryRow[] {
  const h = hashId(productId);
  const sales: HistoryRow[] = ordersForProduct(productId).map((o) => {
    const item = o.items.find((it) => it.productId === productId);
    return {
      date: o.date,
      type: "Sale" as const,
      quantity: -(item?.quantity ?? 0),
      reference: o.id,
    };
  });
  const product = getProduct(productId);
  const restockQty = Math.max(10, (product?.minStock ?? 10) * 2 + (h % 15));
  const restocks: HistoryRow[] = [0, 1, 2].map((i) => {
    const month = 3 + i * 2 + (h % 2); // spread across recent months (Mar–Aug 2026)
    const day = ((h + i * 11) % 20) + 1; // always before the demo "today" (Aug 24)
    return {
      date: `2026-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      type: "Restock" as const,
      quantity: restockQty + i * 5,
      reference: `PO-${3100 + ((h + i * 7) % 400)}`,
    };
  });
  return [...sales, ...restocks].sort((a, b) => b.date.localeCompare(a.date));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const status = stockStatus(product);
  const margin =
    product.price > 0
      ? ((product.price - product.cost) / product.price) * 100
      : 0;
  const productOrders = ordersForProduct(product.id);
  const history = buildHistory(product.id);
  const unitsSold = history
    .filter((r) => r.type === "Sale")
    .reduce((s, r) => s + Math.abs(r.quantity), 0);

  const stats = [
    { label: "Price", value: formatCurrency(product.price), icon: DollarSign },
    { label: "Cost", value: formatCurrency(product.cost), icon: TrendingDown },
    { label: "Margin", value: `${margin.toFixed(1)}%`, icon: Percent },
    {
      label: "Current Stock",
      value: `${formatNumber(product.stock)} units`,
      icon: Package,
    },
    {
      label: "Minimum Stock",
      value: `${formatNumber(product.minStock)} units`,
      icon: Layers,
    },
    {
      label: "Orders",
      value: formatNumber(productOrders.length),
      icon: ShoppingCart,
    },
  ];

  return (
    <>
      <PageHeader
        title={
          <span className="flex items-center gap-3">
            {product.name}
            <StatusBadge status={status} />
          </span>
        }
        description={`${product.sku} · ${product.category} · ${product.supplier}`}
        actions={
          <Button variant="outline" render={<Link href="/products" />}>
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6">
          <Card>
            <CardContent>
              <div
                className="flex aspect-square w-full items-center justify-center rounded-lg bg-muted"
                role="img"
                aria-label={`${product.name} product image placeholder`}
              >
                <Package className="h-16 w-16 text-muted-foreground/50" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Supplier</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                <Building2 className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">{product.supplier}</p>
                <p className="text-xs text-muted-foreground">
                  Primary supplier · Net 30 terms
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((s) => (
              <Card key={s.label}>
                <CardContent className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                    <p className="text-xl font-semibold tabular-nums">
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

          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="inventory">Inventory History</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Product Description
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {product.description}
                  </p>
                  <Separator />
                  <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                    {[
                      ["Product ID", product.id],
                      ["SKU", product.sku],
                      ["Category", product.category],
                      ["Supplier", product.supplier],
                      ["Units sold (lifetime)", formatNumber(unitsSold)],
                      ["Stock status", status],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-center justify-between gap-4"
                      >
                        <dt className="text-muted-foreground">{label}</dt>
                        <dd className="font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="inventory">
              <Card className="py-0">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead className="text-right">Quantity</TableHead>
                          <TableHead>Reference</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {history.map((row, i) => (
                          <TableRow key={`${row.reference}-${i}`}>
                            <TableCell className="text-muted-foreground">
                              {formatDate(row.date)}
                            </TableCell>
                            <TableCell>
                              <span
                                className={
                                  row.type === "Restock"
                                    ? "font-medium text-emerald-700 dark:text-emerald-400"
                                    : "font-medium"
                                }
                              >
                                {row.type}
                              </span>
                            </TableCell>
                            <TableCell
                              className={`text-right tabular-nums ${
                                row.quantity > 0
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : ""
                              }`}
                            >
                              {row.quantity > 0
                                ? `+${row.quantity}`
                                : row.quantity}
                            </TableCell>
                            <TableCell>
                              {row.type === "Sale" ? (
                                <Link
                                  href={`/orders/${row.reference}`}
                                  className="font-mono text-xs hover:underline"
                                >
                                  {row.reference}
                                </Link>
                              ) : (
                                <span className="font-mono text-xs text-muted-foreground">
                                  {row.reference}
                                </span>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="orders">
              <Card className="py-0">
                <CardContent className="p-0">
                  {productOrders.length === 0 ? (
                    <p className="p-6 text-center text-sm text-muted-foreground">
                      No orders include this product yet.
                    </p>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Order</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">Qty</TableHead>
                            <TableHead className="text-right">Total</TableHead>
                            <TableHead>Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {productOrders.map((o) => {
                            const item = o.items.find(
                              (it) => it.productId === product.id
                            );
                            return (
                              <TableRow key={o.id}>
                                <TableCell>
                                  <Link
                                    href={`/orders/${o.id}`}
                                    className="font-mono text-xs font-medium hover:underline"
                                  >
                                    {o.id}
                                  </Link>
                                </TableCell>
                                <TableCell>{o.customerName}</TableCell>
                                <TableCell className="text-muted-foreground">
                                  {formatDate(o.date)}
                                </TableCell>
                                <TableCell className="text-right tabular-nums">
                                  {item?.quantity ?? 0}
                                </TableCell>
                                <TableCell className="text-right tabular-nums">
                                  {formatCurrency(o.total)}
                                </TableCell>
                                <TableCell>
                                  <StatusBadge status={o.status} />
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-0">
                    {history.slice(0, 8).map((row, i, arr) => (
                      <li
                        key={`${row.reference}-${i}`}
                        className="relative flex gap-4 pb-6 last:pb-0"
                      >
                        {i < arr.length - 1 && (
                          <span
                            className="absolute left-[7px] top-5 h-full w-px bg-border"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`relative mt-1 h-[15px] w-[15px] shrink-0 rounded-full border-2 ${
                            row.type === "Restock"
                              ? "border-emerald-500 bg-emerald-500/20"
                              : "border-primary bg-primary/20"
                          }`}
                          aria-hidden="true"
                        />
                        <div className="space-y-0.5">
                          <p className="text-sm font-medium">
                            {row.type === "Restock"
                              ? `Restocked ${row.quantity} units`
                              : `Sold ${Math.abs(row.quantity)} units`}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {row.type === "Restock"
                              ? `Purchase order ${row.reference}`
                              : `Order ${row.reference}`}{" "}
                            · {formatDate(row.date)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}
