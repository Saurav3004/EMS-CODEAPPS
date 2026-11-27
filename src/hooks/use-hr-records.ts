import { useMemo } from "react"
import { useHRStore } from "@/stores/hr-store"
import { useCurrentUser } from "./use-current-user"
import { useEmployees } from "./use-employees"
export function useHRRecords() {
  const user = useCurrentUser(),
    attendance = useHRStore((state) => state.attendance),
    payroll = useHRStore((state) => state.payroll),
    leaves = useHRStore((state) => state.leaves),
    employees = useEmployees((state) => state.employees)
  const scoped = useMemo(
    () => ({
      attendance:
        user.role === "Admin"
          ? attendance
          : attendance.filter(
              (record) => record.employeeId === user.employeeId
            ),
      payroll:
        user.role === "Admin"
          ? payroll
          : payroll.filter((record) => record.employeeId === user.employeeId),
      leaves:
        user.role === "Admin"
          ? leaves
          : leaves.filter((record) => record.employeeId === user.employeeId),
      employees:
        user.role === "Admin"
          ? employees
          : employees.filter((employee) => employee.id === user.employeeId)
    }),
    [attendance, payroll, leaves, employees, user.role, user.employeeId]
  )
  return { ...scoped, user }
}
