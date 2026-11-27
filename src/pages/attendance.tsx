import { createAttendanceColumns } from "@/components/attendance/attendance-columns"
import { AttendanceRecordCard } from "@/components/attendance/attendance-record-card"
import { useCallback, useMemo, useState } from "react"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ModulePage } from "@/components/shared/module-page"
import { SummaryCards } from "@/components/shared/summary-cards"
import { ModuleTable } from "@/components/shared/module-table"
import { FilterBar, FilterSelect } from "@/components/shared/filter-controls"
import { RecordActions } from "@/components/shared/record-actions"
import {
  AttendanceCorrection,
  AttendanceDetails
} from "@/components/attendance/attendance-dialogs"
import { PersonalAttendance } from "@/components/attendance/personal-attendance"
import { useHRRecords } from "@/hooks/use-hr-records"
import { exportCSV } from "@/lib/csv-export"
import { formatDate, mockToday, workingHours } from "@/lib/hr-format"
import { attendanceStatuses } from "@/types/hr"
import type { AttendanceRecord, WithEmployee } from "@/types/hr"

type Row = WithEmployee<AttendanceRecord>
export default function AttendancePage() {
  const { user, attendance, employees } = useHRRecords(),
    admin = user.role === "Admin"
  const [search, setSearch] = useState(""),
    [date, setDate] = useState(admin ? mockToday() : ""),
    [department, setDepartment] = useState("all"),
    [status, setStatus] = useState("all"),
    [month, setMonth] = useState(mockToday().slice(0, 7))
  const [dialog, setDialog] = useState<{
    id: string
    kind: "view" | "correct"
  } | null>(null)
  const open = useCallback(
    (id: string, kind: "view" | "correct") => setDialog({ id, kind }),
    []
  )
  const data = useMemo(
    () =>
      attendance.flatMap((record) => {
        const employee = employees.find((item) => item.id === record.employeeId)
        return employee ? [{ ...record, employee }] : []
      }),
    [attendance, employees]
  )
  const filtered = useMemo(
    () =>
      data.filter(
        (record) =>
          (!date || record.attendanceDate === date) &&
          (admin || !month || record.attendanceDate.startsWith(month)) &&
          (department === "all" || record.employee.department === department) &&
          (status === "all" || record.status === status) &&
          (!admin ||
            [
              record.employee.name,
              record.employee.email,
              record.employeeId
            ].some((value) =>
              value.toLowerCase().includes(search.trim().toLowerCase())
            ))
      ),
    [data, date, month, admin, department, status, search]
  )
  const summary = data.filter((record) =>
    admin
      ? record.attendanceDate === (date || mockToday())
      : record.attendanceDate.startsWith(month)
  )
  const items = admin
    ? attendanceStatuses.map((value) => ({
        label: value === "On leave" ? "On Leave" : value,
        value: summary.filter((record) => record.status === value).length,
        detail: formatDate(date || mockToday())
      }))
    : [
        {
          label: "Present days",
          value: summary.filter(
            (record) => record.status === "Present" || record.status === "Late"
          ).length
        },
        {
          label: "Absent days",
          value: summary.filter((record) => record.status === "Absent").length
        },
        {
          label: "On Leave",
          value: summary.filter((record) => record.status === "On leave").length
        },
        {
          label: "Hours worked",
          value: summary
            .reduce(
              (sum, record) =>
                sum + (workingHours(record.checkInAt, record.checkOutAt) ?? 0),
              0
            )
            .toFixed(2)
        }
      ]
  const actions = useCallback(
    (record: Row) => (
      <RecordActions
        label={record.id}
        actions={[
          { label: "View Details", onSelect: () => open(record.id, "view") },
          ...(admin
            ? [
                {
                  label: "Correct attendance",
                  onSelect: () => open(record.id, "correct")
                }
              ]
            : [])
        ]}
      />
    ),
    [admin, open]
  )
  const columns = useMemo(
    () => createAttendanceColumns(admin, actions),
    [admin, actions]
  )
  const clear = () => {
    setSearch("")
    setDate("")
    setDepartment("all")
    setStatus("all")
  }
  const selected = data.find((record) => record.id === dialog?.id)
  return (
    <ModulePage
      title={admin ? "Attendance" : "My Attendance"}
      description={
        admin
          ? "A clear view of your team’s attendance, every day."
          : "Your workday, check-ins, and personal attendance history."
      }
      action={
        admin && (
          <Button
            className="h-10 rounded-lg"
            onClick={() =>
              exportCSV("employeehub-attendance.csv", [
                [
                  "Employee",
                  "Employee ID",
                  "Department",
                  "Attendance Date",
                  "Check-in UTC",
                  "Check-out UTC",
                  "Time Zone",
                  "Status",
                  "Correction Note"
                ],
                ...filtered.map((record) => [
                  record.employee.name,
                  record.employeeId,
                  record.employee.department,
                  record.attendanceDate,
                  record.checkInAt,
                  record.checkOutAt,
                  record.timeZoneAtCheckIn,
                  record.status,
                  record.correctionNote
                ])
              ])
            }
          >
            <Download aria-hidden="true" />
            Export CSV
          </Button>
        )
      }
    >
      {!admin && <PersonalAttendance records={attendance} user={user} />}
      {!admin && (
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-sm font-semibold">Monthly attendance summary</h2>
          <Input
            type="month"
            aria-label="Attendance month"
            value={month}
            onChange={(event) => setMonth(event.target.value)}
            className="w-44 bg-white text-xs"
          />
        </div>
      )}
      <SummaryCards items={items} label="Attendance overview" />
      <ModuleTable
        title={admin ? "Attendance records" : "My attendance history"}
        data={filtered}
        columns={columns}
        initialSorting={[{ id: "attendanceDate", desc: true }]}
        filters={
          <FilterBar
            search={search}
            onSearch={admin ? setSearch : undefined}
            active={
              !!search || !!date || department !== "all" || status !== "all"
            }
            onClear={clear}
          >
            <Input
              type="date"
              aria-label="Filter by attendance date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="h-9 w-auto min-w-0 bg-white text-xs"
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
              label="Filter by attendance status"
              value={status}
              options={[
                { value: "all", label: "All statuses" },
                ...attendanceStatuses.map((value) => ({ value, label: value }))
              ]}
              onChange={setStatus}
            />
          </FilterBar>
        }
        renderMobile={(record) => (
          <AttendanceRecordCard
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
      {selected && dialog?.kind === "view" && (
        <AttendanceDetails
          record={selected}
          onClose={() => setDialog(null)}
          onCorrect={admin ? () => open(selected.id, "correct") : undefined}
        />
      )}
      {selected && dialog?.kind === "correct" && admin && (
        <AttendanceCorrection
          record={selected}
          onClose={() => setDialog(null)}
        />
      )}
    </ModulePage>
  )
}
