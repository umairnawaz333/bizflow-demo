export interface Integration {
  id: string;
  name: string;
  description: string;
  category: string;
  status: "Connected" | "Not Connected";
  icon: string; // lucide icon name hint
  detail: string;
}

export const integrations: Integration[] = [
  {
    id: "int-payments",
    name: "Payments",
    description: "Accept card payments and reconcile them automatically against invoices.",
    category: "Finance",
    status: "Connected",
    icon: "credit-card",
    detail: "Last synced 12 minutes ago · 391 payments this year",
  },
  {
    id: "int-email",
    name: "Email",
    description: "Send invoices, receipts and automated reminders from your own domain.",
    category: "Communication",
    status: "Connected",
    icon: "mail",
    detail: "Sending as billing@bizflow.demo · 2,146 emails sent",
  },
  {
    id: "int-whatsapp",
    name: "WhatsApp Business",
    description: "Notify customers about order updates directly on WhatsApp.",
    category: "Communication",
    status: "Not Connected",
    icon: "message-circle",
    detail: "Connect a WhatsApp Business account to enable order notifications",
  },
  {
    id: "int-shopify",
    name: "Shopify",
    description: "Sync e-commerce orders, products and stock levels in both directions.",
    category: "E-commerce",
    status: "Not Connected",
    icon: "shopping-bag",
    detail: "Connect your store to import online orders automatically",
  },
  {
    id: "int-sheets",
    name: "Google Sheets",
    description: "Import and export customers, products and reports to spreadsheets.",
    category: "Data",
    status: "Not Connected",
    icon: "table",
    detail: "Connect a Google account to enable scheduled exports",
  },
  {
    id: "int-ai",
    name: "AI Assistant",
    description: "Ask questions about your business in plain language and get instant answers.",
    category: "Intelligence",
    status: "Connected",
    icon: "sparkles",
    detail: "Model: business-insights-v2 · 318 questions answered",
  },
  {
    id: "int-accounting",
    name: "Accounting",
    description: "Push invoices and payments into your accounting software.",
    category: "Finance",
    status: "Not Connected",
    icon: "calculator",
    detail: "Supports popular accounting platforms",
  },
  {
    id: "int-sms",
    name: "SMS Gateway",
    description: "Send delivery updates and payment reminders by SMS.",
    category: "Communication",
    status: "Connected",
    icon: "smartphone",
    detail: "1,204 messages sent · 98.6% delivery rate",
  },
];
