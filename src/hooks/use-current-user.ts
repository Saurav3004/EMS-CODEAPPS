import { mockSessionConfig, resolveCurrentUser } from "@/config/current-user"
import { useSession } from "@/stores/session-store"
import { useEmployees } from "./use-employees"
export function useCurrentUser() {
  const role = useSession((state) => state.role)
  const employee = useEmployees((state) =>
    state.employees.find((item) => item.id === mockSessionConfig.employeeId)
  )
  return resolveCurrentUser(role, employee)
}
export function getCurrentUser() {
  return resolveCurrentUser(
    useSession.getState().role,
    useEmployees
      .getState()
      .employees.find((item) => item.id === mockSessionConfig.employeeId)
  )
}
