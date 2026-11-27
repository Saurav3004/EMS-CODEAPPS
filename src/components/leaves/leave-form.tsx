import { useState } from "react"
import { toast } from "sonner"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormDialog, FormField } from "@/components/shared/module-dialog"
import { FilterSelect } from "@/components/shared/filter-controls"
import { leaveDays, mockToday } from "@/lib/hr-format"
import { leaveRepository, validateLeave } from "@/services/hr-repository"
import { leaveTypes } from "@/types/hr"
import type { LeaveInput, LeaveType } from "@/types/hr"
export function LeaveForm({ onClose }: { onClose: () => void }) {
  const [values, setValues] = useState<LeaveInput>({
    leaveType: "Annual",
    startDate: mockToday(),
    endDate: mockToday(),
    reason: ""
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  function submit() {
    const validation = validateLeave(values)
    setErrors(validation)
    if (Object.keys(validation).length) return
    try {
      leaveRepository.submit(values)
      toast.success("Leave request submitted for review.")
      onClose()
    } catch (error) {
      setErrors({ form: (error as Error).message })
    }
  }
  return (
    <FormDialog
      title="Apply for leave"
      description="Tell us when you need time away. Your request will be sent to HR for review."
      onClose={onClose}
      onSubmit={submit}
      saveLabel="Submit request"
      errors={errors}
    >
      <div className="sm:col-span-2">
        <FormField name="leaveType" label="Leave Type" error={errors.leaveType}>
          <FilterSelect
            label="Leave type"
            value={values.leaveType}
            options={leaveTypes.map((value) => ({ value, label: value }))}
            onChange={(value) =>
              setValues((previous) => ({
                ...previous,
                leaveType: value as LeaveType
              }))
            }
          />
        </FormField>
      </div>
      {(["startDate", "endDate"] as const).map((key) => (
        <FormField
          key={key}
          name={key}
          label={key === "startDate" ? "Start Date" : "End Date"}
          error={errors[key]}
        >
          <Input
            id={`field-${key}`}
            type="date"
            value={values[key]}
            aria-invalid={!!errors[key]}
            aria-describedby={errors[key] ? `error-${key}` : undefined}
            onChange={(event) =>
              setValues((previous) => ({
                ...previous,
                [key]: event.target.value
              }))
            }
          />
        </FormField>
      ))}
      <div className="rounded-lg border border-violet-100 bg-violet-50/40 px-4 py-3 text-xs sm:col-span-2">
        Duration:{" "}
        <span className="font-semibold" data-leave-duration>
          {leaveDays(values.startDate, values.endDate)} calendar days
        </span>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Includes both the start and end dates.
        </p>
      </div>
      <div className="sm:col-span-2">
        <FormField name="reason" label="Reason" error={errors.reason}>
          <Textarea
            id="field-reason"
            value={values.reason}
            aria-invalid={!!errors.reason}
            aria-describedby={errors.reason ? "error-reason" : undefined}
            maxLength={1000}
            onChange={(event) =>
              setValues((previous) => ({
                ...previous,
                reason: event.target.value
              }))
            }
            placeholder="Briefly explain your request…"
            className="min-h-28"
          />
        </FormField>
      </div>
    </FormDialog>
  )
}
