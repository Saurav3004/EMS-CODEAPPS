import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  DetailsDialog,
  FormDialog,
  FormField
} from "@/components/shared/module-dialog"
import { FilterSelect } from "@/components/shared/filter-controls"
import {
  DetailFields,
  EmployeeIdentity
} from "@/components/shared/record-display"
import { StatusBadge } from "@/components/shared/status-badge"
import { attendanceRepository } from "@/services/hr-repository"
import {
  dateInZone,
  formatDate,
  formatTimestamp,
  localTimeToISO,
  timeInput,
  workingHours
} from "@/lib/hr-format"
import { attendanceStatuses } from "@/types/hr"
import type {
  AttendanceRecord,
  AttendanceStatus,
  WithEmployee
} from "@/types/hr"
export function AttendanceDetails({
  record,
  onClose,
  onCorrect
}: {
  record: WithEmployee<AttendanceRecord>
  onClose: () => void
  onCorrect?: () => void
}) {
  const zone = record.timeZoneAtCheckIn ?? record.employee.workTimeZone
  return (
    <DetailsDialog
      title="Attendance details"
      description={`${record.id} · ${formatDate(record.attendanceDate)}`}
      onClose={onClose}
      action={onCorrect && <Button onClick={onCorrect}>Correct record</Button>}
    >
      <EmployeeIdentity employee={record.employee} />
      <DetailFields
        fields={[
          { label: "Employee ID", value: record.employeeId },
          { label: "Department", value: record.employee.department },
          {
            label: "Attendance date",
            value: formatDate(record.attendanceDate)
          },
          { label: "Status", value: <StatusBadge status={record.status} /> },
          { label: "Check-in", value: formatTimestamp(record.checkInAt, zone) },
          {
            label: "Check-out",
            value: formatTimestamp(record.checkOutAt, zone)
          },
          {
            label: "Timezone at check-in",
            value: record.timeZoneAtCheckIn ?? "No check-in recorded"
          },
          {
            label: "Working hours",
            value:
              workingHours(record.checkInAt, record.checkOutAt)?.toFixed(2) ??
              "—"
          }
        ]}
      />
      <div className="rounded-lg border bg-muted/40 p-4">
        <h3 className="text-xs font-semibold">Admin correction note</h3>
        <p className="mt-2 whitespace-pre-wrap break-words text-xs text-muted-foreground">
          {record.correctionNote || "No corrections recorded."}
        </p>
      </div>
    </DetailsDialog>
  )
}
export function AttendanceCorrection({
  record,
  onClose
}: {
  record: WithEmployee<AttendanceRecord>
  onClose: () => void
}) {
  const initialZone = record.timeZoneAtCheckIn ?? record.employee.workTimeZone
  const local = (value: string | null) =>
    value
      ? `${dateInZone(new Date(value), initialZone)}T${timeInput(value, initialZone)}`
      : ""
  const [status, setStatus] = useState<AttendanceStatus>(record.status),
    [zone, setZone] = useState(initialZone),
    [checkIn, setCheckIn] = useState(local(record.checkInAt)),
    [checkOut, setCheckOut] = useState(local(record.checkOutAt)),
    [note, setNote] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const present = status === "Present" || status === "Late"
  function submit() {
    const next: Record<string, string> = {}
    let checkInAt: string | null = null,
      checkOutAt: string | null = null
    if (!note.trim()) next.note = "Add a note explaining this correction."
    if (note.length > 1000) next.note = "Use up to 1000 characters."
    try {
      if (present) {
        if (!checkIn || checkIn.split("T")[0] !== record.attendanceDate)
          next.checkIn = "Check-in must be on the attendance date."
        else
          checkInAt = localTimeToISO(
            checkIn.split("T")[0],
            checkIn.split("T")[1],
            zone
          )
        if (checkOut)
          checkOutAt = localTimeToISO(
            checkOut.split("T")[0],
            checkOut.split("T")[1],
            zone
          )
        if (checkOutAt && (!checkInAt || checkOutAt <= checkInAt))
          next.checkOut = "Check-out must be after check-in."
      }
    } catch (error) {
      next.checkIn = (error as Error).message
    }
    setErrors(next)
    if (Object.keys(next).length) return
    try {
      attendanceRepository.correct(record.id, {
        checkInAt,
        checkOutAt,
        timeZoneAtCheckIn: present ? zone : null,
        status,
        correctionNote: note
      })
      toast.success("Attendance correction saved.")
      onClose()
    } catch (error) {
      setErrors({ form: (error as Error).message })
    }
  }
  return (
    <FormDialog
      title="Correct attendance"
      description={`${record.employee.name} · ${formatDate(record.attendanceDate)}. Times use the selected timezone.`}
      onClose={onClose}
      onSubmit={submit}
      saveLabel="Save correction"
      errors={errors}
    >
      <FormField name="status" label="Attendance status">
        <FilterSelect
          label="Attendance status"
          value={status}
          options={attendanceStatuses.map((value) => ({ value, label: value }))}
          onChange={(value) => setStatus(value as AttendanceStatus)}
        />
      </FormField>
      <FormField name="zone" label="Timezone">
        <FilterSelect
          label="Correction timezone"
          value={zone}
          options={[
            ...new Set([
              initialZone,
              "Asia/Kolkata",
              "UTC",
              "Europe/London",
              "America/New_York"
            ])
          ].map((value) => ({ value, label: value }))}
          onChange={setZone}
        />
      </FormField>
      <FormField
        name="checkIn"
        label="Check-in at"
        error={errors.checkIn}
        required={present}
      >
        <Input
          id="field-checkIn"
          aria-invalid={!!errors.checkIn}
          aria-describedby={errors.checkIn ? "error-checkIn" : undefined}
          type="datetime-local"
          value={present ? checkIn : ""}
          disabled={!present}
          onChange={(event) => setCheckIn(event.target.value)}
        />
      </FormField>
      <FormField
        name="checkOut"
        label="Check-out at"
        error={errors.checkOut}
        required={false}
      >
        <Input
          id="field-checkOut"
          aria-invalid={!!errors.checkOut}
          type="datetime-local"
          value={present ? checkOut : ""}
          disabled={!present}
          onChange={(event) => setCheckOut(event.target.value)}
        />
      </FormField>
      <div className="sm:col-span-2">
        <FormField
          name="note"
          label="Admin correction note"
          error={errors.note}
        >
          <Textarea
            id="field-note"
            aria-invalid={!!errors.note}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            maxLength={1000}
            placeholder="Explain what changed and why…"
            className="min-h-24"
          />
        </FormField>
      </div>
    </FormDialog>
  )
}
