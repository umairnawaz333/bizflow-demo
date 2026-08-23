import type { Metadata } from "next";
import { Building2, UserCheck, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import {
  EmployeesPageActions,
  EmployeesTable,
} from "@/components/employees/employees-table";
import { employees } from "@/lib/data";
import { formatNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "Employees",
};

export default function EmployeesPage() {
  const total = employees.length;
  const active = employees.filter((e) => e.status === "Active").length;
  const departments = new Set(employees.map((e) => e.department)).size;

  const summary = [
    { label: "Total Employees", value: total, icon: Users },
    { label: "Active", value: active, icon: UserCheck },
    { label: "Departments", value: departments, icon: Building2 },
  ];

  return (
    <>
      <PageHeader
        title="Employees"
        description="Manage your team, roles, and workspace access."
        actions={<EmployeesPageActions />}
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

      <EmployeesTable />
    </>
  );
}
