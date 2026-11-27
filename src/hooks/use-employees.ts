import { create } from "zustand"
import { initialEmployees } from "@/components/employees/sample-data"
import type {
  DirectoryEmployee,
  EmployeeFormValues
} from "@/components/employees/types"

interface EmployeesState {
  employees: DirectoryEmployee[]
  saveEmployee: (values: EmployeeFormValues, id?: string) => DirectoryEmployee
}

// In-memory preview state survives route changes and resets on a browser refresh.
export const useEmployees = create<EmployeesState>((set, get) => ({
  employees: initialEmployees,
  saveEmployee: (values, id) => {
    const employees = get().employees
    const existing = employees.find((employee) => employee.id === id)
    const nextId =
      Math.max(
        0,
        ...employees.map((employee) => Number(employee.id.replace("EMP-", "")))
      ) + 1
    const employee: DirectoryEmployee = {
      ...values,
      id: existing?.id ?? `EMP-${String(nextId).padStart(4, "0")}`,
      name: `${values.firstName} ${values.lastName}`,
      avatar: existing?.avatar ?? "",
      employeeRole: existing?.employeeRole ?? "Employee",
      workTimeZone: existing?.workTimeZone ?? "Asia/Kolkata"
    }
    set({
      employees: existing
        ? employees.map((item) => (item.id === id ? employee : item))
        : [employee, ...employees]
    })
    return employee
  }
}))
