"use client";

import { useMemo, useState } from "react";
import { History, Search } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { activity } from "@/lib/data";
import { formatDate, initials, timeAgo } from "@/lib/format";
import type { ActivityEntry } from "@/lib/types";

const PAGE_SIZE = 20;

// The demo's frozen "now" (2026-08-24), used for the date-range filter.
const DEMO_TODAY = "2026-08-24";
const DEMO_NOW_MS = new Date(`${DEMO_TODAY}T23:59:59Z`).getTime();
const DAY_MS = 24 * 60 * 60 * 1000;

const USERS = Array.from(new Set(activity.map((entry) => entry.user)));
const MODULES = Array.from(new Set(activity.map((entry) => entry.module)));

type DateRange = "all" | "today" | "7d" | "30d";

function inRange(entry: ActivityEntry, range: DateRange): boolean {
  if (range === "all") return true;
  if (range === "today") return entry.time.startsWith(DEMO_TODAY);
  const days = range === "7d" ? 7 : 30;
  return new Date(entry.time).getTime() >= DEMO_NOW_MS - days * DAY_MS;
}

function dayLabel(isoDay: string): string {
  if (isoDay === "2026-08-24") return "Today";
  if (isoDay === "2026-08-23") return "Yesterday";
  return formatDate(isoDay);
}

export default function ActivityPage() {
  const [search, setSearch] = useState("");
  const [user, setUser] = useState("all");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [range, setRange] = useState<DateRange>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activity.filter((entry) => {
      if (user !== "all" && entry.user !== user) return false;
      if (moduleFilter !== "all" && entry.module !== moduleFilter) return false;
      if (!inRange(entry, range)) return false;
      if (
        q &&
        !`${entry.user} ${entry.action} ${entry.target} ${entry.module}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      return true;
    });
  }, [search, user, moduleFilter, range]);

  const shown = filtered.slice(0, visible);

  const groups = useMemo(() => {
    const byDay = new Map<string, ActivityEntry[]>();
    for (const entry of shown) {
      const day = entry.time.slice(0, 10);
      const bucket = byDay.get(day);
      if (bucket) bucket.push(entry);
      else byDay.set(day, [entry]);
    }
    return Array.from(byDay.entries());
  }, [shown]);

  const resetPaging = () => setVisible(PAGE_SIZE);

  return (
    <>
      <PageHeader
        title="Activity Log"
        description="Everything that happened across your workspace, in one timeline."
      />

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              resetPaging();
            }}
            placeholder="Search activity…"
            className="pl-9"
            aria-label="Search activity"
          />
        </div>
        <Select
          value={user}
          onValueChange={(value) => {
            setUser(value ?? "all");
            resetPaging();
          }}
        >
          <SelectTrigger className="w-full md:w-44" aria-label="Filter by user">
            <SelectValue placeholder="User" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All users</SelectItem>
            {USERS.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={moduleFilter}
          onValueChange={(value) => {
            setModuleFilter(value ?? "all");
            resetPaging();
          }}
        >
          <SelectTrigger className="w-full md:w-40" aria-label="Filter by module">
            <SelectValue placeholder="Module" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All modules</SelectItem>
            {MODULES.map((mod) => (
              <SelectItem key={mod} value={mod}>
                {mod}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={range}
          onValueChange={(value) => {
            setRange(value as DateRange);
            resetPaging();
          }}
        >
          <SelectTrigger className="w-full md:w-40" aria-label="Filter by date">
            <SelectValue placeholder="Date" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All time</SelectItem>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {shown.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <History className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">No activity found</p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {groups.map(([day, entries]) => (
            <section key={day}>
              <div className="sticky top-0 z-10 -mx-1 bg-background/95 px-1 py-2 backdrop-blur">
                <h2 className="text-sm font-semibold text-muted-foreground">
                  {dayLabel(day)}
                </h2>
              </div>
              <Card className="p-0">
                <CardContent className="p-0">
                  <ul className="divide-y">
                    {entries.map((entry) => (
                      <li
                        key={entry.id}
                        className="flex items-center gap-3 px-4 py-3 md:px-6"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
                          {initials(entry.user)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm">
                            <span className="font-medium">{entry.user}</span>{" "}
                            <span className="text-muted-foreground">
                              {entry.action}
                            </span>{" "}
                            <span className="font-medium">{entry.target}</span>
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className="hidden shrink-0 sm:inline-flex"
                        >
                          {entry.module}
                        </Badge>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {timeAgo(entry.time)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </section>
          ))}
          <div className="flex flex-col items-center gap-2">
            <p className="text-xs text-muted-foreground">
              Showing {shown.length} of {filtered.length} activities
            </p>
            {visible < filtered.length ? (
              <Button
                variant="outline"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
              >
                Load more
              </Button>
            ) : null}
          </div>
        </div>
      )}
    </>
  );
}
