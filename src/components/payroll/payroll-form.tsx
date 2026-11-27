import { useState } from "react"
import { addMonths, endOfMonth, format, parseISO, startOfMonth } from "date-fns"
import { toast } from "sonner"
import { Input } from "@/components/ui/input"
import { FormDialog, FormField } from "@/components/shared/module-dialog"
import { FilterSelect } from "@/components/shared/filter-controls"
import { formatINR, mockToday } from "@/lib/hr-format"
import {
  payrollRepository,
  payrollTotals,
  validatePayroll
} from "@/services/hr-repository"
import { paymentStatuses } from "@/types/hr"
import type { PayrollInput, PayrollRecord, PaymentStatus } from "@/types/hr"
import type { DirectoryEmployee } from "@/components/employees/types"
export function PayrollForm({
  record,
  employees,
  onClose,
  onSaved
}: {
  record?: PayrollRecord
  employees: DirectoryEmployee[]
  onClose: () => void
  onSaved: (record: PayrollRecord) => void
}) {
  const nextMonth = addMonths(parseISO(mockToday()), 1)
  const [values, setValues] = useState<PayrollInput>(
    () =>
      record ?? {
        employeeId: "",
        payPeriodStart: format(startOfMonth(nextMonth), "yyyy-MM-dd"),
        payPeriodEnd: format(endOfMonth(nextMonth), "yyyy-MM-dd"),
        basicPay: 52000,
        allowances: 6500,
        bonus: 0,
        totalDeductions: 3200,
        paymentStatus: "Pending",
        paymentDate: null
      }
  )
  const [errors, setErrors] = useState<Record<string, string>>({})
  const totals = payrollTotals(values)
  function submit() {
    const validation = validatePayroll(values, record?.id)
    setErrors(validation)
    if (Object.keys(validation).length) return
    try {
      const saved = payrollRepository.save(values, record?.id)
      toast.success("Payroll record saved.")
      onSaved(saved)
    } catch (error) {
      setErrors({ form: (error as Error).message })
    }
  }
  const moneyFields = [
    { key: "basicPay", label: "Basic Pay" },
    { key: "allowances", label: "Allowances" },
    { key: "bonus", label: "Bonus" },
    { key: "totalDeductions", label: "Total Deductions" }
  ] as const
  return (
    <FormDialog
      title={record ? "Edit payroll" : "Add payroll record"}
      description="Enter earnings and deductions in INR. Gross and net pay are calculated automatically."
      onClose={onClose}
      onSubmit={submit}
      saveLabel="Save payroll"
      errors={errors}
    >
      <div className="sm:col-span-2">
        <FormField name="employeeId" label="Employee" error={errors.employeeId}>
          <FilterSelect
            label="Payroll employee"
            value={values.employeeId || "choose"}
            options={[
              { value: "choose", label: "Select an employee" },
              ...employees.map((employee) => ({
                value: employee.id,
                label: `${employee.name} · ${employee.id}`
              }))
            ]}
            onChange={(employeeId) =>
              setValues((previous) => ({
                ...previous,
                employeeId: employeeId === "choose" ? "" : employeeId
              }))
            }
          />
        </FormField>
      </div>
      {(["payPeriodStart", "payPeriodEnd"] as const).map((key) => (
        <FormField
          key={key}
          name={key}
          label={
            key === "payPeriodStart" ? "Pay Period Start" : "Pay Period End"
          }
          error={errors[key]}
        >
          <Input
            id={`field-${key}`}
            type="date"
            value={values[key]}
            aria-invalid={!!errors[key]}
            onChange={(event) =>
              setValues((previous) => ({
                ...previous,
                [key]: event.target.value
              }))
            }
          />
        </FormField>
      ))}
      {moneyFields.map(({ key, label }) => (
        <FormField key={key} name={key} label={label} error={errors[key]}>
          <Input
            id={`field-${key}`}
            type="number"
            min="0"
            step="0.01"
            value={Number.isFinite(values[key]) ? values[key] : ""}
            aria-invalid={!!errors[key]}
            aria-describedby={errors[key] ? `error-${key}` : undefined}
            onChange={(event) =>
              setValues((previous) => ({
                ...previous,
                [key]:
                  event.target.value === "" ? NaN : Number(event.target.value)
              }))
            }
          />
        </FormField>
      ))}
      <FormField
        name="paymentStatus"
        label="Payment Status"
        error={errors.paymentStatus}
      >
        <FilterSelect
          label="Payment status"
          value={values.paymentStatus}
          options={paymentStatuses.map((value) => ({ value, label: value }))}
          onChange={(value) =>
            setValues((previous) => ({
              ...previous,
              paymentStatus: value as PaymentStatus,
              paymentDate:
                value === "Paid" ? previous.paymentDate || mockToday() : null
            }))
          }
        />
      </FormField>
      <FormField
        name="paymentDate"
        label="Payment Date"
        error={errors.paymentDate}
        required={values.paymentStatus === "Paid"}
      >
        <Input
          id="field-paymentDate"
          type="date"
          value={values.paymentDate ?? ""}
          disabled={values.paymentStatus !== "Paid"}
          aria-invalid={!!errors.paymentDate}
          onChange={(event) =>
            setValues((previous) => ({
              ...previous,
              paymentDate: event.target.value || null
            }))
          }
        />
      </FormField>
      <div className="grid grid-cols-2 gap-4 rounded-xl border border-violet-100 bg-violet-50/40 p-4 sm:col-span-2">
        <div>
          <p className="text-xs text-muted-foreground">Gross Pay</p>
          <p className="mt-1 text-lg font-semibold" data-calculation="gross">
            {formatINR(Number.isFinite(totals.grossPay) ? totals.grossPay : 0)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Net Pay</p>
          <p className="mt-1 text-lg font-semibold" data-calculation="net">
            {formatINR(Number.isFinite(totals.netPay) ? totals.netPay : 0)}
          </p>
        </div>
      </div>
    </FormDialog>
  )
}
