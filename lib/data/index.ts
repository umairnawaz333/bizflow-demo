import { customers } from "./customers";
import { products } from "./products";
import { orders } from "./orders";
import { invoices } from "./invoices";
import { employees } from "./employees";
import { tasks } from "./tasks";
import { notifications } from "./notifications";
import { activity } from "./activity";
import { automations } from "./automations";
import { integrations } from "./integrations";
import { dailyRevenue, monthlyStats } from "./revenue";
import type { Customer, Invoice, Order, Product, StockStatus } from "@/lib/types";

export {
  customers,
  products,
  orders,
  invoices,
  employees,
  tasks,
  notifications,
  activity,
  automations,
  integrations,
  dailyRevenue,
  monthlyStats,
};

// ---------- lookups ----------
export const getCustomer = (id: string): Customer | undefined =>
  customers.find((c) => c.id === id);

export const getProduct = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const getOrder = (id: string): Order | undefined =>
  orders.find((o) => o.id === id);

export const getInvoice = (id: string): Invoice | undefined =>
  invoices.find((i) => i.id === id);

export const ordersForCustomer = (customerId: string): Order[] =>
  orders.filter((o) => o.customerId === customerId);

export const invoicesForCustomer = (customerId: string): Invoice[] =>
  invoices.filter((i) => i.customerId === customerId);

export const ordersForProduct = (productId: string): Order[] =>
  orders.filter((o) => o.items.some((it) => it.productId === productId));

// ---------- derived ----------
export const stockStatus = (p: Product): StockStatus =>
  p.stock === 0 ? "Out of Stock" : p.stock < p.minStock ? "Low Stock" : "In Stock";

export const customerTotals = (customerId: string) => {
  const cOrders = ordersForCustomer(customerId).filter(
    (o) => o.status !== "Cancelled"
  );
  const cInvoices = invoicesForCustomer(customerId);
  const totalSpent = cOrders.reduce((s, o) => s + o.total, 0);
  const outstanding = cInvoices
    .filter((i) => i.status !== "Paid")
    .reduce((s, i) => s + (i.amount - i.amountPaid), 0);
  return {
    orderCount: cOrders.length,
    totalSpent,
    outstanding,
    invoiceCount: cInvoices.length,
  };
};

// ---------- dashboard / report aggregates ----------
export const dashboardStats = {
  totalRevenue: 84620,
  totalRevenueChange: 12.5,
  orders: 1284,
  ordersChange: 8.2,
  customers: 642,
  customersChange: 14.4,
  pendingInvoices: 12450,
  pendingInvoicesChange: -4.8,
};

export const attentionItems = {
  overdueInvoices: invoices.filter((i) => i.status === "Overdue").length,
  lowStockProducts: products.filter((p) => stockStatus(p) === "Low Stock").length,
  approvalRequests: 3,
  pendingTasks: tasks.filter((t) => t.status === "To Do").length,
};

export const salesByCategory = (() => {
  const map = new Map<string, number>();
  for (const o of orders) {
    if (o.status === "Cancelled") continue;
    for (const it of o.items) {
      const p = getProduct(it.productId);
      const cat = p?.category ?? "Other";
      map.set(cat, (map.get(cat) ?? 0) + it.quantity * it.price);
    }
  }
  return [...map.entries()]
    .map(([category, revenue]) => ({ category, revenue: Math.round(revenue) }))
    .sort((a, b) => b.revenue - a.revenue);
})();

export const topProducts = (() => {
  const map = new Map<string, { name: string; units: number; revenue: number }>();
  for (const o of orders) {
    if (o.status === "Cancelled") continue;
    for (const it of o.items) {
      const cur = map.get(it.productId) ?? { name: it.name, units: 0, revenue: 0 };
      cur.units += it.quantity;
      cur.revenue += it.quantity * it.price;
      map.set(it.productId, cur);
    }
  }
  return [...map.entries()]
    .map(([productId, v]) => ({ productId, ...v, revenue: Math.round(v.revenue) }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 10);
})();
