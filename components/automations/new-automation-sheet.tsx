"use client";

import { useState } from "react";
import { CheckCircle, Filter, Plus, Zap } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const TRIGGERS = [
  "Order created",
  "Invoice becomes overdue",
  "Customer created",
  "Stock falls below minimum",
  "Order status changes",
];

const CONDITIONS = [
  "Always",
  "Total > $1,000",
  "Total > $5,000",
  "Customer is a Lead",
  "Payment is Pending",
];

const ACTIONS = [
  "Create a task",
  "Send an email",
  "Request manager approval",
  "Notify manager via WhatsApp",
  "Send SMS to customer",
];

export function NewAutomationSheet() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [trigger, setTrigger] = useState(TRIGGERS[0]);
  const [condition, setCondition] = useState(CONDITIONS[0]);
  const [action, setAction] = useState(ACTIONS[0]);

  const create = () => {
    toast.success(
      name.trim()
        ? `Automation "${name.trim()}" created — demo only`
        : "Automation created — demo only"
    );
    setOpen(false);
    setName("");
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus data-icon="inline-start" />
        New Automation
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md">
          <SheetHeader className="pr-10">
            <SheetTitle>New automation</SheetTitle>
            <SheetDescription>
              Pick a trigger, an optional condition and a first action. You can
              refine the workflow in the builder afterwards.
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 space-y-5 overflow-y-auto px-4 pb-4">
            <div className="space-y-2">
              <Label htmlFor="automation-name">Name</Label>
              <Input
                id="automation-name"
                placeholder="e.g. Large order approval"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="automation-trigger" className="flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-primary" />
                Trigger
              </Label>
              <Select
                value={trigger}
                onValueChange={(value) => {
                  if (value) setTrigger(value);
                }}
              >
                <SelectTrigger id="automation-trigger" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TRIGGERS.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="automation-condition"
                className="flex items-center gap-1.5"
              >
                <Filter className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                Condition
              </Label>
              <Select
                value={condition}
                onValueChange={(value) => {
                  if (value) setCondition(value);
                }}
              >
                <SelectTrigger id="automation-condition" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CONDITIONS.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="automation-action" className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                First action
              </Label>
              <Select
                value={action}
                onValueChange={(value) => {
                  if (value) setAction(value);
                }}
              >
                <SelectTrigger id="automation-action" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ACTIONS.map((a) => (
                    <SelectItem key={a} value={a}>
                      {a}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <SheetFooter className="flex-row justify-end gap-2 border-t">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={create}>Create automation</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
