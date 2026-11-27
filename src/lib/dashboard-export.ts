import type { Employee } from "@/components/dashboard/types"

export function exportEmployees(employees: Employee[]) {
  const rows = [
    ["Employee ID", "Name", "Email", "Department", "Job Title", "Employment Status", "Joined"],
    ...employees.map(employee => [employee.id, employee.name, employee.email, employee.department, employee.jobTitle, employee.status, employee.joinedAt]),
  ]
  const csv = rows.map(row => row.map(value => `"${value.replaceAll('"', '""')}"`).join(",")).join("\r\n")
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" }))
  const link = document.createElement("a")
  link.href = url
  link.download = "employeehub-employees.csv"
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
