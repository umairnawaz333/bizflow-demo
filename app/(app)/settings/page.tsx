"use client";

import { useState } from "react";
import { CreditCard, UserPlus, Zap } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { employees } from "@/lib/data";
import type { EmployeeRole } from "@/lib/types";

const ROLE_OPTIONS: EmployeeRole[] = ["Admin", "Manager", "Employee", "Viewer"];

const PERMISSIONS = [
  "View reports",
  "Manage orders",
  "Manage customers",
  "Approve invoices",
  "Manage settings",
] as const;

type Permission = (typeof PERMISSIONS)[number];

const ROLE_CARDS: {
  role: EmployeeRole;
  description: string;
  granted: Permission[];
}[] = [
  {
    role: "Admin",
    description: "Full access to every module, user management and settings.",
    granted: [...PERMISSIONS],
  },
  {
    role: "Manager",
    description: "Runs day-to-day operations and approves financial documents.",
    granted: ["View reports", "Manage orders", "Manage customers", "Approve invoices"],
  },
  {
    role: "Employee",
    description: "Works on orders and customers without financial approvals.",
    granted: ["View reports", "Manage orders", "Manage customers"],
  },
  {
    role: "Viewer",
    description: "Read-only access for stakeholders and auditors.",
    granted: ["View reports"],
  },
];

interface SwitchRowDef {
  id: string;
  label: string;
  description: string;
  defaultOn: boolean;
  disabled?: boolean;
  hint?: string;
}

const NOTIFICATION_GROUPS: {
  title: string;
  description: string;
  rows: SwitchRowDef[];
}[] = [
  {
    title: "Email",
    description: "Sent to your business email address.",
    rows: [
      {
        id: "email-new-order",
        label: "New order",
        description: "Get an email every time a new order is placed.",
        defaultOn: true,
      },
      {
        id: "email-overdue-invoice",
        label: "Overdue invoice",
        description: "Alert when an invoice passes its due date.",
        defaultOn: true,
      },
      {
        id: "email-low-stock",
        label: "Low stock",
        description: "Alert when a product drops below its minimum stock.",
        defaultOn: true,
      },
      {
        id: "email-weekly-digest",
        label: "Weekly digest",
        description: "A summary of sales and activity every Monday morning.",
        defaultOn: false,
      },
    ],
  },
  {
    title: "SMS",
    description: "Short alerts to your registered phone number.",
    rows: [
      {
        id: "sms-order-ready",
        label: "Order ready",
        description: "Text when an order is packed and ready for pickup.",
        defaultOn: false,
      },
      {
        id: "sms-payment-received",
        label: "Payment received",
        description: "Text when a customer payment is recorded.",
        defaultOn: true,
      },
    ],
  },
  {
    title: "WhatsApp",
    description: "Rich order updates over WhatsApp Business.",
    rows: [
      {
        id: "wa-order-updates",
        label: "Order updates",
        description: "Send customers automatic order status updates.",
        defaultOn: false,
        disabled: true,
        hint: "Connect WhatsApp in Integrations to enable this channel.",
      },
    ],
  },
];

function SettingsCardFooterSave({ onSave }: { onSave: () => void }) {
  return (
    <CardFooter className="justify-end">
      <Button onClick={onSave}>Save changes</Button>
    </CardFooter>
  );
}

export default function SettingsPage() {
  // Business profile
  const [profile, setProfile] = useState({
    name: "BizFlow Demo LLC",
    email: "hello@bizflow.demo",
    phone: "+1 (415) 555-0132",
    address: "428 Market Street, Suite 400",
    city: "San Francisco",
    country: "United States",
  });

  // Users
  const [roles, setRoles] = useState<Record<string, EmployeeRole>>(() =>
    Object.fromEntries(employees.map((e) => [e.id, e.role]))
  );

  // Role permissions
  const [permissions, setPermissions] = useState<
    Record<EmployeeRole, Record<Permission, boolean>>
  >(() =>
    Object.fromEntries(
      ROLE_CARDS.map(({ role, granted }) => [
        role,
        Object.fromEntries(PERMISSIONS.map((p) => [p, granted.includes(p)])),
      ])
    ) as Record<EmployeeRole, Record<Permission, boolean>>
  );

  // Notification switches
  const [switches, setSwitches] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      NOTIFICATION_GROUPS.flatMap((g) => g.rows.map((r) => [r.id, r.defaultOn]))
    )
  );

  // Billing
  const [billing, setBilling] = useState({
    currency: "USD",
    taxRate: "5",
    invoicePrefix: "INV-",
    dueDays: "14",
  });

  // Security
  const [twoFactor, setTwoFactor] = useState(true);

  const updateProfile = (key: keyof typeof profile, value: string) =>
    setProfile((prev) => ({ ...prev, [key]: value }));

  const updateBilling = (key: keyof typeof billing, value: string) =>
    setBilling((prev) => ({ ...prev, [key]: value }));

  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your business profile, team, permissions and preferences."
      />

      <Tabs defaultValue="profile">
        <div className="overflow-x-auto">
          <TabsList>
            <TabsTrigger value="profile">Business Profile</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="roles">Roles</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>
        </div>

        {/* Business Profile */}
        <TabsContent value="profile" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Business profile</CardTitle>
              <CardDescription>
                This information appears on your invoices and customer emails.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl border bg-muted">
                  <Zap className="h-6 w-6 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast("Logo upload is disabled in the demo")}
                  >
                    Upload logo
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    PNG or SVG, at least 256×256px.
                  </p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="biz-name">Business name</Label>
                  <Input
                    id="biz-name"
                    value={profile.name}
                    onChange={(e) => updateProfile("name", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="biz-email">Email</Label>
                  <Input
                    id="biz-email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => updateProfile("email", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="biz-phone">Phone</Label>
                  <Input
                    id="biz-phone"
                    value={profile.phone}
                    onChange={(e) => updateProfile("phone", e.target.value)}
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="biz-address">Address</Label>
                  <Input
                    id="biz-address"
                    value={profile.address}
                    onChange={(e) => updateProfile("address", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="biz-city">City</Label>
                  <Input
                    id="biz-city"
                    value={profile.city}
                    onChange={(e) => updateProfile("city", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="biz-country">Country</Label>
                  <Input
                    id="biz-country"
                    value={profile.country}
                    onChange={(e) => updateProfile("country", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
            <SettingsCardFooterSave
              onSave={() => toast.success("Business profile saved — demo only")}
            />
          </Card>
        </TabsContent>

        {/* Users */}
        <TabsContent value="users" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Team members</CardTitle>
              <CardDescription>
                {employees.length} users have access to this workspace.
              </CardDescription>
              <CardAction>
                <Button
                  onClick={() =>
                    toast.success("Invitation sent — demo only", {
                      description:
                        "New members receive an email to join BizFlow.",
                    })
                  }
                >
                  <UserPlus className="h-4 w-4" />
                  Invite user
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {employees.map((employee) => (
                      <TableRow key={employee.id}>
                        <TableCell>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium">
                              {employee.name}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {employee.email}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Select
                            value={roles[employee.id]}
                            onValueChange={(value) =>
                              setRoles((prev) => ({
                                ...prev,
                                [employee.id]: value as EmployeeRole,
                              }))
                            }
                          >
                            <SelectTrigger
                              className="w-36"
                              size="sm"
                              aria-label={`Role for ${employee.name}`}
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {ROLE_OPTIONS.map((role) => (
                                <SelectItem key={role} value={role}>
                                  {role}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={employee.status} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Roles */}
        <TabsContent value="roles" className="mt-4">
          <div className="grid gap-6 md:grid-cols-2">
            {ROLE_CARDS.map(({ role, description }) => (
              <Card key={role}>
                <CardHeader>
                  <CardTitle className="text-base">{role}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {PERMISSIONS.map((permission) => {
                    const id = `${role}-${permission}`.replace(/\s+/g, "-").toLowerCase();
                    return (
                      <div key={permission} className="flex items-center gap-3">
                        <Checkbox
                          id={id}
                          checked={permissions[role][permission]}
                          onCheckedChange={(checked) =>
                            setPermissions((prev) => ({
                              ...prev,
                              [role]: {
                                ...prev[role],
                                [permission]: checked === true,
                              },
                            }))
                          }
                        />
                        <Label htmlFor={id} className="font-normal">
                          {permission}
                        </Label>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="mt-4">
          <div className="space-y-6">
            {NOTIFICATION_GROUPS.map((group) => (
              <Card key={group.title}>
                <CardHeader>
                  <CardTitle className="text-base">{group.title}</CardTitle>
                  <CardDescription>{group.description}</CardDescription>
                </CardHeader>
                <CardContent className="divide-y">
                  {group.rows.map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="space-y-0.5">
                        <Label htmlFor={row.id}>{row.label}</Label>
                        <p className="text-sm text-muted-foreground">
                          {row.description}
                        </p>
                        {row.hint ? (
                          <p className="text-xs text-muted-foreground italic">
                            {row.hint}
                          </p>
                        ) : null}
                      </div>
                      <Switch
                        id={row.id}
                        checked={switches[row.id]}
                        disabled={row.disabled}
                        onCheckedChange={(checked) =>
                          setSwitches((prev) => ({ ...prev, [row.id]: checked }))
                        }
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Billing */}
        <TabsContent value="billing" className="mt-4">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Invoicing defaults</CardTitle>
                <CardDescription>
                  Applied to every new invoice you create.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="billing-currency">Currency</Label>
                    <Select
                      value={billing.currency}
                      onValueChange={(value) =>
                        updateBilling("currency", value ?? "USD")
                      }
                    >
                      <SelectTrigger id="billing-currency" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD — US Dollar</SelectItem>
                        <SelectItem value="EUR">EUR — Euro</SelectItem>
                        <SelectItem value="GBP">GBP — British Pound</SelectItem>
                        <SelectItem value="AED">AED — UAE Dirham</SelectItem>
                        <SelectItem value="PKR">PKR — Pakistani Rupee</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="billing-tax">Tax rate (%)</Label>
                    <Input
                      id="billing-tax"
                      inputMode="decimal"
                      value={billing.taxRate}
                      onChange={(e) => updateBilling("taxRate", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="billing-prefix">Invoice prefix</Label>
                    <Input
                      id="billing-prefix"
                      value={billing.invoicePrefix}
                      onChange={(e) => updateBilling("invoicePrefix", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="billing-due">Invoice due days</Label>
                    <Input
                      id="billing-due"
                      inputMode="numeric"
                      value={billing.dueDays}
                      onChange={(e) => updateBilling("dueDays", e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
              <SettingsCardFooterSave
                onSave={() => toast.success("Billing settings saved — demo only")}
              />
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment method</CardTitle>
                <CardDescription>
                  Used for your BizFlow subscription.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <CreditCard className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Visa •••• 4242</p>
                      <p className="text-xs text-muted-foreground">Expires 08/2028</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast("Payment method updates are disabled in the demo")}
                  >
                    Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="mt-4">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Change password</CardTitle>
                <CardDescription>
                  Use at least 12 characters with a mix of letters and numbers.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid max-w-xl gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current password</Label>
                    <Input id="current-password" type="password" autoComplete="current-password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">New password</Label>
                    <Input id="new-password" type="password" autoComplete="new-password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm new password</Label>
                    <Input id="confirm-password" type="password" autoComplete="new-password" />
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  onClick={() => toast.success("Password updated — demo only")}
                >
                  Update password
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Two-factor authentication</CardTitle>
                <CardDescription>
                  Add an extra layer of security to your account.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="two-factor">Authenticator app</Label>
                    <p className="text-sm text-muted-foreground">
                      Require a one-time code from your authenticator app when
                      signing in on a new device.
                    </p>
                  </div>
                  <Switch
                    id="two-factor"
                    checked={twoFactor}
                    onCheckedChange={(checked) => {
                      setTwoFactor(checked);
                      toast.success(
                        checked
                          ? "Two-factor authentication enabled — demo only"
                          : "Two-factor authentication disabled — demo only"
                      );
                    }}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Active sessions</CardTitle>
                <CardDescription>
                  Devices currently signed in to your account.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">Chrome on macOS</p>
                      <Badge variant="outline">Current</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      San Francisco, US · Active now
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
                  <div>
                    <p className="text-sm font-medium">Safari on iPhone</p>
                    <p className="text-xs text-muted-foreground">
                      San Francisco, US · Last active 2 hours ago
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast.success("Session revoked — demo only")}
                  >
                    Revoke
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
