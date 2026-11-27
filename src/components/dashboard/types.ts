export type EmployeeStatus = "Active" | "Onboarding" | "On leave" | "Inactive"

export interface Employee {
  id: string
  name: string
  firstName?: string
  lastName?: string
  email: string
  avatar: string
  department: string
  jobTitle: string
  status: EmployeeStatus
  joinedAt: string
}

export interface OverviewMetric {
  id: "employees" | "present" | "leave" | "requests"
  label: string
  value: number
  detail: string
  annotation: string
  positive?: boolean
}

export interface AdminProfile {
  name: string
  role: string
  email: string
  avatar: string
}
