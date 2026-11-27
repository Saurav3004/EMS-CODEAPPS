import { useEffect, type ReactNode } from "react"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { useCurrentUser } from "@/hooks/use-current-user"
export function ModulePage({
  title,
  description,
  action,
  children
}: {
  title: string
  description: string
  action?: ReactNode
  children: ReactNode
}) {
  const user = useCurrentUser()
  useEffect(() => {
    const previous = document.title
    document.title = `${title} | EmployeeHub`
    return () => {
      document.title = previous
    }
  }, [title])
  return (
    <DashboardShell
      title={title}
      context={user.role === "Admin" ? "Team workspace" : "Personal workspace"}
    >
      <div className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-7 sm:px-7 lg:px-9 lg:py-8">
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[26px] font-semibold tracking-[-0.035em] sm:text-[30px]">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {description}
            </p>
          </div>
          {action}
        </section>
        {children}
        <footer className="pb-1 text-xs text-muted-foreground">
          EmployeeHub · Sample workspace
        </footer>
      </div>
    </DashboardShell>
  )
}
