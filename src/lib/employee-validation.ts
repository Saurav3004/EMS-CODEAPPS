import { format, isValid, parseISO } from "date-fns"
import { departments, employmentStatuses, employmentTypes } from "@/components/employees/types"
import type { DirectoryEmployee, EmployeeFormErrors, EmployeeFormValues } from "@/components/employees/types"

export function normalizeEmployee(values: EmployeeFormValues): EmployeeFormValues {
  return {
    ...values,
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: values.email.trim().toLowerCase(),
    jobTitle: values.jobTitle.trim(),
    workPhone: values.workPhone.trim(),
  }
}

export function validateEmployee(values: EmployeeFormValues, employees: DirectoryEmployee[], editingId?: string): EmployeeFormErrors {
  const errors: EmployeeFormErrors = {}
  for (const key of ["firstName", "lastName"] as const) {
    if (!values[key]) errors[key] = `Enter a ${key === "firstName" ? "first" : "last"} name.`
    else if (values[key].length > 50) errors[key] = "Use 50 characters or fewer."
  }
  if (!values.email) errors.email = "Enter a work email address."
  else if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address, such as name@company.com."
  else if (employees.some(employee => employee.id !== editingId && employee.email.toLowerCase() === values.email.toLowerCase())) errors.email = "An employee with this email address already exists."
  if (!departments.some(department => department === values.department)) errors.department = "Select a department."
  if (!values.jobTitle) errors.jobTitle = "Enter a job title."
  else if (values.jobTitle.length > 100) errors.jobTitle = "Use 100 characters or fewer."
  if (!employmentTypes.includes(values.employmentType)) errors.employmentType = "Select an employment type."
  if (!employmentStatuses.includes(values.status)) errors.status = "Select an employment status."
  const date = parseISO(values.joinedAt)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.joinedAt) || !isValid(date) || format(date, "yyyy-MM-dd") !== values.joinedAt) errors.joinedAt = "Enter a valid joining date."
  const phoneDigits = values.workPhone.replace(/\D/g, "").length
  if (values.workPhone && (!/^\+?[\d\s().-]+$/.test(values.workPhone) || phoneDigits < 7 || phoneDigits > 15)) errors.workPhone = "Enter a phone number with 7–15 digits."
  return errors
}
