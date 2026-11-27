import { format, parseISO } from "date-fns"
import { Mail, Pencil, Phone } from "lucide-react"
import { PersonAvatar } from "@/components/dashboard/person-avatar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle
} from "@/components/ui/dialog"
import { EmployeeStatusBadge } from "./employee-status"
import type { DirectoryEmployee } from "./types"

export function EmployeeDetailsDialog({
  employee,
  onClose,
  onEdit
}: {
  employee: DirectoryEmployee
  onClose: () => void
  onEdit: () => void
}) {
  const details = [
    ["Employee ID", employee.id],
    ["Department", employee.department],
    ["Job Title", employee.jobTitle],
    ["Employment Type", employee.employmentType],
    ["Joining Date", format(parseISO(employee.joinedAt), "dd MMMM yyyy")],
    ["Employment Status", employee.status]
  ]

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto rounded-xl p-0 sm:max-w-[560px]">
        <div className="border-b px-6 py-5">
          <DialogTitle>Employee Details</DialogTitle>
          <DialogDescription className="mt-1.5 text-xs">
            A closer look at your team member’s profile.
          </DialogDescription>
        </div>
        <div className="px-6 py-6">
          <div className="flex items-center gap-4">
            <PersonAvatar
              name={employee.name}
              firstName={employee.firstName}
              lastName={employee.lastName}
              src={employee.avatar}
              className="size-14 text-base"
            />
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                {employee.name}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {employee.jobTitle}
              </p>
              <div className="mt-2">
                <EmployeeStatusBadge status={employee.status} />
              </div>
            </div>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-5 rounded-xl border bg-[#fafbfc] p-4 text-xs">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[10px] font-medium text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-1.5 break-words font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-6 text-xs font-semibold">Contact information</h3>
          <div className="mt-3 space-y-3 text-xs">
            <a
              href={`mailto:${employee.email}`}
              className="flex items-start gap-2.5 text-muted-foreground hover:text-primary"
            >
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              <span className="break-all">{employee.email}</span>
            </a>
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Phone className="size-4" aria-hidden="true" />
              {employee.workPhone ? (
                <a
                  href={`tel:${employee.workPhone.replace(/[^+\d]/g, "")}`}
                  className="hover:text-primary"
                >
                  {employee.workPhone}
                </a>
              ) : (
                <span>No phone number provided</span>
              )}
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t bg-[#fcfcfd] px-6 py-4">
          <Button
            variant="outline"
            onClick={onClose}
            className="h-10 rounded-lg"
          >
            Close
          </Button>
          <Button onClick={onEdit} className="h-10 rounded-lg">
            <Pencil aria-hidden="true" />
            Edit Employee
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
