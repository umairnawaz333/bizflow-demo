import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { AutomationsOverview } from "@/components/automations/automations-overview";
import { AutomationBuilder } from "@/components/automations/automation-builder";
import { NewAutomationSheet } from "@/components/automations/new-automation-sheet";

export const metadata: Metadata = {
  title: "Automations — BizFlow",
};

export default function AutomationsPage() {
  return (
    <>
      <PageHeader
        title="Automations"
        description="Automate Your Business — let BizFlow handle the busywork."
        actions={<NewAutomationSheet />}
      />
      <AutomationsOverview />
      <AutomationBuilder />
    </>
  );
}
