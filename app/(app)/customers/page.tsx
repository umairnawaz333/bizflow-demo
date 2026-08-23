import type { Metadata } from "next";
import { UserCheck, UserPlus, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import {
  CustomersPageActions,
  CustomersTable,
} from "@/components/customers/customers-table";
import { customers } from "@/lib/data";
import { formatNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "Customers",
};

export default function CustomersPage() {
  const total = customers.length;
  const active = customers.filter((c) => c.status === "Active").length;
  const leads = customers.filter((c) => c.status === "Lead").length;

  const summary = [
    { label: "Total Customers", value: total, icon: Users },
    { label: "Active", value: active, icon: UserCheck },
    { label: "Leads", value: leads, icon: UserPlus },
  ];

  return (
    <>
      <PageHeader
        title="Customers"
        description="Manage your customer accounts, leads, and relationships."
        actions={<CustomersPageActions />}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {summary.map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <CardContent className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="text-2xl font-semibold tabular-nums">
                  {formatNumber(value)}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <Icon className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <CustomersTable />
    </>
  );
}
