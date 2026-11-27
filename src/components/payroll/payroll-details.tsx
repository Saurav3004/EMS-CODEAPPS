import { Button } from "@/components/ui/button"
import { DetailsDialog } from "@/components/shared/module-dialog"
import {
  DetailFields,
  EmployeeIdentity
} from "@/components/shared/record-display"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate, formatINR } from "@/lib/hr-format"
import type { PayrollRecord, WithEmployee } from "@/types/hr"
export function PayrollDetails({
  record,
  payslip,
  onClose,
  onEdit
}: {
  record: WithEmployee<PayrollRecord>
  payslip: boolean
  onClose: () => void
  onEdit?: () => void
}) {
  return (
    <DetailsDialog
      title={payslip ? "Mock payslip information" : "Payroll details"}
      description={`${record.id} · ${formatDate(record.payPeriodStart)} – ${formatDate(record.payPeriodEnd)}`}
      onClose={onClose}
      action={onEdit && <Button onClick={onEdit}>Edit payroll</Button>}
    >
      <EmployeeIdentity employee={record.employee} />
      <DetailFields
        fields={[
          { label: "Employee ID", value: record.employeeId },
          { label: "Department", value: record.employee.department },
          { label: "Basic Pay", value: formatINR(record.basicPay) },
          { label: "Allowances", value: formatINR(record.allowances) },
          { label: "Bonus", value: formatINR(record.bonus) },
          { label: "Gross Pay", value: formatINR(record.grossPay) },
          {
            label: "Total Deductions",
            value: formatINR(record.totalDeductions)
          },
          { label: "Net Pay", value: formatINR(record.netPay) },
          {
            label: "Payment Status",
            value: <StatusBadge status={record.paymentStatus} />
          },
          {
            label: "Payment Date",
            value: record.paymentDate
              ? formatDate(record.paymentDate)
              : "Awaiting payment"
          }
        ]}
      />
      <div className="rounded-xl border bg-muted/40 p-4">
        <h3 className="text-xs font-semibold">Payslip PDF</h3>
        {record.payslipPdf ? (
          <a
            href={record.payslipPdf}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-xs text-primary underline"
          >
            View available PDF
          </a>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            No PDF file is supplied for this sample record. Payslip information
            is shown above.
          </p>
        )}
      </div>
    </DetailsDialog>
  )
}
