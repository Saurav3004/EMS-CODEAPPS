import type { Employee } from "@/components/dashboard/types"

export const departments = [
  "Design",
  "Engineering",
  "Finance",
  "Marketing",
  "Operations",
  "People & Culture"
] as const
export const employmentTypes = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship"
] as const
export const employmentStatuses = ["Active", "On leave", "Inactive"] as const

export type Department = (typeof departments)[number]
export type EmploymentType = (typeof employmentTypes)[number]
export type EmploymentStatus = (typeof employmentStatuses)[number]

export interface EmployeeFormValues {
  firstName: string
  lastName: string
  email: string
  department: string
  jobTitle: string
  employmentType: EmploymentType
  status: EmploymentStatus
  joinedAt: string
  workPhone: string
}

export interface DirectoryEmployee
  extends
    Omit<Employee, "status" | "firstName" | "lastName">,
    EmployeeFormValues {
  employeeRole: "Admin" | "Employee"
  workTimeZone: string
}

export type EmployeeFormErrors = Partial<
  Record<keyof EmployeeFormValues, string>
>

export type EmployeeDialogState =
  | { kind: "add" }
  | { kind: "view" | "edit"; id: string }
  | null
