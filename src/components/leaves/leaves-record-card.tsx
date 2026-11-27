import type { ReactNode } from "react"
import {
  EmployeeIdentity,
  RecordCard
} from "@/components/shared/record-display"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate, leaveDays } from "@/lib/hr-format"
import type { LeaveRequest, WithEmployee } from "@/types/hr"
type Row = WithEmployee<LeaveRequest>
export function LeaveRecordCard({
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
            {record.leaveType} leave · {record.id}
          </h3>
        )
      }
      status={<StatusBadge status={record.requestStatus} />}
      actions={actions}
      fields={[
        { label: "Employee ID", value: record.employeeId },
        { label: "Department", value: record.employee.department },
        { label: "Leave Type", value: record.leaveType },
        {
          label: "Total Days",
          value: `${leaveDays(record.startDate, record.endDate)} calendar days`
        },
        { label: "Start Date", value: formatDate(record.startDate) },
        { label: "End Date", value: formatDate(record.endDate) },
        { label: "Submitted On", value: formatDate(record.submittedOn) }
      ]}
    />
  )
}
