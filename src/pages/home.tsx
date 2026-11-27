import { CalendarDays, Download } from "lucide-react"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { OverviewCards } from "@/components/dashboard/overview-cards"
import { RecentEmployees } from "@/components/dashboard/recent-employees"
import { useHRRecords } from "@/hooks/use-hr-records"
import { formatDate, mockToday } from "@/lib/hr-format"
import type { OverviewMetric } from "@/components/dashboard/types"
import { EmployeeDashboard } from "@/components/dashboard/employee-dashboard"
import { Button } from "@/components/ui/button"
import { exportEmployees } from "@/lib/dashboard-export"

export default function HomePage() {
  const { user, employees, attendance, leaves } = useHRRecords()
  if (user.role === "Employee") return <EmployeeDashboard />
  const snapshotDate = mockToday()
  const today = attendance.filter(
    (record) => record.attendanceDate === snapshotDate
  )
  const present = today.filter(
    (record) => record.status === "Present" || record.status === "Late"
  ).length
  const onLeave = today.filter((record) => record.status === "On leave").length
  const pending = leaves.filter(
    (record) => record.requestStatus === "Submitted"
  ).length
  const overviewMetrics: OverviewMetric[] = [
    {
      id: "employees",
      label: "Total Employees",
      value: employees.length,
      detail: `Across ${new Set(employees.map((employee) => employee.department)).size} departments`,
      annotation: "Your employee directory"
    },
    {
      id: "present",
      label: "Present Today",
      value: present,
      detail: `${employees.length ? ((present / employees.length) * 100).toFixed(1) : 0}% attendance rate`,
      annotation: formatDate(snapshotDate)
    },
    {
      id: "leave",
      label: "On Leave",
      value: onLeave,
      detail: "Recorded time away today",
      annotation: "Attendance overview"
    },
    {
      id: "requests",
      label: "Pending Leave Requests",
      value: pending,
      detail: "Awaiting your approval",
      annotation: "Submitted requests"
    }
  ]
  const recentEmployees = [...employees]
    .sort((a, b) => b.joinedAt.localeCompare(a.joinedAt))
    .slice(0, 8)
  return (
    <DashboardShell>
      <div className="mx-auto w-full max-w-[1600px] space-y-7 px-4 py-7 sm:px-7 lg:px-9 lg:py-8">
        <section
          className="flex flex-wrap items-center justify-between gap-4"
          aria-labelledby="welcome-title"
        >
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" /> YOUR
              WORKSPACE, AT A GLANCE
            </div>
            <h1
              id="welcome-title"
              className="text-[26px] font-semibold tracking-[-0.035em] sm:text-[30px]"
            >
              Good morning, Alex <span className="font-normal">☀</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Here’s what’s happening with your team today.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex h-10 items-center gap-2 rounded-lg border bg-white px-3 text-xs font-medium text-muted-foreground">
              <CalendarDays className="size-4" aria-hidden="true" />
              <time dateTime={snapshotDate}>{formatDate(snapshotDate)}</time>
            </div>
            <Button
              onClick={() => exportEmployees(employees)}
              className="h-10 rounded-lg px-4 shadow-xs"
            >
              <Download aria-hidden="true" /> Export employees
            </Button>
          </div>
        </section>
        <OverviewCards metrics={overviewMetrics} />
        <RecentEmployees employees={recentEmployees} />
        <footer className="flex flex-wrap items-center justify-between gap-2 pb-1 text-xs text-muted-foreground">
          <p>Thoughtfully managing people. Every day.</p>
          <p className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-primary/60" /> EmployeeHub
            · Sample workspace
          </p>
        </footer>
      </div>
    </DashboardShell>
  )
}
