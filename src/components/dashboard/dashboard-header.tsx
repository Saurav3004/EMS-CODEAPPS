import {
  Bell,
  CalendarClock,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  ShieldCheck
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from "@/components/ui/popover"
import { PersonAvatar } from "./person-avatar"
import { useHRRecords } from "@/hooks/use-hr-records"
import { useSession } from "@/stores/session-store"
import type { ApplicationRole } from "@/types/hr"

interface DashboardHeaderProps {
  onOpenNavigation: () => void
  title?: string
  context?: string
}

export function DashboardHeader({
  onOpenNavigation,
  title = "Dashboard",
  context = "Overview"
}: DashboardHeaderProps) {
  const { user, leaves, employees } = useHRRecords()
  const setRole = useSession((state) => state.setRole)
  const profile = {
    ...user,
    avatar: "",
    role: user.role === "Admin" ? "HR Administrator" : "Employee"
  }
  const pending = leaves.filter(
    (record) => record.requestStatus === "Submitted"
  ).length
  return (
    <header className="sticky top-0 z-20 flex h-[88px] items-center justify-between gap-3 border-b bg-white px-4 sm:px-7 lg:px-9">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation"
          onClick={onOpenNavigation}
        >
          <Menu aria-hidden="true" />
        </Button>
        <div>
          <p className="text-[17px] font-semibold tracking-tight">{title}</p>
          <nav
            aria-label="Breadcrumb"
            className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground"
          >
            <span>Workspace</span>
            <ChevronRight className="size-3" aria-hidden="true" />
            <span aria-current="page" className="text-foreground">
              {context}
            </span>
          </nav>
        </div>
      </div>
      <div className="flex items-center gap-3 sm:gap-5">
        <span className="hidden rounded-md border border-violet-100 bg-violet-50 px-2 py-1 text-[10px] font-medium text-primary md:inline-flex">
          Sample workspace
        </span>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative text-muted-foreground"
              aria-label="View notifications"
            >
              <Bell className="size-[19px]" aria-hidden="true" />
              <span className="absolute top-2 right-2 size-1.5 rounded-full bg-primary ring-2 ring-white" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 rounded-xl p-4">
            <p className="text-sm font-semibold">
              {user.role === "Admin" ? "Your team updates" : "Your updates"}
            </p>
            <div className="mt-4 flex gap-3">
              <CalendarClock
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-medium">
                  {pending}{" "}
                  {user.role === "Admin"
                    ? "leave requests awaiting review"
                    : "personal leave requests pending"}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  See Leave Requests for details and review comments.
                </p>
              </div>
            </div>
            <p className="mt-4 border-t pt-3 text-[11px] text-muted-foreground">
              Preview updates for this sample workspace.
            </p>
          </PopoverContent>
        </Popover>
        <div className="h-8 w-px bg-border" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="flex items-center gap-2.5 rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={
                user.role === "Admin"
                  ? "Open admin profile menu"
                  : "Open employee profile menu"
              }
            >
              <PersonAvatar
                name={profile.name}
                firstName={
                  user.role === "Employee" ? employees[0]?.firstName : undefined
                }
                lastName={
                  user.role === "Employee" ? employees[0]?.lastName : undefined
                }
                src={profile.avatar}
                className="size-9"
              />
              <span className="hidden sm:block">
                <span className="block text-xs font-semibold">
                  {profile.name}
                </span>
                <span className="mt-0.5 block text-[10px] text-muted-foreground">
                  {profile.role}
                </span>
              </span>
              <ChevronDown
                className="size-3.5 text-muted-foreground"
                aria-hidden="true"
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={12}
            className="w-64 rounded-xl p-2"
          >
            <DropdownMenuLabel className="px-2 py-2">
              <p>{profile.name}</p>
              <p className="mt-1 text-[11px] font-normal text-muted-foreground">
                {profile.email}
              </p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled>
              <ShieldCheck aria-hidden="true" />
              {user.role === "Admin" ? "HR Administrator" : "Employee"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs">Demo role</DropdownMenuLabel>
            <DropdownMenuRadioGroup
              aria-label="Demo role"
              value={user.role}
              onValueChange={(value) => setRole(value as ApplicationRole)}
            >
              <DropdownMenuRadioItem value="Admin">Admin</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="Employee">
                Employee
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <p className="px-2 py-1 text-[10px] text-muted-foreground">
              Development preview only.
            </p>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled>
              <LogOut aria-hidden="true" /> Logout{" "}
              <span className="ml-auto text-[10px]">Preview only</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
