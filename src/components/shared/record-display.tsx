import type { ReactNode } from "react"
import type { DirectoryEmployee } from "@/components/employees/types"
import { InitialsAvatar } from "./initials-avatar"
export interface DetailField {
  label: string
  value: ReactNode
}
export function EmployeeIdentity({
  employee
}: {
  employee: DirectoryEmployee
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <InitialsAvatar
        name={employee.name}
        firstName={employee.firstName}
        lastName={employee.lastName}
        className="size-9"
      />
      <div className="min-w-0">
        <p className="text-xs font-semibold">{employee.name}</p>
        <p
          className="mt-1 max-w-48 truncate text-[10px] text-muted-foreground"
          title={employee.email}
        >
          {employee.email}
        </p>
      </div>
    </div>
  )
}
export function DetailFields({ fields }: { fields: DetailField[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-5 gap-y-4 text-xs">
      {fields.map((field) => (
        <div key={field.label}>
          <dt className="text-[10px] text-muted-foreground">{field.label}</dt>
          <dd className="mt-1.5 break-words font-medium">{field.value}</dd>
        </div>
      ))}
    </dl>
  )
}
export function RecordCard({
  title,
  status,
  fields,
  actions
}: {
  title: ReactNode
  status?: ReactNode
  fields: DetailField[]
  actions?: ReactNode
}) {
  return (
    <article className="border-b px-5 py-5">
      <div className="mb-4 flex items-start justify-between gap-2">
        <div className="min-w-0">
          {title}
          {status && <div className="mt-2">{status}</div>}
        </div>
        {actions}
      </div>
      <DetailFields fields={fields} />
    </article>
  )
}
