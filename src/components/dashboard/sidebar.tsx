import {
  CircleHelp,
  ClipboardList,
  PanelLeftClose,
  PanelLeftOpen
} from "lucide-react"
import { NavLink, useLocation } from "react-router-dom"
import brandMark from "/employeehub.svg"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { roleNavigation } from "@/config/current-user"
import { useCurrentUser } from "@/hooks/use-current-user"

interface SidebarProps {
  collapsed?: boolean
  onToggle?: () => void
  onNavigate?: () => void
}

export function Sidebar({
  collapsed = false,
  onToggle,
  onNavigate
}: SidebarProps) {
  const { pathname } = useLocation()
  const user = useCurrentUser()
  const navigation = roleNavigation[user.role]
  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      <div
        className={cn(
          "flex h-[88px] shrink-0 items-center gap-2.5 border-b px-5",
          collapsed && "justify-center px-2"
        )}
      >
        <img src={brandMark} alt="" className="size-9 shrink-0" />
        {!collapsed && (
          <span className="text-[20px] font-semibold tracking-[-0.045em]">
            Employee<span className="font-bold">Hub</span>
          </span>
        )}
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col overflow-y-auto px-4 py-7",
          collapsed && "px-2.5"
        )}
      >
        <div
          className={cn(
            "mb-4 flex items-center justify-between px-3",
            collapsed && "justify-center px-0"
          )}
        >
          {!collapsed && (
            <span className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">
              WORKSPACE
            </span>
          )}
          {onToggle && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onToggle}
              className="size-6 text-muted-foreground"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <PanelLeftOpen className="size-4" />
              ) : (
                <PanelLeftClose className="size-4" />
              )}
            </Button>
          )}
        </div>
        <nav aria-label="Main navigation" className="space-y-1.5">
          {navigation
            .filter((item) => !item.footer)
            .map(({ label, icon: Icon, path }) => {
              const content = (
                <>
                  <Icon
                    className="size-[19px] shrink-0 group-aria-[current=page]:text-primary"
                    aria-hidden="true"
                  />
                  {!collapsed && (
                    <span className="flex-1 text-left">{label}</span>
                  )}
                </>
              )
              const itemClass = cn(
                "relative flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary",
                collapsed && "justify-center px-0"
              )
              return (
                <Tooltip key={label}>
                  <TooltipTrigger asChild>
                    <NavLink
                      to={path}
                      end
                      onClick={onNavigate}
                      className={cn(
                        itemClass,
                        "group",
                        pathname === path
                          ? "bg-[#f5f3f9] text-foreground before:absolute before:-left-4 before:h-5 before:w-[3px] before:rounded-r-full before:bg-primary"
                          : "text-muted-foreground hover:bg-muted",
                        collapsed && "before:-left-2.5"
                      )}
                    >
                      {content}
                    </NavLink>
                  </TooltipTrigger>
                  {collapsed && (
                    <TooltipContent side="right">{label}</TooltipContent>
                  )}
                </Tooltip>
              )
            })}
        </nav>
        <div className="mt-auto pt-16">
          {!collapsed && (
            <div className="mb-6 rounded-xl border border-violet-100 bg-[#faf8ff] p-4">
              <div className="mb-3 flex size-8 items-center justify-center rounded-lg bg-white text-primary shadow-xs">
                <ClipboardList className="size-4" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold">
                A little clarity. A better day.
              </p>
              <p className="mt-1.5 text-[11px] leading-5 text-muted-foreground">
                Your people and the details that matter, all in one place.
              </p>
            </div>
          )}
          {navigation
            .filter((item) => item.footer)
            .map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                onClick={onNavigate}
                className={cn(
                  "flex h-11 w-full items-center gap-3 rounded-lg px-3 text-[13px] font-medium hover:bg-muted",
                  pathname === path
                    ? "bg-[#f5f3f9] text-primary"
                    : "text-muted-foreground",
                  collapsed && "justify-center px-0"
                )}
                aria-label={label}
              >
                <Icon className="size-[19px]" aria-hidden="true" />
                {!collapsed && label}
              </NavLink>
            ))}
          <div
            className={cn(
              "mt-5 flex items-center gap-2 border-t px-3 pt-5 text-[10px] text-muted-foreground",
              collapsed && "justify-center px-0"
            )}
          >
            <CircleHelp className="size-3.5 shrink-0" aria-hidden="true" />
            {!collapsed && <span>EmployeeHub · {user.role} workspace</span>}
          </div>
        </div>
      </div>
    </div>
  )
}
