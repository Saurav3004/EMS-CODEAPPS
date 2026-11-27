import { format, parseISO } from "date-fns"
import type { ColumnDef } from "@tanstack/react-table"
import { PersonAvatar } from "@/components/dashboard/person-avatar"
import { EmployeeActions, type EmployeeActionProps } from "./employee-actions"
import { EmployeeStatusBadge } from "./employee-status"
import type { DirectoryEmployee } from "./types"

export function createEmployeeColumns(
  actions: EmployeeActionProps
): ColumnDef<DirectoryEmployee>[] {
  return [
    {
      accessorKey: "name",
      header: "Employee",
      enableGlobalFilter: true,
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <PersonAvatar
            name={row.original.name}
            firstName={row.original.firstName}
            lastName={row.original.lastName}
            src={row.original.avatar}
            className="size-9"
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold">{row.original.name}</p>
            <p
              className="mt-1 max-w-[190px] truncate text-[10px] text-muted-foreground"
              title={row.original.email}
            >
              {row.original.email}
            </p>
          </div>
        </div>
      )
    },
    {
      accessorKey: "id",
      header: "Employee ID",
      enableGlobalFilter: false,
      cell: ({ row }) => (
        <span className="text-muted-foreground tabular-nums">
          {row.original.id}
        </span>
      )
    },
    {
      accessorKey: "department",
      header: "Department",
      enableGlobalFilter: false,
      filterFn: "equalsString",
      cell: ({ row }) => (
        <span className="rounded-md border bg-[#fcfcfd] px-2 py-1 text-[10px] text-muted-foreground">
          {row.original.department}
        </span>
      )
    },
    {
      accessorKey: "jobTitle",
      header: "Job Title",
      enableGlobalFilter: false,
      cell: ({ row }) => (
        <span className="block max-w-[145px] whitespace-normal leading-5">
          {row.original.jobTitle}
        </span>
      )
    },
    {
      accessorKey: "employmentType",
      header: "Employment Type",
      enableGlobalFilter: false,
      filterFn: "equalsString"
    },
    {
      accessorKey: "status",
      header: "Status",
      enableGlobalFilter: false,
      filterFn: "equalsString",
      cell: ({ row }) => <EmployeeStatusBadge status={row.original.status} />
    },
    {
      accessorKey: "joinedAt",
      header: "Joining Date",
      enableGlobalFilter: false,
      cell: ({ row }) => (
        <time
          dateTime={row.original.joinedAt}
          className="text-muted-foreground"
        >
          {format(parseISO(row.original.joinedAt), "dd MMM yyyy")}
        </time>
      )
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      enableGlobalFilter: false,
      cell: ({ row }) => (
        <EmployeeActions employee={row.original} {...actions} />
      )
    }
  ]
}
