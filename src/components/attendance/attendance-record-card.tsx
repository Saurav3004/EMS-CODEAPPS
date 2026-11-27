import type { ReactNode } from "react"
import {
  EmployeeIdentity,
  RecordCard
} from "@/components/shared/record-display"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate, formatTime } from "@/lib/hr-format"
import type { AttendanceRecord, WithEmployee } from "@/types/hr"
type Row = WithEmployee<AttendanceRecord>
export function AttendanceRecordCard({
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
            {formatDate(record.attendanceDate)}
          </h3>
        )
      }
      status={<StatusBadge status={record.status} />}
      actions={actions}
      fields={[
        { label: "Employee ID", value: record.employeeId },
        { label: "Department", value: record.employee.department },
        {
          label: "Attendance date",
          value: formatDate(record.attendanceDate)
        },
        {
          label: "Timezone",
          value: record.timeZoneAtCheckIn ?? "No check-in"
        },
        {
          label: "Check-in",
          value: formatTime(
            record.checkInAt,
            record.timeZoneAtCheckIn ?? record.employee.workTimeZone
          )
        },
        {
          label: "Check-out",
          value: formatTime(
            record.checkOutAt,
            record.timeZoneAtCheckIn ?? record.employee.workTimeZone
          )
        }
      ]}
    />
  )
}
