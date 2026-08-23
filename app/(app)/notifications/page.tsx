"use client";

import { useMemo, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  ClipboardList,
  FileText,
  Package,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Users,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { notifications } from "@/lib/data";
import { timeAgo } from "@/lib/format";
import type { NotificationType } from "@/lib/types";
import { cn } from "@/lib/utils";

const TYPE_CONFIG: Record<
  NotificationType,
  { icon: LucideIcon; className: string }
> = {
  order: {
    icon: ShoppingCart,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  invoice: {
    icon: FileText,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  stock: {
    icon: Package,
    className: "bg-red-500/10 text-red-600 dark:text-red-400",
  },
  customer: {
    icon: Users,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  approval: {
    icon: ShieldCheck,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  task: {
    icon: ClipboardList,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  system: {
    icon: Settings,
    className: "bg-muted text-muted-foreground",
  },
};

type FilterTab = "all" | "unread" | "orders" | "invoices" | "inventory" | "system";

const TABS: { value: FilterTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "orders", label: "Orders" },
  { value: "invoices", label: "Invoices" },
  { value: "inventory", label: "Inventory" },
  { value: "system", label: "System" },
];

const TAB_TYPES: Record<
  Exclude<FilterTab, "all" | "unread">,
  NotificationType[]
> = {
  orders: ["order"],
  invoices: ["invoice"],
  inventory: ["stock"],
  system: ["system", "approval", "task", "customer"],
};

export default function NotificationsPage() {
  const [tab, setTab] = useState<FilterTab>("all");
  const [readIds, setReadIds] = useState<Set<string>>(
    () => new Set(notifications.filter((n) => n.read).map((n) => n.id))
  );

  const unreadCount = notifications.length - readIds.size;

  const filtered = useMemo(() => {
    if (tab === "all") return notifications;
    if (tab === "unread") return notifications.filter((n) => !readIds.has(n.id));
    const types = TAB_TYPES[tab];
    return notifications.filter((n) => types.includes(n.type));
  }, [tab, readIds]);

  const markAsRead = (id: string) => {
    setReadIds((prev) => new Set(prev).add(id));
  };

  const markAllAsRead = () => {
    setReadIds(new Set(notifications.map((n) => n.id)));
    toast.success("All notifications marked as read");
  };

  return (
    <>
      <PageHeader
        title="Notifications"
        description={
          unreadCount > 0
            ? `You have ${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}.`
            : "You’re all caught up."
        }
        actions={
          <Button
            variant="outline"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck className="h-4 w-4" />
            Mark all as read
          </Button>
        }
      />

      <Tabs value={tab} onValueChange={(value) => setTab(value as FilterTab)}>
        <div className="overflow-x-auto">
          <TabsList>
            {TABS.map(({ value, label }) => (
              <TabsTrigger key={value} value={value}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </Tabs>

      <Card className="p-0">
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Bell className="h-5 w-5 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium">No notifications here</p>
              <p className="text-sm text-muted-foreground">
                Nothing matches this filter right now. Check back later.
              </p>
            </div>
          ) : (
            <ul className="divide-y">
              {filtered.map((notification) => {
                const { icon: Icon, className } = TYPE_CONFIG[notification.type];
                const isRead = readIds.has(notification.id);
                return (
                  <li
                    key={notification.id}
                    className={cn(
                      "flex items-start gap-4 px-4 py-4 md:px-6",
                      !isRead && "bg-muted/40"
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                        className
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <p
                          className={cn(
                            "truncate text-sm font-medium",
                            !isRead && "font-semibold"
                          )}
                        >
                          {notification.title}
                        </p>
                        {!isRead ? (
                          <span
                            className="h-2 w-2 shrink-0 rounded-full bg-primary"
                            aria-label="Unread"
                          />
                        ) : null}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {timeAgo(notification.time)}
                      </p>
                    </div>
                    {!isRead ? (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="shrink-0"
                        aria-label={`Mark “${notification.title}” as read`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
    </>
  );
}
