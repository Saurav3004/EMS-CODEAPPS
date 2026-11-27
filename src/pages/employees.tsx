import { useCallback, useEffect, useState } from "react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { EmployeeDetailsDialog } from "@/components/employees/employee-details-dialog"
import { EmployeeDirectory } from "@/components/employees/employee-directory"
import { EmployeeFormDialog } from "@/components/employees/employee-form-dialog"
import { EmployeeSummary } from "@/components/employees/employee-summary"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useEmployees } from "@/hooks/use-employees"
import type { DirectoryEmployee, EmployeeDialogState, EmployeeFormValues } from "@/components/employees/types"

export default function EmployeesPage() {
  const employees = useEmployees(state => state.employees)
  const saveEmployee = useEmployees(state => state.saveEmployee)
  const [dialog, setDialog] = useState<EmployeeDialogState>(null)
  const selected = dialog && dialog.kind !== "add" ? employees.find(employee => employee.id === dialog.id) : undefined
  const viewEmployee = useCallback((employee: DirectoryEmployee) => setDialog({ kind: "view", id: employee.id }), [])
  const editEmployee = useCallback((employee: DirectoryEmployee) => setDialog({ kind: "edit", id: employee.id }), [])

  useEffect(() => {
    const previousTitle = document.title
    document.title = "Employees | EmployeeHub"
    return () => { document.title = previousTitle }
  }, [])

  function handleSave(values: EmployeeFormValues, id?: string) {
    const employee = saveEmployee(values, id)
    setDialog(null)
    toast.success(id ? `${employee.name} has been updated.` : `${employee.name} has been added to your team.`)
  }

  return (
    <DashboardShell title="Employees" context="Directory">
      <div className="mx-auto w-full max-w-[1600px] space-y-6 px-4 py-7 sm:px-7 lg:px-9 lg:py-8">
        <section className="flex flex-wrap items-center justify-between gap-4" aria-labelledby="employees-title">
          <div><div className="flex flex-wrap items-center gap-3"><h1 id="employees-title" className="text-[26px] font-semibold tracking-[-0.035em] sm:text-[30px]">Employees</h1><Badge variant="outline" className="border-violet-100 bg-violet-50 px-2.5 py-1 text-[11px] text-primary">{employees.length} employees</Badge></div><p className="mt-1.5 text-sm text-muted-foreground">Manage your organization’s employees.</p></div>
          <Button onClick={() => setDialog({ kind: "add" })} className="h-10 rounded-lg px-4 shadow-xs"><Plus aria-hidden="true" />Add Employee</Button>
        </section>
        <EmployeeSummary employees={employees} />
        <EmployeeDirectory employees={employees} onView={viewEmployee} onEdit={editEmployee} />
        <footer className="flex items-center justify-between pb-1 text-xs text-muted-foreground"><p>Thoughtfully managing people. Every day.</p><span className="hidden sm:inline">EmployeeHub · Sample workspace</span></footer>
      </div>
      {(dialog?.kind === "add" || (dialog?.kind === "edit" && selected)) && <EmployeeFormDialog key={dialog.kind === "add" ? "add" : selected?.id} employee={dialog.kind === "edit" ? selected : undefined} employees={employees} onClose={() => setDialog(null)} onSave={handleSave} />}
      {dialog?.kind === "view" && selected && <EmployeeDetailsDialog employee={selected} onClose={() => setDialog(null)} onEdit={() => editEmployee(selected)} />}
    </DashboardShell>
  )
}
