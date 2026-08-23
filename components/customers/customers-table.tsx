"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Download,
  Eye,
  Mail,
  MoreHorizontal,
  Pencil,
  Phone,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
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
import { customers, customerTotals, ordersForCustomer } from "@/lib/data";
import type { Customer } from "@/lib/types";
import { formatCurrency, initials } from "@/lib/format";

const PAGE_SIZE = 10;
const STATUS_OPTIONS = ["All", "Active", "Inactive", "Lead"] as const;

type StatusFilter = (typeof STATUS_OPTIONS)[number];

interface CustomerRow extends Customer {
  orderCount: number;
  totalSpent: number;
}

export function CustomersPageActions() {
  const [open, setOpen] = React.useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const company = String(data.get("company") || "Customer");
    toast.success(`${company} added — demo only`);
    setOpen(false);
  };

  return (
    <>
      <Button
        variant="outline"
        onClick={() => toast.success("Export started — demo only")}
      >
        <Download className="h-4 w-4" />
        Export
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button>
              <Plus className="h-4 w-4" />
              Add Customer
            </Button>
          }
        />
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add Customer</DialogTitle>
            <DialogDescription>
              Create a new customer record. Fields marked required must be
              filled in.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="new-customer-name">Contact name</Label>
              <Input
                id="new-customer-name"
                name="name"
                placeholder="e.g. Fatima Noor"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-customer-company">Company</Label>
              <Input
                id="new-customer-company"
                name="company"
                placeholder="e.g. Noor Trading LLC"
                required
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
              <div className="grid gap-2">
                <Label htmlFor="new-customer-email">Email</Label>
                <Input
                  id="new-customer-email"
                  name="email"
                  type="email"
                  placeholder="name@company.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="new-customer-phone">Phone</Label>
                <Input
                  id="new-customer-phone"
                  name="phone"
                  type="tel"
                  placeholder="+971 50 000 0000"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-customer-status">Status</Label>
              <Select defaultValue="Lead">
                <SelectTrigger id="new-customer-status" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                  <SelectItem value="Lead">Lead</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancel
              </DialogClose>
              <Button type="submit">Add Customer</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function CustomersTable() {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<StatusFilter>("All");
  const [page, setPage] = React.useState(1);
  const [deleteTarget, setDeleteTarget] = React.useState<CustomerRow | null>(
    null
  );

  const rows = React.useMemo<CustomerRow[]>(
    () =>
      customers.map((c) => ({
        ...c,
        orderCount: ordersForCustomer(c.id).length,
        totalSpent: customerTotals(c.id).totalSpent,
      })),
    []
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((c) => {
      const matchesStatus = status === "All" || c.status === status;
      const matchesQuery =
        q.length === 0 ||
        c.name.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [rows, query, status]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const paged = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );
  const rangeStart = filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, filtered.length);

  const confirmDelete = () => {
    if (deleteTarget) {
      toast.success(`${deleteTarget.company} deleted — demo only`);
    }
    setDeleteTarget(null);
  };

  const actionsMenu = (customer: CustomerRow) => (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Actions for ${customer.company}`}
          />
        }
      >
        <MoreHorizontal className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem onClick={() => router.push(`/customers/${customer.id}`)}>
          <Eye className="h-4 w-4" /> View
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => toast(`Edit ${customer.company} — demo only`)}
        >
          <Pencil className="h-4 w-4" /> Edit
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={() => setDeleteTarget(customer)}
        >
          <Trash2 className="h-4 w-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name, company, or email…"
            className="pl-8"
            aria-label="Search customers"
          />
        </div>
        <div className="sm:ml-auto">
          <Select
            value={status}
            onValueChange={(value) => {
              if (value) {
                setStatus(value);
                setPage(1);
              }
            }}
          >
            <SelectTrigger
              className="w-full sm:w-36"
              aria-label="Filter by status"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((option) => (
                <SelectItem key={option} value={option}>
                  {option === "All" ? "All statuses" : option}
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
              <TableHead className="pl-4">Customer</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead className="text-right">Orders</TableHead>
              <TableHead className="text-right">Total Spent</TableHead>
              <TableHead>Status</TableHead>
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
                  No customers match your filters.
                </TableCell>
              </TableRow>
            ) : (
              paged.map((customer) => (
                <TableRow
                  key={customer.id}
                  className="cursor-pointer"
                  onClick={() => router.push(`/customers/${customer.id}`)}
                >
                  <TableCell className="pl-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {initials(customer.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <Link
                          href={`/customers/${customer.id}`}
                          className="font-medium hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {customer.name}
                        </Link>
                        <div className="text-xs text-muted-foreground">
                          {customer.company}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {customer.email}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {customer.phone}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {customer.orderCount}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCurrency(customer.totalSpent)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={customer.status} />
                  </TableCell>
                  <TableCell
                    className="pr-4 text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {actionsMenu(customer)}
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
            No customers match your filters.
          </p>
        ) : (
          paged.map((customer) => (
            <div key={customer.id} className="space-y-3 px-4 py-4">
              <div className="flex items-start justify-between gap-2">
                <Link
                  href={`/customers/${customer.id}`}
                  className="flex items-center gap-3"
                >
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="text-xs">
                      {initials(customer.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-sm font-medium">{customer.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {customer.company}
                    </div>
                  </div>
                </Link>
                <div className="flex items-center gap-1">
                  <StatusBadge status={customer.status} />
                  {actionsMenu(customer)}
                </div>
              </div>
              <div className="grid gap-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Mail className="h-4 w-4" /> {customer.email}
                </span>
                <span className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> {customer.phone}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {customer.orderCount} orders
                </span>
                <span className="font-medium tabular-nums">
                  {formatCurrency(customer.totalSpent)}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <CardFooter className="justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          Showing {rangeStart}–{rangeEnd} of {filtered.length} customers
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

      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete customer?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove{" "}
              <span className="font-medium text-foreground">
                {deleteTarget?.company}
              </span>{" "}
              and all associated records. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
