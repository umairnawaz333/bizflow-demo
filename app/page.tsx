import type * as React from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bell,
  Bot,
  Check,
  ClipboardCheck,
  CreditCard,
  FileSpreadsheet,
  FileText,
  Mail,
  MessageCircle,
  Package,
  PackageCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { DemoBadge } from "@/components/demo-badge";
import { LandingNav } from "@/components/landing/landing-nav";
import { cn } from "@/lib/utils";

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}

const heroTiles = [
  { label: "Revenue", value: "$84,620", delta: "+12.5%" },
  { label: "Orders", value: "1,284", delta: "+8.2%" },
  { label: "Customers", value: "642", delta: "+14.4%" },
  { label: "Pending Invoices", value: "$12,450", delta: "−4.8%" },
];

const sparkBars = [38, 52, 44, 60, 48, 72, 58, 80, 66, 88, 74, 96];

const features = [
  {
    icon: Users,
    title: "CRM",
    description:
      "Keep every customer, lead and conversation in one place. Track lifetime value, outstanding balances and account history at a glance.",
  },
  {
    icon: Package,
    title: "Inventory",
    description:
      "Live stock levels with low-stock alerts, supplier tracking and cost-versus-price margins across your entire catalog.",
  },
  {
    icon: ShoppingCart,
    title: "Orders",
    description:
      "Manage the full order lifecycle from new to completed, with payment status, line items and fulfilment in a single view.",
  },
  {
    icon: FileText,
    title: "Invoices",
    description:
      "Generate, send and reconcile invoices automatically. Overdue and partially paid balances surface before they become problems.",
  },
];

const workflowSteps = [
  { icon: ShoppingCart, label: "New Order" },
  { icon: ClipboardCheck, label: "Approval" },
  { icon: CreditCard, label: "Payment" },
  { icon: PackageCheck, label: "Processing" },
  { icon: BadgeCheck, label: "Completed" },
];

const analyticsStats = [
  { label: "Revenue", value: "$84,620", delta: "+12.5%", up: true },
  { label: "Orders", value: "1,284", delta: "+8.2%", up: true },
  { label: "Customers", value: "642", delta: "+14.4%", up: true },
  { label: "Growth", value: "+18.9%", delta: "year over year", up: true },
];

const integrationItems = [
  {
    icon: CreditCard,
    title: "Payments",
    description: "Accept cards and reconcile payouts automatically.",
  },
  {
    icon: Mail,
    title: "Email",
    description: "Send invoices, receipts and campaigns from one hub.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Order updates and support where customers already are.",
  },
  {
    icon: ShoppingBag,
    title: "Ecommerce",
    description: "Sync storefront orders and inventory in real time.",
  },
  {
    icon: FileSpreadsheet,
    title: "Google Sheets",
    description: "Export reports and keep spreadsheets always current.",
  },
  {
    icon: Sparkles,
    title: "AI",
    description: "Plug in AI models for insights, drafts and automation.",
  },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "$29",
    period: "/mo",
    description: "For small teams getting organized.",
    features: [
      "Up to 3 team members",
      "CRM & customer records",
      "Orders & invoicing",
      "Basic reports",
      "Email support",
    ],
    cta: "Explore Demo",
    popular: false,
  },
  {
    name: "Business",
    price: "$79",
    period: "/mo",
    description: "For growing businesses that automate.",
    features: [
      "Up to 15 team members",
      "Everything in Starter",
      "Workflow automation",
      "Advanced analytics",
      "All integrations",
      "Priority support",
    ],
    cta: "Explore Demo",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For larger operations with custom needs.",
    features: [
      "Unlimited team members",
      "Everything in Business",
      "AI assistant & insights",
      "Custom roles & permissions",
      "Dedicated onboarding",
      "SLA & dedicated support",
    ],
    cta: "Contact via Demo",
    popular: false,
  },
];

const footerColumns = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Automation", href: "#automation" },
      { label: "Analytics", href: "#analytics" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Integrations", href: "#integrations" },
      { label: "AI Assistant", href: "#ai" },
      { label: "Live Demo", href: "/login" },
    ],
  },
];

function BrowserMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-border bg-muted/50 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        </div>
        <div className="flex h-6 flex-1 max-w-xs items-center rounded-md bg-background px-3 text-xs text-muted-foreground">
          app.bizflow.demo/dashboard
        </div>
      </div>

      {/* Fake dashboard */}
      <div className="space-y-4 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">Dashboard</p>
            <p className="text-xs text-muted-foreground">
              Overview · August 2026
            </p>
          </div>
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Zap className="size-3.5" aria-hidden />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {heroTiles.map((tile) => (
            <div
              key={tile.label}
              className="rounded-lg border border-border bg-background p-3"
            >
              <p className="text-xs text-muted-foreground">{tile.label}</p>
              <p className="mt-1 text-lg font-semibold tabular-nums">
                {tile.value}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {tile.delta} vs last month
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-border bg-background p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium">Revenue trend</p>
            <p className="text-xs text-muted-foreground">Last 12 months</p>
          </div>
          <div
            className="mt-4 flex h-24 items-end gap-1.5 sm:gap-2"
            aria-hidden
          >
            {sparkBars.map((height, i) => (
              <div
                key={i}
                className={cn(
                  "flex-1 rounded-sm",
                  i === sparkBars.length - 1 ? "bg-primary" : "bg-primary/25"
                )}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneMockup({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-56 shrink-0 rounded-[2.5rem] border-4 border-border bg-card p-3 shadow-xl",
        className
      )}
    >
      <div
        className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-muted"
        aria-hidden
      />
      <div className="space-y-3 rounded-[1.75rem] bg-background p-3">
        <div className="flex items-center gap-2">
          <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Zap className="size-3" aria-hidden />
          </div>
          <p className="text-xs font-semibold">{title}</p>
        </div>
        {children}
      </div>
      <div
        className="mx-auto mt-3 h-1 w-20 rounded-full bg-muted"
        aria-hidden
      />
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <LandingNav />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-primary/5 to-transparent"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
            <div className="mx-auto max-w-3xl text-center">
              <DemoBadge className="mb-6" />
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Run Your Business From One Powerful Platform
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                Manage customers, inventory, orders, invoices and workflows in
                one centralized system.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button size="lg" render={<Link href="/login" />}>
                  Explore Demo
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  render={<a href="#features" />}
                >
                  See Features
                </Button>
              </div>
            </div>

            <div className="mx-auto mt-16 max-w-4xl">
              <BrowserMockup />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionHeading
              eyebrow="Business Management"
              title="Everything your business runs on"
              description="Four core modules working together, so nothing falls through the cracks between your customers, stock, sales and billing."
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title}>
                  <CardContent className="space-y-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <feature.icon className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="text-sm leading-6 text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Automation */}
        <section
          id="automation"
          className="scroll-mt-20 border-t border-border bg-muted/30"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionHeading
              eyebrow="Workflow Automation"
              title="From order to completion, on autopilot"
              description="Define the flow once and BizFlow moves every order through approvals, payment checks and fulfilment without manual chasing."
            />
            <div className="mt-12 flex flex-col items-center gap-3 lg:flex-row lg:justify-center">
              {workflowSteps.map((step, i) => (
                <div
                  key={step.label}
                  className="flex flex-col items-center gap-3 lg:flex-row"
                >
                  <div className="flex w-44 flex-col items-center gap-2 rounded-xl border border-border bg-card px-4 py-5 shadow-sm">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <step.icon className="h-5 w-5" aria-hidden />
                    </div>
                    <p className="text-sm font-medium">{step.label}</p>
                    <p className="text-xs text-muted-foreground">
                      Step {i + 1}
                    </p>
                  </div>
                  {i < workflowSteps.length - 1 ? (
                    <>
                      <ArrowDown
                        className="h-4 w-4 text-muted-foreground lg:hidden"
                        aria-hidden
                      />
                      <ArrowRight
                        className="hidden h-4 w-4 shrink-0 text-muted-foreground lg:block"
                        aria-hidden
                      />
                    </>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Analytics */}
        <section id="analytics" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionHeading
              eyebrow="Analytics"
              title="Decisions backed by real-time numbers"
              description="Live dashboards and reports refresh as orders come in — revenue, sales by category, top products and customer growth, always current."
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {analyticsStats.map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">
                        {stat.label}
                      </p>
                      <TrendingUp
                        className="h-4 w-4 text-primary"
                        aria-hidden
                      />
                    </div>
                    <p className="text-2xl font-semibold tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {stat.delta}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="mx-auto mt-8 max-w-xl text-center text-sm text-muted-foreground">
              <BarChart3 className="mr-1.5 inline h-4 w-4" aria-hidden />
              Real-time reports across sales, inventory and finance — export
              anytime, no spreadsheets required.
            </p>
          </div>
        </section>

        {/* Integrations */}
        <section
          id="integrations"
          className="scroll-mt-20 border-t border-border bg-muted/30"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionHeading
              eyebrow="Integrations"
              title="Connects to the tools you already use"
              description="Native connectors keep your data flowing between BizFlow and the rest of your stack."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {integrationItems.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-sm"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AI */}
        <section id="ai" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="text-sm font-medium uppercase tracking-wider text-primary">
                  AI Assistant
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Ask your business anything
                </h2>
                <p className="mt-4 text-base leading-7 text-muted-foreground">
                  The built-in AI assistant answers questions about your sales,
                  customers and inventory in plain language — no report
                  building, no query writing. It reads your live data and
                  replies in seconds.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Instant answers on revenue, orders and stock",
                    "Summaries of trends and anomalies worth a look",
                    "Drafts follow-ups, reminders and report notes",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Card>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-border pb-4">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Bot className="h-4 w-4" aria-hidden />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">BizFlow AI</p>
                      <p className="text-xs text-muted-foreground">
                        Connected to your live data
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                      What were our sales this month?
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-muted px-4 py-2.5 text-sm">
                      Your revenue this month is{" "}
                      <span className="font-semibold tabular-nums">
                        $28,420
                      </span>
                      , which is{" "}
                      <span className="font-semibold">14.2% higher</span> than
                      last month.
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Simulated conversation — sample data.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Mobile app preview */}
        <section className="border-t border-border bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionHeading
              eyebrow="Mobile"
              title="Your business, anywhere."
              description="Check revenue, approve orders and get stock alerts from your phone. The same platform, extendable to native Flutter or React Native apps."
            />
            <div className="mt-14 flex flex-wrap items-start justify-center gap-6 sm:gap-8">
              <PhoneMockup title="Dashboard" className="sm:mt-8">
                <div className="grid grid-cols-2 gap-2">
                  {heroTiles.slice(0, 4).map((tile) => (
                    <div
                      key={tile.label}
                      className="rounded-lg border border-border bg-card p-2"
                    >
                      <p className="truncate text-[10px] text-muted-foreground">
                        {tile.label}
                      </p>
                      <p className="text-xs font-semibold tabular-nums">
                        {tile.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div
                  className="flex h-14 items-end gap-1 rounded-lg border border-border bg-card p-2"
                  aria-hidden
                >
                  {sparkBars.slice(0, 8).map((height, i) => (
                    <div
                      key={i}
                      className={cn(
                        "flex-1 rounded-sm",
                        i === 7 ? "bg-primary" : "bg-primary/25"
                      )}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </PhoneMockup>

              <PhoneMockup title="Orders">
                <div className="space-y-2">
                  {[
                    { id: "ORD-1048", total: "$1,240", status: "New" },
                    { id: "ORD-1047", total: "$386", status: "Processing" },
                    { id: "ORD-1046", total: "$2,110", status: "Completed" },
                    { id: "ORD-1045", total: "$729", status: "Ready" },
                  ].map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between rounded-lg border border-border bg-card p-2"
                    >
                      <div>
                        <p className="text-[10px] font-medium">{order.id}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {order.status}
                        </p>
                      </div>
                      <p className="text-xs font-semibold tabular-nums">
                        {order.total}
                      </p>
                    </div>
                  ))}
                </div>
              </PhoneMockup>

              <PhoneMockup title="Alerts" className="sm:mt-8">
                <div className="space-y-2">
                  {[
                    {
                      title: "Payment received",
                      body: "INV-2031 paid in full",
                    },
                    {
                      title: "Low stock alert",
                      body: "Wireless Keyboard below minimum",
                    },
                    {
                      title: "Approval needed",
                      body: "ORD-1048 awaiting review",
                    },
                    {
                      title: "New customer",
                      body: "Northwind Traders joined",
                    },
                  ].map((note) => (
                    <div
                      key={note.title}
                      className="flex items-start gap-2 rounded-lg border border-border bg-card p-2"
                    >
                      <Bell
                        className="mt-0.5 h-3 w-3 shrink-0 text-primary"
                        aria-hidden
                      />
                      <div>
                        <p className="text-[10px] font-medium">{note.title}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {note.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </PhoneMockup>
            </div>
            <p className="mt-10 text-center text-sm text-muted-foreground">
              <Smartphone className="mr-1.5 inline h-4 w-4" aria-hidden />
              Built web-first, ready to extend to Flutter or React Native.
            </p>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionHeading
              eyebrow="Pricing"
              title="Simple plans that scale with you"
              description="Sample pricing for demonstration purposes — this is a portfolio demo, not a live offer."
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {pricingTiers.map((tier) => (
                <Card
                  key={tier.name}
                  className={cn(
                    "relative",
                    tier.popular && "border-primary shadow-lg"
                  )}
                >
                  {tier.popular ? (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                      Most popular
                    </Badge>
                  ) : null}
                  <CardContent className="flex h-full flex-col gap-6">
                    <div>
                      <h3 className="font-semibold">{tier.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {tier.description}
                      </p>
                      <p className="mt-4">
                        <span className="text-3xl font-semibold tabular-nums">
                          {tier.price}
                        </span>
                        {tier.period ? (
                          <span className="text-sm text-muted-foreground">
                            {tier.period}
                          </span>
                        ) : null}
                      </p>
                    </div>
                    <ul className="flex-1 space-y-2.5 text-sm">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                            aria-hidden
                          />
                          <span className="text-muted-foreground">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant={tier.popular ? "default" : "outline"}
                      className="w-full"
                      render={<Link href="/login" />}
                    >
                      {tier.cta}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="mt-8 text-center text-xs text-muted-foreground">
              All pricing shown is sample data for this portfolio demo.
            </p>
          </div>
        </section>

        {/* CTA band */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="rounded-2xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to automate your business?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-primary-foreground/80">
                Explore the full BizFlow demo — dashboards, orders, automations
                and the AI assistant, all with realistic sample data.
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="mt-8"
                render={<Link href="/login" />}
              >
                Start Your Demo
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Zap className="size-4" aria-hidden />
                </div>
                <span className="text-base font-semibold tracking-tight">
                  BizFlow
                </span>
              </div>
              <p className="max-w-xs text-sm leading-6 text-muted-foreground">
                One centralized platform for customers, inventory, orders,
                invoices, workflows and analytics.
              </p>
            </div>
            {footerColumns.map((column) => (
              <div key={column.heading}>
                <h3 className="text-sm font-semibold">{column.heading}</h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <Link
                          href={link.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center gap-4 border-t border-border pt-8 sm:flex-row sm:justify-between">
            <DemoBadge />
            <p className="text-center text-xs text-muted-foreground">
              © 2026 BizFlow — Portfolio demo. All data is fictional.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
