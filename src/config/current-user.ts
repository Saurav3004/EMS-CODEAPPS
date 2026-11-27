import {
  CalendarClock,
  Clock3,
  LayoutGrid,
  Settings2,
  UserRound,
  UsersRound,
  Wallet
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { ApplicationRole, CurrentUser } from "@/types/hr"
import type { DirectoryEmployee } from "@/components/employees/types"
export const mockSessionConfig = {
  defaultRole: "Admin" as ApplicationRole,
  employeeId: "EMP-0248",
  defaultTimeZone: "Asia/Kolkata",
  clockStart: "2026-11-28T09:10:00+05:30",
  admin: {
    id: "mock-admin-alex",
    name: "Alex Morgan",
    email: "alex.morgan@employeehub.example"
  }
}
export interface NavigationItem {
  label: string
  path: string
  icon: LucideIcon
  footer?: boolean
}
export const roleNavigation: Record<ApplicationRole, NavigationItem[]> = {
  Admin: [
    { label: "Dashboard", path: "/", icon: LayoutGrid },
    { label: "Employees", path: "/employees", icon: UsersRound },
    { label: "Attendance", path: "/attendance", icon: Clock3 },
    { label: "Payroll", path: "/payroll", icon: Wallet },
    { label: "Leave Requests", path: "/leave-requests", icon: CalendarClock },
    { label: "Settings", path: "/settings", icon: Settings2, footer: true }
  ],
  Employee: [
    { label: "My Dashboard", path: "/", icon: LayoutGrid },
    { label: "My Profile", path: "/profile", icon: UserRound },
    { label: "My Attendance", path: "/attendance", icon: Clock3 },
    { label: "My Payroll", path: "/payroll", icon: Wallet },
    { label: "My Leaves", path: "/leave-requests", icon: CalendarClock }
  ]
}
export function resolveCurrentUser(
  role: ApplicationRole,
  employee?: DirectoryEmployee
): CurrentUser {
  return role === "Admin"
    ? {
        ...mockSessionConfig.admin,
        role,
        employeeId: null,
        workTimeZone: mockSessionConfig.defaultTimeZone
      }
    : {
        id: mockSessionConfig.employeeId,
        role,
        employeeId: mockSessionConfig.employeeId,
        name: employee?.name ?? "Employee",
        email: employee?.email ?? "",
        workTimeZone:
          employee?.workTimeZone ?? mockSessionConfig.defaultTimeZone
      }
}
