import { format, parseISO } from "date-fns"
import { PersonAvatar } from "@/components/dashboard/person-avatar"
import { EmployeeActions, type EmployeeActionProps } from "./employee-actions"
import { EmployeeStatusBadge } from "./employee-status"
import type { DirectoryEmployee } from "./types"

export function EmployeeMobileList({
  employees,
  ...actions
}: EmployeeActionProps & { employees: DirectoryEmployee[] }) {
  return (
    <div className="divide-y md:hidden" aria-label="Employee directory cards">
      {employees.map((employee) => (
        <article
          key={employee.id}
          className="px-5 py-5"
          aria-label={employee.name}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <PersonAvatar
                name={employee.name}
                firstName={employee.firstName}
                lastName={employee.lastName}
                src={employee.avatar}
              />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold">{employee.name}</h3>
                <p className="mt-1 break-all text-[11px] text-muted-foreground">
                  {employee.email}
                </p>
              </div>
            </div>
            <EmployeeActions employee={employee} {...actions} />
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <span className="text-[11px] text-muted-foreground tabular-nums">
              {employee.id}
            </span>
            <EmployeeStatusBadge status={employee.status} />
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
            <div>
              <dt className="text-[10px] text-muted-foreground">Department</dt>
              <dd className="mt-1">{employee.department}</dd>
            </div>
            <div>
              <dt className="text-[10px] text-muted-foreground">Job title</dt>
              <dd className="mt-1">{employee.jobTitle}</dd>
            </div>
            <div>
              <dt className="text-[10px] text-muted-foreground">
                Employment type
              </dt>
              <dd className="mt-1">{employee.employmentType}</dd>
            </div>
            <div>
              <dt className="text-[10px] text-muted-foreground">
                Joining date
              </dt>
              <dd className="mt-1">
                <time dateTime={employee.joinedAt}>
                  {format(parseISO(employee.joinedAt), "dd MMM yyyy")}
                </time>
              </dd>
            </div>
          </dl>
        </article>
      ))}
    </div>
  )
}
