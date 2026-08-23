export type CustomerStatus = "Active" | "Inactive" | "Lead";

export interface Customer {
  id: string;
  name: string; // contact person
  company: string;
  email: string;
  phone: string;
  status: CustomerStatus;
  city: string;
  country: string;
  joinedAt: string; // ISO date
  notes: string;
}

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  supplier: string;
  description: string;
}

export type OrderStatus =
  | "New"
  | "Processing"
  | "Ready"
  | "Completed"
  | "Cancelled";

export type PaymentStatus = "Paid" | "Pending" | "Refunded";

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  date: string; // ISO date
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
}

export type InvoiceStatus = "Paid" | "Pending" | "Overdue" | "Partially Paid";

export interface Invoice {
  id: string;
  orderId: string;
  customerId: string;
  customerName: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  amountPaid: number;
  status: InvoiceStatus;
  items: OrderItem[];
  tax: number;
  discount: number;
}

export type EmployeeRole = "Admin" | "Manager" | "Employee" | "Viewer";

export interface Employee {
  id: string;
  name: string;
  role: EmployeeRole;
  department: string;
  email: string;
  phone: string;
  status: "Active" | "Inactive";
  lastActive: string; // human readable, e.g. "2 hours ago"
  joinedAt: string;
}

export type TaskStatus = "To Do" | "In Progress" | "Review" | "Completed";
export type TaskPriority = "Low" | "Medium" | "High" | "Urgent";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: string;
  assigneeName: string;
  dueDate: string;
  related?: string; // e.g. "Order ORD-1048" or "Customer Ahmed Trading Co."
}

export interface Automation {
  id: string;
  name: string;
  description: string;
  trigger: string;
  condition?: string;
  actions: string[];
  status: "Active" | "Paused";
  runs: number;
  lastRun: string;
  category: string;
}

export type NotificationType =
  | "order"
  | "invoice"
  | "stock"
  | "customer"
  | "approval"
  | "task"
  | "system";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string; // ISO datetime
  read: boolean;
}

export interface ActivityEntry {
  id: string;
  user: string;
  action: string;
  target: string;
  module:
    | "Orders"
    | "Customers"
    | "Products"
    | "Invoices"
    | "Tasks"
    | "Inventory"
    | "Payments"
    | "System";
  time: string; // ISO datetime
}

export interface RevenuePoint {
  date: string; // ISO date
  revenue: number;
  orders: number;
}

export interface MonthlyPoint {
  month: string; // e.g. "Sep 2025"
  revenue: number;
  orders: number;
  customers: number;
}
