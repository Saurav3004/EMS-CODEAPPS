import type { ReactNode } from "react"
import {
  EmployeeIdentity,
  RecordCard
} from "@/components/shared/record-display"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate, formatINR } from "@/lib/hr-format"
import type { PayrollRecord, WithEmployee } from "@/types/hr"
type Row = WithEmployee<PayrollRecord>
export function PayrollRecordCard({
  record,
  admin,
  actions
}: {
  record: Row
  admin: boolean
  actions: ReactNode
}) {
  return (
    <RecordCard
      title={
        admin ? (
          <EmployeeIdentity employee={record.employee} />
        ) : (
          <h3 className="text-sm font-semibold">
            {formatDate(record.payPeriodStart)} –{" "}
            {formatDate(record.payPeriodEnd)}
          </h3>
        )
      }
      status={<StatusBadge status={record.paymentStatus} />}
      actions={actions}
      fields={[
        ...(admin
          ? [
              { label: "Employee ID", value: record.employeeId },
              { label: "Department", value: record.employee.department }
            ]
          : []),
        { label: "Basic Pay", value: formatINR(record.basicPay) },
        { label: "Allowances", value: formatINR(record.allowances) },
        { label: "Bonus", value: formatINR(record.bonus) },
        { label: "Gross Pay", value: formatINR(record.grossPay) },
        { label: "Deductions", value: formatINR(record.totalDeductions) },
        { label: "Net Pay", value: formatINR(record.netPay) },
        {
          label: "Pay Period",
          value: `${formatDate(record.payPeriodStart)} – ${formatDate(record.payPeriodEnd)}`
        },
        { label: "Payment Date", value: formatDate(record.paymentDate) }
      ]}
    />
  )
}
