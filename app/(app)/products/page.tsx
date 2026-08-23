import type { Metadata } from "next";
import { AlertTriangle, Package, PackageCheck, PackageX } from "lucide-react";
import { products, stockStatus } from "@/lib/data";
import { formatNumber } from "@/lib/format";
import { PageHeader } from "@/components/layout/page-header";
import {
  ProductsPageActions,
  ProductsTable,
} from "@/components/products/products-table";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Products & Inventory — BizFlow",
};

export default function ProductsPage() {
  const total = products.length;
  const inStock = products.filter((p) => stockStatus(p) === "In Stock").length;
  const lowStock = products.filter((p) => stockStatus(p) === "Low Stock").length;
  const outOfStock = products.filter(
    (p) => stockStatus(p) === "Out of Stock"
  ).length;

  const stats = [
    {
      label: "Total Products",
      value: total,
      icon: Package,
      iconClass: "text-muted-foreground",
    },
    {
      label: "In Stock",
      value: inStock,
      icon: PackageCheck,
      iconClass: "text-muted-foreground",
    },
    {
      label: "Low Stock",
      value: lowStock,
      icon: AlertTriangle,
      iconClass: "text-amber-600 dark:text-amber-400",
    },
    {
      label: "Out of Stock",
      value: outOfStock,
      icon: PackageX,
      iconClass: "text-red-600 dark:text-red-400",
    },
  ];

  return (
    <>
      <PageHeader
        title="Products & Inventory"
        description="Manage your catalog, pricing and stock levels."
        actions={<ProductsPageActions />}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-semibold tabular-nums">
                  {formatNumber(s.value)}
                </p>
              </div>
              <s.icon className={`h-5 w-5 ${s.iconClass}`} aria-hidden="true" />
            </CardContent>
          </Card>
        ))}
      </div>

      <ProductsTable />
    </>
  );
}
