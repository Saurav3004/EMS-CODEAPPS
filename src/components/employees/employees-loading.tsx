import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function EmployeesLoading() {
  return (
    <DashboardShell title="Employees" context="Directory">
      <div role="status" aria-label="Loading employees" aria-busy="true" className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-7 sm:px-7 lg:px-9 lg:py-8">
        <div><h1 className="text-[26px] font-semibold tracking-[-0.035em] sm:text-[30px]">Employees</h1><p className="mt-1.5 text-sm text-muted-foreground">Manage your organization’s employees.</p></div>
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">{Array.from({ length: 4 }, (_, index) => <Card key={index} className="gap-3 px-5 py-5 shadow-xs"><Skeleton className="h-3 w-24" /><Skeleton className="h-7 w-14" /><Skeleton className="h-3 w-20" /></Card>)}</div>
        <Card className="gap-5 px-5 shadow-xs"><Skeleton className="h-4 w-40" /><Skeleton className="h-9 w-full" />{Array.from({ length: 5 }, (_, index) => <Skeleton key={index} className="h-14 w-full" />)}</Card>
      </div>
    </DashboardShell>
  )
}
