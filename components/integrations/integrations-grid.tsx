"use client";

import { useState } from "react";
import {
  Calculator,
  CheckCircle,
  CreditCard,
  Mail,
  MessageCircle,
  Plug,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Table2,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import { integrations } from "@/lib/data";
import type { Integration } from "@/lib/data/integrations";
import { formatNumber } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatusBadge } from "@/components/status-badge";

const ICONS: Record<string, LucideIcon> = {
  "credit-card": CreditCard,
  mail: Mail,
  "message-circle": MessageCircle,
  "shopping-bag": ShoppingBag,
  table: Table2,
  sparkles: Sparkles,
  calculator: Calculator,
  smartphone: Smartphone,
};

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

export function IntegrationsGrid() {
  const [connectedIds, setConnectedIds] = useState<string[]>([]);
  const [target, setTarget] = useState<Integration | null>(null);
  const [apiKey, setApiKey] = useState("");
  const [account, setAccount] = useState("");

  const statusOf = (integration: Integration): Integration["status"] =>
    connectedIds.includes(integration.id) ? "Connected" : integration.status;

  const connectedCount = integrations.filter(
    (i) => statusOf(i) === "Connected"
  ).length;
  const availableCount = integrations.length - connectedCount;

  const openConnect = (integration: Integration) => {
    setApiKey("");
    setAccount("");
    setTarget(integration);
  };

  const connect = () => {
    if (target) {
      setConnectedIds((prev) =>
        prev.includes(target.id) ? prev : [...prev, target.id]
      );
    }
    toast.success("Connected — demo only");
    setTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:max-w-2xl">
        <StatCard
          icon={CheckCircle}
          label="Connected"
          value={formatNumber(connectedCount)}
          hint="integrations in use"
        />
        <StatCard
          icon={Plug}
          label="Available"
          value={formatNumber(availableCount)}
          hint="ready to connect"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {integrations.map((integration) => {
          const Icon = ICONS[integration.icon] ?? Plug;
          const status = statusOf(integration);
          const connected = status === "Connected";
          return (
            <Card key={integration.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="truncate text-base font-medium">
                      {integration.name}
                    </p>
                    <Badge variant="secondary">{integration.category}</Badge>
                  </div>
                </div>
                <CardAction>
                  <StatusBadge status={status} />
                </CardAction>
              </CardHeader>
              <CardContent className="flex-1 space-y-2">
                <p className="text-sm text-muted-foreground">
                  {integration.description}
                </p>
                <p className="text-xs text-muted-foreground/80">
                  {integration.detail}
                </p>
              </CardContent>
              <CardFooter className="justify-end">
                {connected ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      toast(`Opening ${integration.name} settings — demo only`)
                    }
                  >
                    Manage
                  </Button>
                ) : (
                  <Button size="sm" onClick={() => openConnect(integration)}>
                    Connect
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <Dialog
        open={target !== null}
        onOpenChange={(open) => {
          if (!open) setTarget(null);
        }}
      >
        <DialogContent>
          {target ? (
            <>
              <DialogHeader>
                <DialogTitle>Connect {target.name}</DialogTitle>
                <DialogDescription>
                  Authorize BizFlow to access your {target.name} account. You
                  can revoke access at any time.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="integration-api-key">API key</Label>
                  <Input
                    id="integration-api-key"
                    type="password"
                    placeholder="sk_live_••••••••••••"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="integration-account">
                    Account or workspace ID
                  </Label>
                  <Input
                    id="integration-account"
                    placeholder="acct_1234"
                    value={account}
                    onChange={(e) => setAccount(e.target.value)}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Demo only — credentials are not stored or sent anywhere.
                </p>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setTarget(null)}>
                  Cancel
                </Button>
                <Button onClick={connect}>Authorize connection</Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
