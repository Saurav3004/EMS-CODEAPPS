import { useRef, useState, type ReactNode } from "react"
import { Pencil, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { normalizeEmployee, validateEmployee } from "@/lib/employee-validation"
import { departments, employmentStatuses, employmentTypes } from "./types"
import type { DirectoryEmployee, EmployeeFormErrors, EmployeeFormValues } from "./types"

interface EmployeeFormDialogProps {
  employee?: DirectoryEmployee
  employees: DirectoryEmployee[]
  onClose: () => void
  onSave: (values: EmployeeFormValues, id?: string) => void
}

function initialValues(employee?: DirectoryEmployee): EmployeeFormValues {
  const parts = new Intl.DateTimeFormat("en", { timeZone: "Asia/Calcutta", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date())
  const today = ["year", "month", "day"].map(type => parts.find(part => part.type === type)?.value).join("-")
  return {
    firstName: employee?.firstName ?? "", lastName: employee?.lastName ?? "",
    email: employee?.email ?? "", department: employee?.department ?? "",
    jobTitle: employee?.jobTitle ?? "", employmentType: employee?.employmentType ?? "Full-time",
    status: employee?.status ?? "Active", joinedAt: employee?.joinedAt ?? today,
    workPhone: employee?.workPhone ?? "",
  }
}

function FormField({ field, label, error, optional, children }: { field: keyof EmployeeFormValues; label: string; error?: string; optional?: boolean; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={`employee-${field}`} className="text-xs font-medium">{label}{optional ? <span className="font-normal text-muted-foreground">(optional)</span> : <span className="text-primary" aria-hidden="true">*</span>}</Label>
      {children}
      {error && <p id={`employee-${field}-error`} className="text-[11px] leading-4 text-destructive">{error}</p>}
    </div>
  )
}

export function EmployeeFormDialog({ employee, employees, onClose, onSave }: EmployeeFormDialogProps) {
  const [values, setValues] = useState(() => initialValues(employee))
  const [errors, setErrors] = useState<EmployeeFormErrors>({})
  const formRef = useRef<HTMLFormElement>(null)
  const Icon = employee ? Pencil : UserPlus

  function updateField<K extends keyof EmployeeFormValues>(field: K, value: EmployeeFormValues[K]) {
    setValues(previous => ({ ...previous, [field]: value }))
    setErrors(previous => ({ ...previous, [field]: undefined }))
  }

  function fieldProps(field: keyof EmployeeFormValues) {
    return { id: `employee-${field}`, name: field, "aria-invalid": !!errors[field], "aria-describedby": errors[field] ? `employee-${field}-error` : undefined }
  }

  function textField(field: keyof EmployeeFormValues, label: string, placeholder: string, type = "text", optional = false) {
    return (
      <FormField field={field} label={label} error={errors[field]} optional={optional}>
        <Input {...fieldProps(field)} value={values[field]} type={type} placeholder={placeholder} required={!optional} maxLength={field === "email" ? 254 : field === "jobTitle" ? 100 : field === "workPhone" ? 25 : 50} autoComplete={field === "firstName" ? "given-name" : field === "lastName" ? "family-name" : field === "email" ? "email" : field === "workPhone" ? "tel" : "off"} onChange={event => updateField(field, event.target.value as EmployeeFormValues[typeof field])} className="h-10 rounded-lg shadow-none" />
      </FormField>
    )
  }

  function selectField<K extends "department" | "employmentType" | "status">(field: K, label: string, options: readonly string[]) {
    return (
      <FormField field={field} label={label} error={errors[field]}>
        <Select value={values[field]} onValueChange={value => updateField(field, value as EmployeeFormValues[K])} required name={field}>
          <SelectTrigger {...fieldProps(field)} aria-required="true" className="w-full rounded-lg text-xs shadow-none data-[size=default]:h-10"><SelectValue placeholder={`Select ${label.toLowerCase()}`} /></SelectTrigger>
          <SelectContent className="rounded-lg">{options.map(option => <SelectItem key={option} value={option} className="text-xs">{option}</SelectItem>)}</SelectContent>
        </Select>
      </FormField>
    )
  }

  return (
    <Dialog open onOpenChange={open => { if (!open) onClose() }}>
      <DialogContent className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-xl p-0 sm:max-w-[640px]">
        <div className="shrink-0 border-b px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-lg bg-violet-50 text-primary"><Icon className="size-4" aria-hidden="true" /></span><div><DialogTitle className="text-lg tracking-tight">{employee ? "Edit Employee" : "Add Employee"}</DialogTitle><DialogDescription className="mt-1.5 text-xs">{employee ? "Keep your team’s information up to date." : "A new person. A new possibility. Add them to your team."}</DialogDescription></div></div>
        </div>
        <form ref={formRef} noValidate className="flex min-h-0 flex-col" onSubmit={event => {
          event.preventDefault()
          const normalized = normalizeEmployee(values)
          const validation = validateEmployee(normalized, employees, employee?.id)
          setErrors(validation)
          const firstError = Object.keys(validation)[0]
          if (firstError) formRef.current?.querySelector<HTMLElement>(`[id="employee-${firstError}"]`)?.focus()
          else onSave(normalized, employee?.id)
        }}>
          <div className="min-h-0 overflow-y-auto px-5 py-5 sm:px-6">
            <p className="mb-5 text-[11px] text-muted-foreground">Fields marked <span className="text-primary">*</span> are required.</p>
            {Object.values(errors).some(Boolean) && <p role="alert" className="mb-4 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-xs text-destructive">Please review the highlighted fields.</p>}
            <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
              {textField("firstName", "First Name", "e.g. Olivia")}
              {textField("lastName", "Last Name", "e.g. Rhye")}
              {textField("email", "Work Email", "name@company.com", "email")}
              {textField("workPhone", "Work Phone", "+1 415 555 0100", "tel", true)}
              {selectField("department", "Department", departments)}
              {textField("jobTitle", "Job Title", "e.g. Product Designer")}
              {selectField("employmentType", "Employment Type", employmentTypes)}
              {selectField("status", "Employment Status", employmentStatuses)}
              {textField("joinedAt", "Date of Joining", "", "date")}
            </div>
          </div>
          <div className="flex shrink-0 items-center justify-end gap-2 border-t bg-[#fcfcfd] px-5 py-4 sm:px-6">
            <Button variant="outline" type="button" onClick={onClose} className="h-10 rounded-lg">Cancel</Button>
            <Button type="submit" className="h-10 rounded-lg px-5">Save Employee</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
