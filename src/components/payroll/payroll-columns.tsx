import type { ReactNode } from "react"
import { EmployeeIdentity } from "@/components/shared/record-display"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate, formatINR } from "@/lib/hr-format"
import type { PayrollRecord, WithEmployee } from "@/types/hr"
type Row = WithEmployee<PayrollRecord>
import type { ColumnDef } from "@tanstack/react-table"
export function createPayrollColumns(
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
          { accessorKey: "employeeId", header: "Employee ID" }
        ]
      : []),
    {
      accessorKey: "payPeriodStart",
      header: "Pay Period",
      cell: ({ row }) => (
        <span>
          {formatDate(row.original.payPeriodStart)}
          <br />
          <span className="text-muted-foreground">
            {formatDate(row.original.payPeriodEnd)}
          </span>
        </span>
      )
    },
    ...(
      [
        "basicPay",
        "allowances",
        "bonus",
        "grossPay",
        "totalDeductions",
        "netPay"
      ] as const
    ).map((key, index) => ({
      accessorKey: key,
      header: [
        "Basic Pay",
        "Allowances",
        "Bonus",
        "Gross Pay",
        "Deductions",
        "Net Pay"
      ][index],
      cell: ({ row }: { row: { original: Row } }) => (
        <span className={key === "netPay" ? "font-semibold" : ""}>
          {formatINR(row.original[key])}
        </span>
      )
    })),
    {
      accessorKey: "paymentStatus",
      header: "Payment Status",
      cell: ({ row }) => <StatusBadge status={row.original.paymentStatus} />
    },
    {
      accessorKey: "paymentDate",
      header: "Payment Date",
      cell: ({ row }) => formatDate(row.original.paymentDate)
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      cell: ({ row }) => renderActions(row.original)
    }
  ]
}
