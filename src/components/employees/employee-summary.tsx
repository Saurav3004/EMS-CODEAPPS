import { CalendarClock, UserCheck, UserRoundMinus, UsersRound } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { DirectoryEmployee } from "./types"

export function EmployeeSummary({ employees }: { employees: DirectoryEmployee[] }) {
  const summary = [
    { label: "Total Employees", value: employees.length, icon: UsersRound, detail: `${new Set(employees.map(employee => employee.department)).size} departments` },
    { label: "Active Employees", value: employees.filter(employee => employee.status === "Active").length, icon: UserCheck, detail: "Currently employed" },
    { label: "On Leave", value: employees.filter(employee => employee.status === "On leave").length, icon: CalendarClock, detail: "Taking time away" },
    { label: "Inactive Employees", value: employees.filter(employee => employee.status === "Inactive").length, icon: UserRoundMinus, detail: "Past team members" },
  ]

  return (
    <section aria-label="Employee summary" className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-4">
      {summary.map(({ label, value, icon: Icon, detail }) => (
        <Card key={label} className="gap-0 rounded-xl px-4 py-4 shadow-[0_2px_3px_0_rgb(25_27_36/0.02)] sm:px-5">
          <div className="flex min-h-8 items-center justify-between gap-2">
            <h2 className="text-xs font-medium text-muted-foreground">{label}</h2>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f4f0ff] text-primary"><Icon className="size-4" aria-hidden="true" /></span>
          </div>
          <p className="mt-2 text-[28px] leading-none font-semibold tracking-[-0.04em] tabular-nums" data-summary={label}>{value}</p>
          <p className="mt-2 text-[11px] text-muted-foreground">{detail}</p>
        </Card>
      ))}
    </section>
  )
}
