"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  AlertTriangle,
  CalendarDays,
  CircleCheck,
  CircleDot,
  Eye,
  Link2,
  MoreHorizontal,
  Plus,
  Search,
} from "lucide-react";
import { employees, tasks as initialTasks } from "@/lib/data";
import type { Task, TaskPriority, TaskStatus } from "@/lib/types";
import { formatDateShort, initials } from "@/lib/format";
import { cn } from "@/lib/utils";
import { PriorityBadge, StatusBadge } from "@/components/status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DEMO_TODAY = "2026-08-24";
const COLUMNS: TaskStatus[] = ["To Do", "In Progress", "Review", "Completed"];
const PRIORITIES: TaskPriority[] = ["Low", "Medium", "High", "Urgent"];
const LIST_PAGE_SIZE = 10;

const isOverdue = (task: Task) =>
  task.dueDate < DEMO_TODAY && task.status !== "Completed";

export function NewTaskDialog() {
  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [assigneeId, setAssigneeId] = React.useState("");
  const [priority, setPriority] = React.useState("");
  const [dueDate, setDueDate] = React.useState("");

  const handleCreate = () => {
    toast.success(
      title.trim()
        ? `Task “${title.trim()}” created — demo only`
        : "Task created — demo only"
    );
    setOpen(false);
    setTitle("");
    setAssigneeId("");
    setPriority("");
    setDueDate("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>
        <Plus className="h-4 w-4" />
        New Task
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>New Task</DialogTitle>
          <DialogDescription>
            Assign a task to a team member. This is a demo — nothing is saved.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="task-title">Title</Label>
            <Input
              id="task-title"
              placeholder="e.g. Follow up with customer"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="task-assignee">Assignee</Label>
            <Select
              value={assigneeId}
              onValueChange={(v) => setAssigneeId(v ?? "")}
            >
              <SelectTrigger id="task-assignee" className="w-full">
                <SelectValue placeholder="Select a team member" />
              </SelectTrigger>
              <SelectContent>
                {employees.map((e) => (
                  <SelectItem key={e.id} value={e.id}>
                    {e.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="task-priority">Priority</Label>
            <Select
              value={priority}
              onValueChange={(v) => setPriority(v ?? "")}
            >
              <SelectTrigger id="task-priority" className="w-full">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                {PRIORITIES.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="task-due">Due date</Label>
            <Input
              id="task-due"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleCreate}>Create Task</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function BoardCard({
  task,
  onMove,
}: {
  task: Task;
  onMove: (id: string, status: TaskStatus) => void;
}) {
  const overdue = isOverdue(task);
  return (
    <Card size="sm">
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium leading-snug">{task.title}</p>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="-mr-1 -mt-1 h-7 w-7 shrink-0"
                  aria-label={`Move ${task.title}`}
                />
              }
            >
              <MoreHorizontal className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Move to…</DropdownMenuLabel>
              {COLUMNS.filter((c) => c !== task.status).map((c) => (
                <DropdownMenuItem key={c} onClick={() => onMove(task.id, c)}>
                  {c}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <PriorityBadge priority={task.priority} />
          {task.related ? (
            <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-border bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground">
              <Link2 className="h-3 w-3 shrink-0" aria-hidden />
              <span className="truncate">{task.related}</span>
            </span>
          ) : null}
        </div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span
            className={cn(
              "inline-flex items-center gap-1",
              overdue
                ? "font-medium text-red-600 dark:text-red-400"
                : "text-muted-foreground"
            )}
          >
            <CalendarDays className="h-3.5 w-3.5" aria-hidden />
            {formatDateShort(task.dueDate)}
          </span>
          <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
            <Avatar className="h-5 w-5">
              <AvatarFallback className="text-[10px]">
                {initials(task.assigneeName)}
              </AvatarFallback>
            </Avatar>
            <span className="truncate">{task.assigneeName}</span>
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export function TasksBoard() {
  const [tasks, setTasks] = React.useState<Task[]>(initialTasks);
  const [search, setSearch] = React.useState("");
  const [priority, setPriority] = React.useState("All");
  const [assignee, setAssignee] = React.useState("All");
  const [selected, setSelected] = React.useState<string[]>([]);
  const [page, setPage] = React.useState(1);

  const moveTask = (id: string, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
    toast.success(`Task moved to ${status}`);
  };

  const openCount = tasks.filter(
    (t) => t.status === "To Do" || t.status === "In Progress"
  ).length;
  const reviewCount = tasks.filter((t) => t.status === "Review").length;
  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const overdueCount = tasks.filter(isOverdue).length;

  const summary = [
    {
      label: "Open",
      value: openCount,
      icon: CircleDot,
      iconClass: "text-muted-foreground",
      iconBg: "bg-muted",
    },
    {
      label: "In Review",
      value: reviewCount,
      icon: Eye,
      iconClass: "text-muted-foreground",
      iconBg: "bg-muted",
    },
    {
      label: "Completed",
      value: completedCount,
      icon: CircleCheck,
      iconClass: "text-muted-foreground",
      iconBg: "bg-muted",
    },
    {
      label: "Overdue",
      value: overdueCount,
      icon: AlertTriangle,
      iconClass: "text-red-600 dark:text-red-400",
      iconBg: "bg-red-500/10",
    },
  ];

  const assignees = React.useMemo(() => {
    const names = new Set(initialTasks.map((t) => t.assigneeName));
    return [...names].sort();
  }, []);

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return tasks.filter((t) => {
      if (priority !== "All" && t.priority !== priority) return false;
      if (assignee !== "All" && t.assigneeName !== assignee) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        (t.related?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [tasks, search, priority, assignee]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / LIST_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filtered.slice(
    (currentPage - 1) * LIST_PAGE_SIZE,
    currentPage * LIST_PAGE_SIZE
  );
  const from = filtered.length === 0 ? 0 : (currentPage - 1) * LIST_PAGE_SIZE + 1;
  const to = Math.min(currentPage * LIST_PAGE_SIZE, filtered.length);

  const allPageSelected =
    pageRows.length > 0 && pageRows.every((t) => selected.includes(t.id));

  const toggleAll = () => {
    setSelected((prev) =>
      allPageSelected
        ? prev.filter((id) => !pageRows.some((t) => t.id === id))
        : [...new Set([...prev, ...pageRows.map((t) => t.id)])]
    );
  };

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl tabular-nums">
                {stat.value}
              </CardTitle>
              <CardAction>
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg",
                    stat.iconBg
                  )}
                >
                  <stat.icon
                    className={cn("h-4 w-4", stat.iconClass)}
                    aria-hidden
                  />
                </div>
              </CardAction>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="board">
        <TabsList>
          <TabsTrigger value="board">Board</TabsTrigger>
          <TabsTrigger value="list">List</TabsTrigger>
        </TabsList>

        <TabsContent value="board" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {COLUMNS.map((column) => {
              const columnTasks = tasks.filter((t) => t.status === column);
              return (
                <div
                  key={column}
                  className="flex flex-col gap-3 rounded-xl bg-muted/40 p-3"
                >
                  <div className="flex items-center justify-between px-1">
                    <h2 className="text-sm font-medium">{column}</h2>
                    <Badge variant="secondary" className="tabular-nums">
                      {columnTasks.length}
                    </Badge>
                  </div>
                  <div className="flex flex-col gap-3">
                    {columnTasks.length === 0 ? (
                      <p className="rounded-lg border border-dashed border-border px-3 py-6 text-center text-xs text-muted-foreground">
                        No tasks
                      </p>
                    ) : (
                      columnTasks.map((task) => (
                        <BoardCard key={task.id} task={task} onMove={moveTask} />
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="list" className="mt-4 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search tasks…"
                className="pl-8"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <Select
              value={priority}
              onValueChange={(v) => {
                setPriority(v ?? "All");
                setPage(1);
              }}
            >
              <SelectTrigger
                className="w-full sm:w-40"
                aria-label="Filter by priority"
              >
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All priorities</SelectItem>
                {PRIORITIES.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={assignee}
              onValueChange={(v) => {
                setAssignee(v ?? "All");
                setPage(1);
              }}
            >
              <SelectTrigger
                className="w-full sm:w-48"
                aria-label="Filter by assignee"
              >
                <SelectValue placeholder="Assignee" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All assignees</SelectItem>
                {assignees.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Card className="py-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">
                      <Checkbox
                        checked={allPageSelected}
                        onCheckedChange={toggleAll}
                        aria-label="Select all tasks on this page"
                      />
                    </TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Assignee</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Related</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pageRows.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        className="py-10 text-center text-muted-foreground"
                      >
                        No tasks match your filters.
                      </TableCell>
                    </TableRow>
                  ) : (
                    pageRows.map((task) => (
                      <TableRow
                        key={task.id}
                        data-state={
                          selected.includes(task.id) ? "selected" : undefined
                        }
                      >
                        <TableCell>
                          <Checkbox
                            checked={selected.includes(task.id)}
                            onCheckedChange={() => toggleOne(task.id)}
                            aria-label={`Select ${task.title}`}
                          />
                        </TableCell>
                        <TableCell className="max-w-72">
                          <p className="truncate font-medium">{task.title}</p>
                          <p className="font-mono text-xs text-muted-foreground">
                            {task.id}
                          </p>
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={task.status} />
                        </TableCell>
                        <TableCell>
                          <PriorityBadge priority={task.priority} />
                        </TableCell>
                        <TableCell>
                          <span className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-[10px]">
                                {initials(task.assigneeName)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="whitespace-nowrap">
                              {task.assigneeName}
                            </span>
                          </span>
                        </TableCell>
                        <TableCell
                          className={cn(
                            "whitespace-nowrap text-muted-foreground",
                            isOverdue(task) &&
                              "font-medium text-red-600 dark:text-red-400"
                          )}
                        >
                          {formatDateShort(task.dueDate)}
                        </TableCell>
                        <TableCell className="max-w-52">
                          {task.related ? (
                            <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-border bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground">
                              <Link2 className="h-3 w-3 shrink-0" aria-hidden />
                              <span className="truncate">{task.related}</span>
                            </span>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>

          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              Showing {from}–{to} of {filtered.length} tasks
              {selected.length > 0 ? ` · ${selected.length} selected` : ""}
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
