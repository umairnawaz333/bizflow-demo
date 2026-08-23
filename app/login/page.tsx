"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  CheckCircle2,
  Info,
  Loader2,
  Zap,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DemoBadge } from "@/components/demo-badge";

const HIGHLIGHTS = [
  {
    title: "Everything in one place",
    description:
      "Orders, customers, invoices, and inventory in a single workspace.",
  },
  {
    title: "Insights that keep up",
    description:
      "Live dashboards and reports that surface what needs attention first.",
  },
  {
    title: "Automation built in",
    description:
      "Reminders, approvals, and stock alerts run themselves in the background.",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@bizflow.demo");
  const [password, setPassword] = useState("demo123");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    window.setTimeout(() => {
      router.push("/dashboard");
    }, 600);
  };

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      {/* Left: sign-in form */}
      <div className="relative flex flex-col items-center justify-center gap-6 overflow-hidden p-6 md:p-10">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:22px_22px] opacity-60"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/70 to-background"
        />

        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="BizFlow home"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Zap className="h-5 w-5" aria-hidden />
          </span>
          <span className="text-xl font-semibold tracking-tight">BizFlow</span>
        </Link>

        <Card className="w-full max-w-sm shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Sign in to your account</CardTitle>
            <CardDescription>
              Welcome back. Enter your details to continue.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="remember"
                    checked={remember}
                    onCheckedChange={(checked) => setRemember(checked === true)}
                  />
                  <Label htmlFor="remember" className="font-normal">
                    Remember me
                  </Label>
                </div>
                <button
                  type="button"
                  className="text-sm text-primary underline-offset-4 hover:underline"
                  onClick={() =>
                    toast("Password reset is disabled in the demo")
                  }
                >
                  Forgot password?
                </button>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    Signing in…
                  </>
                ) : (
                  "Sign in"
                )}
              </Button>
              <Alert>
                <Info aria-hidden />
                <AlertTitle>Demo credentials</AlertTitle>
                <AlertDescription>
                  Email: admin@bizflow.demo · Password: demo123
                </AlertDescription>
              </Alert>
            </form>
          </CardContent>
        </Card>

        <div className="flex flex-col items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to home
          </Link>
          <DemoBadge />
        </div>
      </div>

      {/* Right: marketing panel (lg+) */}
      <div className="relative hidden flex-col justify-center border-l border-border bg-muted/40 p-12 lg:flex xl:p-16">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:22px_22px] opacity-40"
        />
        <div className="relative max-w-md space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight">
              Run your whole business from one dashboard
            </h2>
            <p className="text-muted-foreground">
              BizFlow brings sales, invoicing, inventory, and your team&apos;s
              work together — so nothing slips through the cracks.
            </p>
          </div>
          <ul className="space-y-5">
            {HIGHLIGHTS.map((item) => (
              <li key={item.title} className="flex gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden
                />
                <div className="space-y-1">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground">
            Trusted by 2,400+ growing teams worldwide.
          </p>
        </div>
      </div>
    </div>
  );
}
