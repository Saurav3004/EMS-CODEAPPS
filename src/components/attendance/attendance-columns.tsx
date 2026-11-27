import type { ReactNode } from "react"
import { EmployeeIdentity } from "@/components/shared/record-display"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate, formatTime } from "@/lib/hr-format"
import type { AttendanceRecord, WithEmployee } from "@/types/hr"
type Row = WithEmployee<AttendanceRecord>
import type { ColumnDef } from "@tanstack/react-table"
export function createAttendanceColumns(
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
    {
      accessorKey: "attendanceDate",
      header: "Attendance Date",
      cell: ({ row }) => formatDate(row.original.attendanceDate)
    },
    {
      accessorKey: "checkInAt",
      header: "Check-in",
      cell: ({ row }) =>
        formatTime(
          row.original.checkInAt,
          row.original.timeZoneAtCheckIn ?? row.original.employee.workTimeZone
        )
    },
    {
      accessorKey: "checkOutAt",
      header: "Check-out",
      cell: ({ row }) =>
        formatTime(
          row.original.checkOutAt,
          row.original.timeZoneAtCheckIn ?? row.original.employee.workTimeZone
        )
    },
    {
      accessorKey: "timeZoneAtCheckIn",
      header: "Time Zone",
      cell: ({ row }) => row.original.timeZoneAtCheckIn ?? "—"
    },
    {
      accessorKey: "status",
      header: "Attendance Status",
      cell: ({ row }) => <StatusBadge status={row.original.status} />
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      cell: ({ row }) => renderActions(row.original)
    }
  ]
}
