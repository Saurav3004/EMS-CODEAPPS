import { Card } from "@/components/ui/card"
import { ModulePage } from "@/components/shared/module-page"
import { DetailFields } from "@/components/shared/record-display"
import { FilterSelect } from "@/components/shared/filter-controls"
import { useCurrentUser } from "@/hooks/use-current-user"
import { useSession } from "@/stores/session-store"
import { formatTimestamp, mockNow } from "@/lib/hr-format"
import type { ApplicationRole } from "@/types/hr"
export default function SettingsPage() {
  const user = useCurrentUser(),
    setRole = useSession((state) => state.setRole)
  return (
    <ModulePage
      title="Settings"
      description="Workspace details and development preview controls."
    >
      <Card className="max-w-3xl gap-5 px-5 py-5 shadow-xs">
        <h2 className="text-base font-semibold">Demo workspace</h2>
        <DetailFields
          fields={[
            { label: "Administrator", value: user.name },
            { label: "Work Email", value: user.email },
            { label: "Currency", value: "Indian Rupees (INR)" },
            { label: "Default Time Zone", value: user.workTimeZone },
            {
              label: "Current Mock Time",
              value: formatTimestamp(mockNow().toISOString())
            }
          ]}
        />
        <div className="border-t pt-5">
          <h3 className="mb-3 text-sm font-semibold">Preview role</h3>
          <div className="max-w-52">
            <FilterSelect
              label="Demo role"
              value={user.role}
              options={[
                { value: "Admin", label: "Admin" },
                { value: "Employee", label: "Employee" }
              ]}
              onChange={(value) => setRole(value as ApplicationRole)}
            />
          </div>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            Switch roles to preview each experience. This development control is
            not authentication or a security mechanism. Sample changes and the
            selected role reset when the page is refreshed.
          </p>
        </div>
      </Card>
    </ModulePage>
  )
}
