"use client";

import * as React from "react";
import {
  Mail,
  MoreHorizontal,
  Pencil,
  Phone,
  Search,
  UserPlus,
  UserX,
} from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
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
import { StatusBadge } from "@/components/status-badge";
import { employees } from "@/lib/data";
import type { Employee, EmployeeRole } from "@/lib/types";
import { initials } from "@/lib/format";

const PAGE_SIZE = 10;
const ROLES: EmployeeRole[] = ["Admin", "Manager", "Employee", "Viewer"];
const ALL_ROLES = "All Roles";
const ALL_DEPARTMENTS = "All Departments";

function RoleBadge({ role }: { role: EmployeeRole }) {
  switch (role) {
    case "Admin":
      return <Badge>Admin</Badge>;
    case "Manager":
      return <Badge variant="secondary">Manager</Badge>;
    case "Viewer":
      return (
        <Badge variant="outline" className="text-muted-foreground">
          Viewer
        </Badge>
      );
    default:
      return <Badge variant="outline">Employee</Badge>;
  }
}

export function EmployeesPageActions() {
  const [open, setOpen] = React.useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "the new employee");
    toast.success(`Invitation sent to ${email} — demo only`);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button>
            <UserPlus className="h-4 w-4" />
            Invite Employee
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Invite Employee</DialogTitle>
          <DialogDescription>
            Send a workspace invitation. They will receive an email with setup
            instructions.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="invite-name">Full name</Label>
            <Input
              id="invite-name"
              name="name"
              placeholder="e.g. Layla Mansour"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="invite-email">Email</Label>
            <Input
              id="invite-email"
              name="email"
              type="email"
              placeholder="name@bizflow.demo"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="invite-role">Role</Label>
            <Select defaultValue="Employee">
              <SelectTrigger id="invite-role" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ROLES.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Cancel
            </DialogClose>
            <Button type="submit">Send Invite</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function EmployeesTable() {
  const [query, setQuery] = React.useState("");
  const [role, setRole] = React.useState<string>(ALL_ROLES);
  const [department, setDepartment] = React.useState<string>(ALL_DEPARTMENTS);
  const [page, setPage] = React.useState(1);

  const departments = React.useMemo(
    () => Array.from(new Set(employees.map((e) => e.department))).sort(),
    []
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return employees.filter((e) => {
      const matchesRole = role === ALL_ROLES || e.role === role;
      const matchesDepartment =
        department === ALL_DEPARTMENTS || e.department === department;
      const matchesQuery =
        q.length === 0 ||
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q);
      return matchesRole && matchesDepartment && matchesQuery;
    });
  }, [query, role, department]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const paged = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );
  const rangeStart =
    filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, filtered.length);

  const actionsMenu = (employee: Employee) => (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Actions for ${employee.name}`}
          />
        }
      >
        <MoreHorizontal className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem
          onClick={() => toast(`Edit ${employee.name} — demo only`)}
        >
          <Pencil className="h-4 w-4" /> Edit
        </DropdownMenuItem>
        <DropdownMenuItem
          variant="destructive"
          onClick={() => toast(`${employee.name} deactivated — demo only`)}
        >
          <UserX className="h-4 w-4" /> Deactivate
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-sm">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name or email…"
            className="pl-8"
            aria-label="Search employees"
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:ml-auto">
          <Select
            value={role}
            onValueChange={(value) => {
              if (value) {
                setRole(value);
                setPage(1);
              }
            }}
          >
            <SelectTrigger className="w-full sm:w-36" aria-label="Filter by role">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_ROLES}>{ALL_ROLES}</SelectItem>
              {ROLES.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={department}
            onValueChange={(value) => {
              if (value) {
                setDepartment(value);
                setPage(1);
              }
            }}
          >
            <SelectTrigger
              className="w-full sm:w-44"
              aria-label="Filter by department"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_DEPARTMENTS}>{ALL_DEPARTMENTS}</SelectItem>
              {departments.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>

      {/* Desktop table */}
      <div className="hidden border-t md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Employee</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Active</TableHead>
              <TableHead className="w-12 pr-4">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paged.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-24 text-center text-muted-foreground"
                >
                  No employees match your filters.
                </TableCell>
              </TableRow>
            ) : (
              paged.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell className="pl-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {initials(employee.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{employee.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {employee.email}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <RoleBadge role={employee.role} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {employee.department}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {employee.phone}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={employee.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {employee.lastActive}
                  </TableCell>
                  <TableCell className="pr-4 text-right">
                    {actionsMenu(employee)}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile stacked cards */}
      <div className="divide-y border-t md:hidden">
        {paged.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">
            No employees match your filters.
          </p>
        ) : (
          paged.map((employee) => (
            <div key={employee.id} className="space-y-3 px-4 py-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="text-xs">
                      {initials(employee.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-sm font-medium">{employee.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {employee.department}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <RoleBadge role={employee.role} />
                  {actionsMenu(employee)}
                </div>
              </div>
              <div className="grid gap-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Mail className="h-4 w-4" /> {employee.email}
                </span>
                <span className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> {employee.phone}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <StatusBadge status={employee.status} />
                <span className="text-muted-foreground">
                  Active {employee.lastActive.toLowerCase()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <CardFooter className="justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          Showing {rangeStart}–{rangeEnd} of {filtered.length} employees
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage <= 1}
            onClick={() => setPage(currentPage - 1)}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage >= pageCount}
            onClick={() => setPage(currentPage + 1)}
          >
            Next
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
