import type { ReactNode } from "react"
import { EmployeeIdentity } from "@/components/shared/record-display"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate, leaveDays } from "@/lib/hr-format"
import type { LeaveRequest, WithEmployee } from "@/types/hr"
type Row = WithEmployee<LeaveRequest>
import type { ColumnDef } from "@tanstack/react-table"
export function createLeaveColumns(
  admin: boolean,
  renderActions: (record: Row) => ReactNode
): ColumnDef<Row>[] {
  return [
    ...(admin
      ? [
          {
            id: "employee",
            header: "Employee",
            accessorFn: (row: Row) => row.employee.name,
            cell: ({ row }: { row: { original: Row } }) => (
              <EmployeeIdentity employee={row.original.employee} />
            )
          },
          { accessorKey: "employeeId", header: "Employee ID" },
          {
            id: "department",
            header: "Department",
            accessorFn: (row: Row) => row.employee.department
          }
        ]
      : []),
    { accessorKey: "leaveType", header: "Leave Type" },
    {
      accessorKey: "startDate",
      header: "Start Date",
      cell: ({ row }) => formatDate(row.original.startDate)
    },
    {
      accessorKey: "endDate",
      header: "End Date",
      cell: ({ row }) => formatDate(row.original.endDate)
    },
    {
      id: "days",
      header: "Total Days",
      accessorFn: (row) => leaveDays(row.startDate, row.endDate)
    },
    {
      accessorKey: "submittedOn",
      header: "Submitted On",
      cell: ({ row }) => formatDate(row.original.submittedOn)
    },
    {
      accessorKey: "requestStatus",
      header: "Request Status",
      cell: ({ row }) => <StatusBadge status={row.original.requestStatus} />
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      cell: ({ row }) => renderActions(row.original)
    }
  ]
}
