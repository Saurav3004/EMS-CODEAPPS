import { Card } from "@/components/ui/card"
import { ModulePage } from "@/components/shared/module-page"
import { DetailFields } from "@/components/shared/record-display"
import { InitialsAvatar } from "@/components/shared/initials-avatar"
import { EmployeeStatusBadge } from "@/components/employees/employee-status"
import { useHRRecords } from "@/hooks/use-hr-records"
import { formatDate } from "@/lib/hr-format"
export default function ProfilePage() {
  const { employees } = useHRRecords(),
    employee = employees[0]
  return (
    <ModulePage
      title="My Profile"
      description="Your employee information and work details."
    >
      {employee ? (
        <Card className="max-w-3xl gap-5 px-5 py-6 shadow-xs sm:px-6">
          <div className="flex items-center gap-4">
            <InitialsAvatar
              firstName={employee.firstName}
              lastName={employee.lastName}
              name={employee.name}
              className="size-14 text-base"
            />
            <div>
              <h2 className="text-xl font-semibold">{employee.name}</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {employee.jobTitle}
              </p>
              <div className="mt-2">
                <EmployeeStatusBadge status={employee.status} />
              </div>
            </div>
          </div>
          <div className="border-t pt-5">
            <DetailFields
              fields={[
                { label: "Employee Number", value: employee.id },
                { label: "Work Email", value: employee.email },
                { label: "First Name", value: employee.firstName },
                { label: "Last Name", value: employee.lastName },
                { label: "Department", value: employee.department },
                { label: "Employee Role", value: employee.employeeRole },
                { label: "Employment Type", value: employee.employmentType },
                {
                  label: "Date of Joining",
                  value: formatDate(employee.joinedAt)
                },
                {
                  label: "Work Phone",
                  value: employee.workPhone || "Not provided"
                },
                { label: "Work Time Zone", value: employee.workTimeZone }
              ]}
            />
          </div>
          <p className="border-t pt-4 text-xs text-muted-foreground">
            Contact HR to update your profile information.
          </p>
        </Card>
      ) : (
        <Card className="p-6 text-sm text-muted-foreground">
          Your employee profile is unavailable in this demo.
        </Card>
      )}
    </ModulePage>
  )
}
