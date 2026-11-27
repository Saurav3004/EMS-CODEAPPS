import { ArrowDown, ArrowUp, SearchX } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { PersonAvatar } from "./person-avatar"
import type { Employee, EmployeeStatus } from "./types"

interface EmployeeTableProps {
  employees: Employee[]
  selectedIds: Set<string>
  onSelect: (id: string, selected: boolean) => void
  onSelectPage: (selected: boolean) => void
  onSortName: () => void
  nameSort: "asc" | "desc" | null
}

const statusStyles: Record<EmployeeStatus, string> = {
  Active: "border-emerald-100 bg-emerald-50 text-emerald-700",
  Onboarding: "border-violet-100 bg-violet-50 text-violet-700",
  "On leave": "border-amber-100 bg-amber-50 text-amber-700",
  Inactive: "border-border bg-muted text-muted-foreground"
}

export function EmployeeTable({
  employees,
  selectedIds,
  onSelect,
  onSelectPage,
  onSortName,
  nameSort
}: EmployeeTableProps) {
  const selectedOnPage = employees.filter((employee) =>
    selectedIds.has(employee.id)
  ).length
  const allSelected =
    employees.length > 0 && selectedOnPage === employees.length

  return (
    <Table aria-label="Recent employees" className="min-w-[880px] text-xs">
      <TableHeader className="bg-[#f7f8fa]">
        <TableRow className="hover:bg-transparent [&_th]:h-11 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground">
          <TableHead className="w-12 pl-5">
            <Checkbox
              aria-label="Select employees on this page"
              disabled={employees.length === 0}
              checked={
                allSelected
                  ? true
                  : selectedOnPage > 0
                    ? "indeterminate"
                    : false
              }
              onCheckedChange={(value) => onSelectPage(value === true)}
            />
          </TableHead>
          <TableHead
            aria-sort={
              nameSort === "asc"
                ? "ascending"
                : nameSort === "desc"
                  ? "descending"
                  : "none"
            }
          >
            <button
              onClick={onSortName}
              className="flex items-center gap-1.5 rounded-sm py-2 focus-visible:outline-2 focus-visible:outline-primary"
            >
              Employee name{" "}
              {nameSort === "desc" ? (
                <ArrowDown className="size-3" aria-hidden="true" />
              ) : (
                <ArrowUp
                  className={cn("size-3", !nameSort && "opacity-40")}
                  aria-hidden="true"
                />
              )}
            </button>
          </TableHead>
          <TableHead>Employee ID</TableHead>
          <TableHead>Department</TableHead>
          <TableHead>Job title</TableHead>
          <TableHead className="pr-5">Employment status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {employees.map((employee) => (
          <TableRow
            key={employee.id}
            data-state={selectedIds.has(employee.id) ? "selected" : undefined}
            className="h-[76px] border-border/80 hover:bg-[#fcfbff] data-[state=selected]:bg-violet-50/50"
          >
            <TableCell className="pl-5">
              <Checkbox
                aria-label={`Select ${employee.name}`}
                checked={selectedIds.has(employee.id)}
                onCheckedChange={(value) =>
                  onSelect(employee.id, value === true)
                }
              />
            </TableCell>
            <TableCell className="pr-6">
              <div className="flex items-center gap-3">
                <PersonAvatar
                  name={employee.name}
                  firstName={employee.firstName}
                  lastName={employee.lastName}
                  src={employee.avatar}
                  className="size-10"
                />
                <div>
                  <p className="text-[13px] font-semibold">{employee.name}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {employee.email}
                  </p>
                </div>
              </div>
            </TableCell>
            <TableCell className="pr-6 text-xs text-muted-foreground tabular-nums">
              {employee.id}
            </TableCell>
            <TableCell className="pr-6">
              <span className="inline-flex rounded-md border border-border bg-[#fcfcfd] px-2 py-1 text-[11px] text-muted-foreground">
                {employee.department}
              </span>
            </TableCell>
            <TableCell className="pr-6 text-xs">{employee.jobTitle}</TableCell>
            <TableCell className="pr-5">
              <Badge
                variant="outline"
                className={cn(
                  "gap-1.5 px-2 py-0.5 text-[11px] font-medium",
                  statusStyles[employee.status]
                )}
              >
                <span
                  className="size-1.5 rounded-full bg-current"
                  aria-hidden="true"
                />
                {employee.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
        {employees.length === 0 && (
          <TableRow>
            <TableCell colSpan={6} className="h-60 text-center">
              <SearchX
                className="mx-auto mb-3 size-7 text-muted-foreground"
                aria-hidden="true"
              />
              <p className="text-sm font-medium">No employees found</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Try a different name or clear your filters.
              </p>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
