import { createLeaveColumns } from "@/components/leaves/leaves-columns"
import { LeaveRecordCard } from "@/components/leaves/leaves-record-card"
import { useCallback, useMemo, useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ModulePage } from "@/components/shared/module-page"
import { SummaryCards } from "@/components/shared/summary-cards"
import { ModuleTable } from "@/components/shared/module-table"
import { FilterBar, FilterSelect } from "@/components/shared/filter-controls"
import { RecordActions } from "@/components/shared/record-actions"
import { LeaveForm } from "@/components/leaves/leave-form"
import { LeaveDetails, LeaveReview } from "@/components/leaves/leave-dialogs"
import { useHRRecords } from "@/hooks/use-hr-records"
import { leaveStatuses, leaveTypes } from "@/types/hr"
import type { LeaveRequest, LeaveStatus, WithEmployee } from "@/types/hr"
type Row = WithEmployee<LeaveRequest>
type Decision = Exclude<LeaveStatus, "Submitted">
export default function LeavesPage() {
  const { user, leaves, employees } = useHRRecords(),
    admin = user.role === "Admin"
  const [search, setSearch] = useState(""),
    [department, setDepartment] = useState("all"),
    [type, setType] = useState("all"),
    [status, setStatus] = useState("all"),
    [date, setDate] = useState("")
  const [dialog, setDialog] = useState<{
    kind: "apply" | "view" | "review"
    id?: string
    decision?: Decision
  } | null>(null)
  const open = useCallback(
    (kind: "apply" | "view" | "review", id?: string, decision?: Decision) =>
      setDialog({ kind, id, decision }),
    []
  )
  const data = useMemo(
    () =>
      leaves.flatMap((record) => {
        const employee = employees.find((item) => item.id === record.employeeId)
        return employee ? [{ ...record, employee }] : []
      }),
    [leaves, employees]
  )
  const filtered = useMemo(
    () =>
      data.filter(
        (record) =>
          (department === "all" || record.employee.department === department) &&
          (type === "all" || record.leaveType === type) &&
          (status === "all" || record.requestStatus === status) &&
          (!date || (record.startDate <= date && record.endDate >= date)) &&
          (!admin ||
            [
              record.employee.name,
              record.employee.email,
              record.employeeId
            ].some((value) =>
              value.toLowerCase().includes(search.trim().toLowerCase())
            ))
      ),
    [data, department, type, status, date, admin, search]
  )
  const items = [
    { label: "Total Requests", value: leaves.length },
    {
      label: "Pending Requests",
      value: leaves.filter((record) => record.requestStatus === "Submitted")
        .length
    },
    {
      label: "Approved",
      value: leaves.filter((record) => record.requestStatus === "Approved")
        .length
    },
    {
      label: "Rejected",
      value: leaves.filter((record) => record.requestStatus === "Rejected")
        .length
    }
  ]
  const actions = useCallback(
    (record: Row) => (
      <RecordActions
        label={record.id}
        actions={[
          { label: "View Details", onSelect: () => open("view", record.id) },
          ...(admin
            ? [
                {
                  label: "Approve request",
                  disabled: record.requestStatus !== "Submitted",
                  onSelect: () => open("review", record.id, "Approved")
                },
                {
                  label: "Reject request",
                  disabled: record.requestStatus !== "Submitted",
                  onSelect: () => open("review", record.id, "Rejected")
                }
              ]
            : [])
        ]}
      />
    ),
    [admin, open]
  )
  const columns = useMemo(
    () => createLeaveColumns(admin, actions),
    [admin, actions]
  )
  const clear = () => {
    setSearch("")
    setDepartment("all")
    setType("all")
    setStatus("all")
    setDate("")
  }
  const selected = data.find((record) => record.id === dialog?.id)
  return (
    <ModulePage
      title={admin ? "Leave Requests" : "My Leaves"}
      description={
        admin
          ? "Review time-off requests and keep your team informed."
          : "Plan your time away and follow every request, from submission to decision."
      }
      action={
        !admin && (
          <Button className="h-10 rounded-lg" onClick={() => open("apply")}>
            <Plus aria-hidden="true" />
            Apply for leave
          </Button>
        )
      }
    >
      <SummaryCards items={items} label="Leave overview" />
      <ModuleTable
        title={admin ? "Leave request records" : "My leave history"}
        data={filtered}
        columns={columns}
        initialSorting={[{ id: "submittedOn", desc: true }]}
        filters={
          <FilterBar
            search={search}
            onSearch={admin ? setSearch : undefined}
            active={
              !!search ||
              department !== "all" ||
              type !== "all" ||
              status !== "all" ||
              !!date
            }
            onClear={clear}
          >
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
              label="Filter by leave type"
              value={type}
              options={[
                { value: "all", label: "All leave types" },
                ...leaveTypes.map((value) => ({ value, label: value }))
              ]}
              onChange={setType}
            />
            <FilterSelect
              label="Filter by request status"
              value={status}
              options={[
                { value: "all", label: "All statuses" },
                ...leaveStatuses.map((value) => ({ value, label: value }))
              ]}
              onChange={setStatus}
            />
            <Input
              type="date"
              aria-label="Filter by leave date"
              title="Requests covering this date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="h-9 w-auto min-w-0 bg-white text-xs"
            />
          </FilterBar>
        }
        renderMobile={(record) => (
          <LeaveRecordCard
            record={record}
            admin={admin}
            actions={actions(record)}
          />
        )}
        emptyAction={
          <Button variant="outline" onClick={clear} className="mt-4 text-xs">
            Clear filters
          </Button>
        }
      />
      {!admin && dialog?.kind === "apply" && (
        <LeaveForm onClose={() => setDialog(null)} />
      )}
      {selected && dialog?.kind === "view" && (
        <LeaveDetails
          record={selected}
          onClose={() => setDialog(null)}
          onReview={
            admin
              ? (decision) => open("review", selected.id, decision)
              : undefined
          }
        />
      )}
      {admin &&
        selected &&
        selected.requestStatus === "Submitted" &&
        dialog?.kind === "review" && (
          <LeaveReview
            record={selected}
            decision={dialog.decision ?? "Approved"}
            onClose={() => setDialog(null)}
          />
        )}
    </ModulePage>
  )
}
