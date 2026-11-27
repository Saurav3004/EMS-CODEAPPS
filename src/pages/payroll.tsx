import { createPayrollColumns } from "@/components/payroll/payroll-columns"
import { PayrollRecordCard } from "@/components/payroll/payroll-record-card"
import { useCallback, useMemo, useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ModulePage } from "@/components/shared/module-page"
import { SummaryCards } from "@/components/shared/summary-cards"
import { ModuleTable } from "@/components/shared/module-table"
import { FilterBar, FilterSelect } from "@/components/shared/filter-controls"
import { RecordActions } from "@/components/shared/record-actions"
import { PayrollForm } from "@/components/payroll/payroll-form"
import { PayrollDetails } from "@/components/payroll/payroll-details"
import { useHRRecords } from "@/hooks/use-hr-records"
import { formatDate, formatINR } from "@/lib/hr-format"
import { paymentStatuses } from "@/types/hr"
import type { PayrollRecord, WithEmployee } from "@/types/hr"
type Row = WithEmployee<PayrollRecord>
export default function PayrollPage() {
  const { user, payroll, employees } = useHRRecords(),
    admin = user.role === "Admin"
  const latest = [...payroll].sort((a, b) =>
    b.payPeriodStart.localeCompare(a.payPeriodStart)
  )[0]
  const [period, setPeriod] = useState(
      admin && latest
        ? `${latest.payPeriodStart}|${latest.payPeriodEnd}`
        : "all"
    ),
    [search, setSearch] = useState(""),
    [department, setDepartment] = useState("all"),
    [status, setStatus] = useState("all")
  const [dialog, setDialog] = useState<{
    kind: "add" | "view" | "edit" | "payslip"
    id?: string
  } | null>(null)
  const open = useCallback(
    (kind: "add" | "view" | "edit" | "payslip", id?: string) =>
      setDialog({ kind, id }),
    []
  )
  const data = useMemo(
    () =>
      payroll.flatMap((record) => {
        const employee = employees.find((item) => item.id === record.employeeId)
        return employee ? [{ ...record, employee }] : []
      }),
    [payroll, employees]
  )
  const filtered = useMemo(
    () =>
      data.filter(
        (record) =>
          (period === "all" ||
            `${record.payPeriodStart}|${record.payPeriodEnd}` === period) &&
          (department === "all" || record.employee.department === department) &&
          (status === "all" || record.paymentStatus === status) &&
          (!admin ||
            [
              record.employee.name,
              record.employeeId,
              record.employee.email
            ].some((value) =>
              value.toLowerCase().includes(search.trim().toLowerCase())
            ))
      ),
    [data, period, department, status, admin, search]
  )
  const periodRecords = data.filter(
    (record) =>
      period === "all" ||
      `${record.payPeriodStart}|${record.payPeriodEnd}` === period
  )
  const items = admin
    ? [
        {
          label: "Total Gross Payroll",
          value: formatINR(
            periodRecords.reduce((sum, record) => sum + record.grossPay, 0)
          ).replace(/\.00$/, "")
        },
        {
          label: "Total Net Payroll",
          value: formatINR(
            periodRecords.reduce((sum, record) => sum + record.netPay, 0)
          ).replace(/\.00$/, "")
        },
        {
          label: "Paid",
          value: periodRecords.filter(
            (record) => record.paymentStatus === "Paid"
          ).length
        },
        {
          label: "Pending",
          value: periodRecords.filter(
            (record) => record.paymentStatus === "Pending"
          ).length
        }
      ]
    : [
        {
          label: "Latest Net Salary",
          value: latest ? formatINR(latest.netPay) : "—"
        },
        { label: "Latest Payment Status", value: latest?.paymentStatus ?? "—" },
        {
          label: "Current Pay Period",
          value: latest ? formatDate(latest.payPeriodStart) : "—",
          detail: latest
            ? `Through ${formatDate(latest.payPeriodEnd)}`
            : undefined
        },
        {
          label: "Payment Date",
          value: latest?.paymentDate
            ? formatDate(latest.paymentDate)
            : "Awaiting payment"
        }
      ]
  const actions = useCallback(
    (record: Row) => (
      <RecordActions
        label={record.id}
        actions={[
          { label: "View Details", onSelect: () => open("view", record.id) },
          {
            label: "View Payslip",
            disabled: record.paymentStatus !== "Paid",
            onSelect: () => open("payslip", record.id)
          },
          ...(admin
            ? [
                {
                  label: "Edit Payroll",
                  onSelect: () => open("edit", record.id)
                }
              ]
            : [])
        ]}
      />
    ),
    [admin, open]
  )
  const columns = useMemo(
    () => createPayrollColumns(admin, actions),
    [admin, actions]
  )
  const periods = [
    ...new Set(
      payroll.map((record) => `${record.payPeriodStart}|${record.payPeriodEnd}`)
    )
  ]
    .sort()
    .reverse()
  const clear = () => {
    setSearch("")
    setPeriod("all")
    setDepartment("all")
    setStatus("all")
  }
  const selected = data.find((record) => record.id === dialog?.id)
  return (
    <ModulePage
      title={admin ? "Payroll" : "My Payroll"}
      description={
        admin
          ? "Manage pay periods, earnings, and payments with clarity."
          : "Your salary, payment history, and payslip information."
      }
      action={
        admin && (
          <Button className="h-10 rounded-lg" onClick={() => open("add")}>
            <Plus aria-hidden="true" />
            Add payroll record
          </Button>
        )
      }
    >
      <SummaryCards items={items} label="Payroll overview" />
      <ModuleTable
        title={admin ? "Payroll records" : "My payroll history"}
        data={filtered}
        columns={columns}
        initialSorting={[{ id: "payPeriodStart", desc: true }]}
        filters={
          <FilterBar
            search={search}
            onSearch={admin ? setSearch : undefined}
            active={
              !!search ||
              period !== "all" ||
              department !== "all" ||
              status !== "all"
            }
            onClear={clear}
          >
            <FilterSelect
              label="Filter by pay period"
              value={period}
              options={[
                { value: "all", label: "All pay periods" },
                ...periods.map((value) => ({
                  value,
                  label: `${formatDate(value.split("|")[0])} – ${formatDate(value.split("|")[1])}`
                }))
              ]}
              onChange={setPeriod}
            />
            {admin && (
              <FilterSelect
                label="Filter by department"
                value={department}
                options={[
                  { value: "all", label: "All departments" },
                  ...[
                    ...new Set(employees.map((employee) => employee.department))
                  ].map((value) => ({ value, label: value }))
                ]}
                onChange={setDepartment}
              />
            )}
            <FilterSelect
              label="Filter by payment status"
              value={status}
              options={[
                { value: "all", label: "All statuses" },
                ...paymentStatuses.map((value) => ({ value, label: value }))
              ]}
              onChange={setStatus}
            />
          </FilterBar>
        }
        renderMobile={(record) => (
          <PayrollRecordCard
            record={record}
            admin={admin}
            actions={actions(record)}
          />
        )}
        emptyAction={
          <Button variant="outline" className="mt-4 text-xs" onClick={clear}>
            Clear filters
          </Button>
        }
      />
      {admin &&
        (dialog?.kind === "add" || (dialog?.kind === "edit" && selected)) && (
          <PayrollForm
            key={dialog.id ?? "add"}
            record={dialog.kind === "edit" ? selected : undefined}
            employees={employees}
            onClose={() => setDialog(null)}
            onSaved={(record) => {
              setDialog(null)
              setPeriod(`${record.payPeriodStart}|${record.payPeriodEnd}`)
            }}
          />
        )}
      {selected && (dialog?.kind === "view" || dialog?.kind === "payslip") && (
        <PayrollDetails
          record={selected}
          payslip={dialog.kind === "payslip"}
          onClose={() => setDialog(null)}
          onEdit={admin ? () => open("edit", selected.id) : undefined}
        />
      )}
    </ModulePage>
  )
}
