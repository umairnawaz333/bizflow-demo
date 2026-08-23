import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { IntegrationsGrid } from "@/components/integrations/integrations-grid";

export const metadata: Metadata = {
  title: "Integrations — BizFlow",
};

export default function IntegrationsPage() {
  return (
    <>
      <PageHeader
        title="Integrations"
        description="Connect BizFlow with the tools you already use."
      />
      <IntegrationsGrid />
    </>
  );
}
