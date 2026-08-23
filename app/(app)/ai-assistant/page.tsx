import type { Metadata } from "next";
import {
  BarChart3,
  CheckCircle2,
  FileWarning,
  ListChecks,
  PackageSearch,
} from "lucide-react";
import { AiChat } from "@/components/ai/chat";
import { PageHeader } from "@/components/layout/page-header";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DemoBadge } from "@/components/demo-badge";

export const metadata: Metadata = {
  title: "AI Assistant — BizFlow",
};

const CAPABILITIES = [
  {
    icon: BarChart3,
    text: "Summarize sales, revenue and growth trends in plain language",
  },
  {
    icon: PackageSearch,
    text: "Spot low-stock products and suggest reorder quantities",
  },
  {
    icon: FileWarning,
    text: "Track overdue invoices and draft follow-up reminders",
  },
  {
    icon: ListChecks,
    text: "Create tasks and follow-ups from any conversation",
  },
];

const CONNECTED_DATA = ["Orders", "Inventory", "Invoices", "Customers"];

export default function AiAssistantPage() {
  return (
    <>
      <PageHeader
        title="Ask your business anything"
        description="Your AI assistant is connected to live BizFlow data — sales, inventory, invoices and customers."
        actions={<DemoBadge />}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AiChat />
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">What I can do</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {CAPABILITIES.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3 text-sm">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{text}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Connected data</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {CONNECTED_DATA.map((source) => (
                  <li
                    key={source}
                    className="flex items-center gap-3 text-sm font-medium"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    {source}
                    <span className="ml-auto text-xs font-normal text-muted-foreground">
                      Synced
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
