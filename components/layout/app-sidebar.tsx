"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bot,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Package,
  Plug,
  Settings,
  ShoppingCart,
  Sparkles,
  UserCog,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { DemoBadge } from "@/components/demo-badge";

const groups = [
  {
    label: "Overview",
    items: [{ title: "Dashboard", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Business",
    items: [
      { title: "Customers", href: "/customers", icon: Users },
      { title: "Products", href: "/products", icon: Package },
      { title: "Orders", href: "/orders", icon: ShoppingCart },
      { title: "Invoices", href: "/invoices", icon: FileText },
      { title: "Employees", href: "/employees", icon: UserCog },
      { title: "Tasks", href: "/tasks", icon: ClipboardList },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { title: "Automations", href: "/automations", icon: Workflow },
      { title: "Reports", href: "/reports", icon: Activity },
      { title: "AI Assistant", href: "/ai-assistant", icon: Bot },
    ],
  },
  {
    label: "System",
    items: [
      { title: "Integrations", href: "/integrations", icon: Plug },
      { title: "Activity", href: "/activity", icon: Sparkles },
      { title: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/dashboard" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Zap className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">BizFlow</span>
                <span className="truncate text-xs text-muted-foreground">
                  Business Platform
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={
                        pathname === item.href ||
                        pathname.startsWith(item.href + "/")
                      }
                      tooltip={item.title}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <div className="px-2 pb-2 group-data-[collapsible=icon]:hidden">
          <DemoBadge />
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
