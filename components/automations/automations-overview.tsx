"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle,
  ClipboardList,
  Clock,
  Filter,
  History,
  Play,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import { automations } from "@/lib/data";
import type { Automation } from "@/lib/types";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { StatusBadge } from "@/components/status-badge";
import { Switch } from "@/components/ui/switch";

type AutomationStatus = Automation["status"];

const RUN_TIMES = [
  "Today, 11:42",
  "Today, 08:15",
  "Yesterday, 16:20",
  "Yesterday, 09:03",
  "Aug 22, 14:37",
  "Aug 21, 10:58",
  "Aug 20, 17:12",
];

function fakeRuns(automation: Automation) {
  const offset = automation.id.charCodeAt(automation.id.length - 1) % 3;
  return Array.from({ length: 5 }, (_, i) => ({
    id: `${automation.id}-run-${i}`,
    time: RUN_TIMES[i + offset],
    duration: `${(automation.runs % 4) + i + 1}.${(automation.runs + i * 3) % 10}s`,
  }));
}

function StatCard({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <Card size="sm">
      <CardContent className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-lg font-semibold tabular-nums">{value}</p>
          <p className="truncate text-xs text-muted-foreground">{hint}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function FlowRow({
  icon: Icon,
  iconClass,
  label,
  value,
}: {
  icon: LucideIcon;
  iconClass: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2 text-xs">
      <Icon className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", iconClass)} />
      <p className="min-w-0">
        <span className="text-muted-foreground">{label}: </span>
        <span className="font-medium text-foreground">{value}</span>
      </p>
    </div>
  );
}

const NODE_TONES = {
  primary: "bg-primary/10 text-primary",
  amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
} as const;

function FlowNode({
  tone,
  icon: Icon,
  kind,
  title,
}: {
  tone: keyof typeof NODE_TONES;
  icon: LucideIcon;
  kind: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
          NODE_TONES[tone]
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
          {kind}
        </p>
        <p className="text-sm font-medium">{title}</p>
      </div>
    </div>
  );
}

function FlowConnector() {
  return (
    <div className="flex flex-col items-center py-1" aria-hidden="true">
      <div className="h-2 w-px bg-border" />
      <ArrowDown className="h-3.5 w-3.5 text-muted-foreground" />
    </div>
  );
}

export function AutomationsOverview() {
  const [statusById, setStatusById] = useState<Record<string, AutomationStatus>>(
    () => Object.fromEntries(automations.map((a) => [a.id, a.status]))
  );
  const [selected, setSelected] = useState<Automation | null>(null);

  const statusOf = (a: Automation): AutomationStatus =>
    statusById[a.id] ?? a.status;

  const activeCount = automations.filter((a) => statusOf(a) === "Active").length;
  const totalRuns = automations.reduce((sum, a) => sum + a.runs, 0);

  const toggle = (a: Automation) => {
    const next: AutomationStatus = statusOf(a) === "Active" ? "Paused" : "Active";
    setStatusById((prev) => ({ ...prev, [a.id]: next }));
    toast.success(
      next === "Active"
        ? `"${a.name}" activated — demo only`
        : `"${a.name}" paused — demo only`
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Zap}
          label="Active automations"
          value={formatNumber(activeCount)}
          hint={`of ${automations.length} total`}
        />
        <StatCard
          icon={Play}
          label="Total runs"
          value={formatNumber(totalRuns)}
          hint="across all automations"
        />
        <StatCard
          icon={ClipboardList}
          label="Tasks created"
          value="47"
          hint="this month"
        />
        <StatCard
          icon={Clock}
          label="Hours saved"
          value="~120h"
          hint="estimated this month"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {automations.map((a) => (
          <Card key={a.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>{a.name}</CardTitle>
              <CardDescription>{a.description}</CardDescription>
              <CardAction>
                <Badge variant="secondary">{a.category}</Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-1.5 rounded-lg border border-border bg-muted/30 p-3">
                <FlowRow
                  icon={Zap}
                  iconClass="text-primary"
                  label="Trigger"
                  value={a.trigger}
                />
                {a.condition ? (
                  <FlowRow
                    icon={Filter}
                    iconClass="text-amber-600 dark:text-amber-400"
                    label="Condition"
                    value={a.condition}
                  />
                ) : null}
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  Then
                </div>
                {a.actions.map((action) => (
                  <FlowRow
                    key={action}
                    icon={CheckCircle}
                    iconClass="text-emerald-600 dark:text-emerald-400"
                    label="Action"
                    value={action}
                  />
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                {formatNumber(a.runs)} runs · Last run {a.lastRun}
              </p>
            </CardContent>
            <CardFooter className="justify-between gap-2">
              <StatusBadge status={statusOf(a)} />
              <div className="flex items-center gap-3">
                <Switch
                  checked={statusOf(a) === "Active"}
                  onCheckedChange={() => toggle(a)}
                  aria-label={`Toggle ${a.name}`}
                />
                <Button variant="outline" size="sm" onClick={() => setSelected(a)}>
                  View
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Sheet
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <SheetContent side="right" className="w-full sm:max-w-md">
          {selected ? (
            <>
              <SheetHeader className="pr-10">
                <SheetTitle>{selected.name}</SheetTitle>
                <SheetDescription>{selected.description}</SheetDescription>
                <div className="flex flex-wrap items-center gap-2 pt-1.5">
                  <StatusBadge status={statusOf(selected)} />
                  <Badge variant="secondary">{selected.category}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {formatNumber(selected.runs)} runs · Last run {selected.lastRun}
                  </span>
                </div>
              </SheetHeader>
              <div className="flex-1 space-y-6 overflow-y-auto px-4 pb-4">
                <div>
                  <h3 className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Workflow
                  </h3>
                  <div>
                    <FlowNode
                      tone="primary"
                      icon={Zap}
                      kind="Trigger"
                      title={selected.trigger}
                    />
                    {selected.condition ? (
                      <>
                        <FlowConnector />
                        <FlowNode
                          tone="amber"
                          icon={Filter}
                          kind="Condition"
                          title={selected.condition}
                        />
                      </>
                    ) : null}
                    {selected.actions.map((action) => (
                      <div key={action}>
                        <FlowConnector />
                        <FlowNode
                          tone="emerald"
                          icon={CheckCircle}
                          kind="Action"
                          title={action}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <Separator />
                <div>
                  <h3 className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Recent runs
                  </h3>
                  <div className="space-y-2">
                    {fakeRuns(selected).map((run) => (
                      <div
                        key={run.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2"
                      >
                        <div className="flex min-w-0 items-center gap-2 text-sm">
                          <History className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          <span className="truncate">{run.time}</span>
                          <span className="text-xs text-muted-foreground">
                            {run.duration}
                          </span>
                        </div>
                        <Badge
                          variant="outline"
                          className="border-emerald-500/25 bg-emerald-500/12 font-medium text-emerald-700 dark:text-emerald-400"
                        >
                          Success
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
