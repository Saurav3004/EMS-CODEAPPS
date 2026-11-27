import { useRef, useState, type ReactNode } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle
} from "@/components/ui/dialog"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { DashboardHeader } from "./dashboard-header"
import { Sidebar } from "./sidebar"

interface DashboardShellProps {
  children: ReactNode
  title?: string
  context?: string
}

export function DashboardShell({
  children,
  title,
  context
}: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigationRef = useRef<HTMLDivElement>(null)

  return (
    <TooltipProvider delayDuration={200}>
      <div className="min-h-dvh bg-[#fafbfc] text-foreground">
        <a
          href="#dashboard-content"
          className="sr-only fixed top-3 left-3 z-[100] rounded-lg bg-white px-4 py-2 text-sm shadow-md focus:not-sr-only"
        >
          Skip to dashboard
        </a>
        <aside
          aria-label="Workspace sidebar"
          className={cn(
            "fixed inset-y-0 left-0 z-30 hidden w-[248px] border-r lg:block",
            collapsed && "w-[76px]"
          )}
        >
          <Sidebar
            collapsed={collapsed}
            onToggle={() => setCollapsed((value) => !value)}
          />
        </aside>
        <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
          <DialogContent
            ref={navigationRef}
            onOpenAutoFocus={(event) => {
              event.preventDefault()
              navigationRef.current
                ?.querySelector<HTMLElement>('a[aria-current="page"]')
                ?.focus()
            }}
            className="inset-y-0 left-0 h-dvh w-[280px] max-w-[calc(100%-3rem)] translate-x-0 translate-y-0 gap-0 rounded-none border-y-0 border-l-0 p-0 sm:max-w-[280px]"
          >
            <DialogTitle className="sr-only">
              EmployeeHub navigation
            </DialogTitle>
            <DialogDescription className="sr-only">
              Navigate your EmployeeHub workspace.
            </DialogDescription>
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </DialogContent>
        </Dialog>
        <div
          className={cn("min-w-0 lg:pl-[248px]", collapsed && "lg:pl-[76px]")}
        >
          <DashboardHeader
            title={title}
            context={context}
            onOpenNavigation={() => setMobileOpen(true)}
          />
          <div id="dashboard-content" tabIndex={-1} className="outline-none">
            {children}
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
