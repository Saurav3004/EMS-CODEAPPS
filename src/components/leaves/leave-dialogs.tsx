import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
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
import { formatDate, formatTimestamp, leaveDays } from "@/lib/hr-format"
import { mockSessionConfig } from "@/config/current-user"
import { leaveRepository } from "@/services/hr-repository"
import type { LeaveRequest, LeaveStatus, WithEmployee } from "@/types/hr"
type Decision = Exclude<LeaveStatus, "Submitted">
export function LeaveDetails({
  record,
  onClose,
  onReview
}: {
  record: WithEmployee<LeaveRequest>
  onClose: () => void
  onReview?: (decision: Decision) => void
}) {
  return (
    <DetailsDialog
      title="Leave request details"
      description={`${record.id} · ${record.leaveType} leave`}
      onClose={onClose}
      action={
        onReview &&
        record.requestStatus === "Submitted" && (
          <>
            <Button variant="outline" onClick={() => onReview("Rejected")}>
              Reject request
            </Button>
            <Button onClick={() => onReview("Approved")}>
              Approve request
            </Button>
          </>
        )
      }
    >
      <EmployeeIdentity employee={record.employee} />
      <DetailFields
        fields={[
          { label: "Employee ID", value: record.employeeId },
          { label: "Department", value: record.employee.department },
          { label: "Start Date", value: formatDate(record.startDate) },
          { label: "End Date", value: formatDate(record.endDate) },
          {
            label: "Total Days",
            value: `${leaveDays(record.startDate, record.endDate)} calendar days`
          },
          {
            label: "Request Status",
            value: <StatusBadge status={record.requestStatus} />
          },
          { label: "Submitted On", value: formatTimestamp(record.submittedOn) },
          { label: "Reviewed On", value: formatTimestamp(record.reviewedOn) },
          {
            label: "Reviewed By",
            value:
              record.reviewedBy === mockSessionConfig.admin.id
                ? mockSessionConfig.admin.name
                : (record.reviewedBy ?? "Awaiting review")
          }
        ]}
      />
      <div className="rounded-lg border bg-muted/40 p-4">
        <h3 className="text-xs font-semibold">Reason</h3>
        <p className="mt-2 whitespace-pre-wrap break-words text-xs text-muted-foreground">
          {record.reason}
        </p>
      </div>
      <div>
        <h3 className="text-xs font-semibold">Admin comments</h3>
        <p className="mt-2 whitespace-pre-wrap break-words text-xs text-muted-foreground">
          {record.adminComments || "No comments yet."}
        </p>
      </div>
    </DetailsDialog>
  )
}
export function LeaveReview({
  record,
  decision: initialDecision,
  onClose
}: {
  record: WithEmployee<LeaveRequest>
  decision: Decision
  onClose: () => void
}) {
  const [decision, setDecision] = useState(initialDecision),
    [comments, setComments] = useState(""),
    [errors, setErrors] = useState<Record<string, string>>({})
  function submit() {
    if (decision === "Rejected" && !comments.trim()) {
      setErrors({ comments: "Explain the reason for rejection." })
      return
    }
    try {
      leaveRepository.review(record.id, decision, comments)
      toast.success(
        decision === "Approved"
          ? "Leave request approved."
          : "Leave request rejected."
      )
      onClose()
    } catch (error) {
      setErrors({ form: (error as Error).message })
    }
  }
  return (
    <FormDialog
      title="Review leave request"
      description={`${record.employee.name} · ${record.leaveType} · ${formatDate(record.startDate)} – ${formatDate(record.endDate)}`}
      onClose={onClose}
      onSubmit={submit}
      saveLabel={decision === "Approved" ? "Approve request" : "Reject request"}
      errors={errors}
    >
      <div className="sm:col-span-2">
        <FormField name="decision" label="Decision">
          <FilterSelect
            label="Review decision"
            value={decision}
            options={[
              { value: "Approved", label: "Approve" },
              { value: "Rejected", label: "Reject" }
            ]}
            onChange={(value) => setDecision(value as Decision)}
          />
        </FormField>
      </div>
      <div className="sm:col-span-2">
        <FormField
          name="comments"
          label="Admin Comments"
          required={decision === "Rejected"}
          error={errors.comments}
        >
          <Textarea
            id="field-comments"
            aria-invalid={!!errors.comments}
            value={comments}
            onChange={(event) => setComments(event.target.value)}
            maxLength={1000}
            placeholder={
              decision === "Rejected"
                ? "Explain why the request cannot be approved…"
                : "Add a helpful comment (optional)…"
            }
            className="min-h-28"
          />
        </FormField>
      </div>
    </FormDialog>
  )
}
