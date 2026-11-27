import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ModulePage } from "@/components/shared/module-page"
import { SummaryCards } from "@/components/shared/summary-cards"
import {
  DetailFields,
  EmployeeIdentity
} from "@/components/shared/record-display"
import { StatusBadge } from "@/components/shared/status-badge"
import { useHRRecords } from "@/hooks/use-hr-records"
import {
  dateInZone,
  formatDate,
  formatINR,
  formatTime,
  mockNow
} from "@/lib/hr-format"
export function EmployeeDashboard() {
  const { user, employees, attendance, payroll, leaves } = useHRRecords()
  const employee = employees[0],
    today = attendance.find(
      (record) =>
        record.attendanceDate === dateInZone(mockNow(), user.workTimeZone)
    )
  const latestPayroll = [...payroll].sort((a, b) =>
    b.payPeriodStart.localeCompare(a.payPeriodStart)
  )[0]
  const recentLeaves = [...leaves]
    .sort((a, b) => b.submittedOn.localeCompare(a.submittedOn))
    .slice(0, 5)
  return (
    <ModulePage
      title="My Dashboard"
      description={`Welcome back, ${user.name.split(" ")[0]}. Here’s your personal workday at a glance.`}
    >
      <SummaryCards
        items={[
          {
            label: "Attendance Today",
            value: today?.status ?? "Not checked in",
            detail: formatDate(dateInZone(mockNow(), user.workTimeZone))
          },
          {
            label: "Latest Net Salary",
            value: latestPayroll ? formatINR(latestPayroll.netPay) : "—",
            detail: latestPayroll?.paymentStatus
          },
          {
            label: "Pending Requests",
            value: leaves.filter(
              (record) => record.requestStatus === "Submitted"
            ).length
          },
          {
            label: "Latest Leave Status",
            value: recentLeaves[0]?.requestStatus ?? "No requests"
          }
        ]}
        label="Personal overview"
      />
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="gap-4 px-5 py-5 shadow-xs">
          <h2 className="text-base font-semibold">Your attendance today</h2>
          <DetailFields
            fields={[
              {
                label: "Check-in",
                value: formatTime(today?.checkInAt ?? null, user.workTimeZone)
              },
              {
                label: "Check-out",
                value: formatTime(today?.checkOutAt ?? null, user.workTimeZone)
              },
              { label: "Timezone", value: user.workTimeZone },
              {
                label: "Status",
                value: <StatusBadge status={today?.status ?? "Absent"} />
              }
            ]}
          />
          <Button
            asChild
            variant="outline"
            className="mt-1 w-fit rounded-lg text-xs"
          >
            <Link to="/attendance">
              Open My Attendance
              <ArrowUpRight />
            </Link>
          </Button>
        </Card>
        <Card className="gap-4 px-5 py-5 shadow-xs">
          <h2 className="text-base font-semibold">Latest payroll</h2>
          <DetailFields
            fields={[
              {
                label: "Pay period",
                value: latestPayroll
                  ? `${formatDate(latestPayroll.payPeriodStart)} – ${formatDate(latestPayroll.payPeriodEnd)}`
                  : "—"
              },
              {
                label: "Net salary",
                value: latestPayroll ? formatINR(latestPayroll.netPay) : "—"
              },
              {
                label: "Payment status",
                value: latestPayroll ? (
                  <StatusBadge status={latestPayroll.paymentStatus} />
                ) : (
                  "—"
                )
              },
              {
                label: "Payment date",
                value: latestPayroll?.paymentDate
                  ? formatDate(latestPayroll.paymentDate)
                  : "Awaiting payment"
              }
            ]}
          />
          <Button
            asChild
            variant="outline"
            className="mt-1 w-fit rounded-lg text-xs"
          >
            <Link to="/payroll">
              Open My Payroll
              <ArrowUpRight />
            </Link>
          </Button>
        </Card>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="gap-4 px-5 py-5 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold">Your leave requests</h2>
            <Link
              to="/leave-requests"
              className="text-xs font-medium text-primary"
            >
              View all
            </Link>
          </div>
          {recentLeaves.length ? (
            recentLeaves.map((record) => (
              <div
                key={record.id}
                className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              >
                <div>
                  <p className="text-xs font-medium">
                    {record.leaveType} leave
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {formatDate(record.startDate)} –{" "}
                    {formatDate(record.endDate)}
                  </p>
                </div>
                <StatusBadge status={record.requestStatus} />
              </div>
            ))
          ) : (
            <p className="text-xs text-muted-foreground">
              No requests yet. Your next break starts with a leave request.
            </p>
          )}
        </Card>
        <Card className="gap-4 px-5 py-5 shadow-xs">
          <h2 className="text-base font-semibold">Your profile</h2>
          {employee && (
            <>
              <EmployeeIdentity employee={employee} />
              <DetailFields
                fields={[
                  { label: "Employee ID", value: employee.id },
                  { label: "Department", value: employee.department },
                  { label: "Job Title", value: employee.jobTitle },
                  {
                    label: "Joining Date",
                    value: formatDate(employee.joinedAt)
                  }
                ]}
              />
            </>
          )}
          <Button
            asChild
            variant="outline"
            className="w-fit rounded-lg text-xs"
          >
            <Link to="/profile">
              Open My Profile
              <ArrowUpRight />
            </Link>
          </Button>
        </Card>
      </div>
    </ModulePage>
  )
}
