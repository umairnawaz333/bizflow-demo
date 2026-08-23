"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle,
  Filter,
  Plus,
  Save,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type StepKind = "trigger" | "condition" | "action";

interface BuilderStep {
  id: string;
  kind: StepKind;
  value: string;
  options: string[];
}

const STEP_META: Record<
  StepKind,
  { label: string; icon: LucideIcon; iconClass: string }
> = {
  trigger: { label: "Trigger", icon: Zap, iconClass: "bg-primary/10 text-primary" },
  condition: {
    label: "Condition",
    icon: Filter,
    iconClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  action: {
    label: "Action",
    icon: CheckCircle,
    iconClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
};

const INITIAL_STEPS: BuilderStep[] = [
  {
    id: "step-trigger",
    kind: "trigger",
    value: "Order created",
    options: [
      "Order created",
      "Invoice becomes overdue",
      "Customer created",
      "Stock falls below minimum",
    ],
  },
  {
    id: "step-condition",
    kind: "condition",
    value: "Total > $1,000",
    options: ["Total > $1,000", "Total > $5,000", "Customer is a Lead", "Always"],
  },
  {
    id: "step-action-1",
    kind: "action",
    value: "Request approval",
    options: ["Request approval", "Create a task", "Send an email", "Hold the order"],
  },
  {
    id: "step-action-2",
    kind: "action",
    value: "Notify manager via WhatsApp",
    options: [
      "Notify manager via WhatsApp",
      "Notify manager via email",
      "Send SMS to customer",
      "Post to activity feed",
    ],
  },
];

export function AutomationBuilder() {
  const [steps, setSteps] = useState<BuilderStep[]>(INITIAL_STEPS);

  const updateStep = (id: string, value: string) => {
    setSteps((prev) => prev.map((s) => (s.id === id ? { ...s, value } : s)));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Automation Builder</CardTitle>
        <CardDescription>
          Design workflows visually — pick a trigger, add conditions and chain
          actions. Concept demo.
        </CardDescription>
        <CardAction>
          <Button
            onClick={() => toast.success("Automation saved — demo only")}
          >
            <Save data-icon="inline-start" />
            Save automation
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl border border-dashed border-border p-4 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] md:p-6">
          <div className="flex flex-col items-stretch gap-1 lg:flex-row lg:items-center lg:gap-0">
            {steps.map((step, index) => {
              const meta = STEP_META[step.kind];
              const Icon = meta.icon;
              return (
                <div
                  key={step.id}
                  className="contents"
                >
                  {index > 0 ? (
                    <div
                      className="flex items-center justify-center py-1 lg:px-1.5 lg:py-0"
                      aria-hidden="true"
                    >
                      <ArrowDown className="h-4 w-4 text-muted-foreground lg:hidden" />
                      <ArrowRight className="hidden h-4 w-4 text-muted-foreground lg:block" />
                    </div>
                  ) : null}
                  <div className="flex-1 space-y-2.5 rounded-lg border border-border bg-card p-3 shadow-xs">
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-md",
                          meta.iconClass
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <p className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                        {meta.label}
                      </p>
                    </div>
                    <Select
                      value={step.value}
                      onValueChange={(value) => {
                        if (value) updateStep(step.id, value);
                      }}
                    >
                      <SelectTrigger
                        className="w-full"
                        aria-label={`${meta.label} value`}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {step.options.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              );
            })}
            <div
              className="flex items-center justify-center py-1 lg:px-1.5 lg:py-0"
              aria-hidden="true"
            >
              <ArrowDown className="h-4 w-4 text-muted-foreground lg:hidden" />
              <ArrowRight className="hidden h-4 w-4 text-muted-foreground lg:block" />
            </div>
            <button
              type="button"
              onClick={() => toast("Adding steps is available in the full version — demo only")}
              className="flex min-h-20 flex-1 items-center justify-center gap-1.5 rounded-lg border border-dashed border-border bg-card/50 p-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <Plus className="h-4 w-4" />
              Add step
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
