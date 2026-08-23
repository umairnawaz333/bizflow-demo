import type { Metadata } from "next";

import { ReportCharts } from "@/components/reports/report-charts";

export const metadata: Metadata = {
  title: "Reports & Analytics — BizFlow",
};

export default function ReportsPage() {
  return <ReportCharts />;
}
