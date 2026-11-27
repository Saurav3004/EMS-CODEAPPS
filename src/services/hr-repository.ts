import { getCurrentUser } from "@/hooks/use-current-user"
import { useEmployees } from "@/hooks/use-employees"
import { useHRStore } from "@/stores/hr-store"
import { attendanceStatuses, leaveTypes, paymentStatuses } from "@/types/hr"
import type {
  AttendanceRecord,
  LeaveInput,
  LeaveStatus,
  PayrollInput,
  PayrollRecord
} from "@/types/hr"
import { dateInZone, leaveDays, mockNow, validDate } from "@/lib/hr-format"
function requireAdmin() {
  const user = getCurrentUser()
  if (user.role !== "Admin")
    throw new Error("This action is available in Admin mode.")
  return user
}
function requireEmployee() {
  const user = getCurrentUser()
  if (user.role !== "Employee" || !user.employeeId)
    throw new Error("Switch to Employee mode for this action.")
  return user
}
const nextId = (prefix: string, records: { id: string }[]) =>
  `${prefix}-${String(Math.max(0, ...records.map((record) => Number(record.id.split("-")[1]))) + 1).padStart(4, "0")}`
export const attendanceRepository = {
  checkIn() {
    const user = requireEmployee(),
      now = mockNow(),
      date = dateInZone(now, user.workTimeZone),
      attendance = useHRStore.getState().attendance
    const existing = attendance.find(
      (record) =>
        record.employeeId === user.employeeId && record.attendanceDate === date
    )
    if (existing?.checkInAt)
      throw new Error("You have already checked in today.")
    const record: AttendanceRecord = {
      id: existing?.id ?? nextId("ATT", attendance),
      employeeId: user.employeeId!,
      attendanceDate: date,
      checkInAt: now.toISOString(),
      checkOutAt: null,
      timeZoneAtCheckIn: user.workTimeZone,
      status: "Present",
      correctionNote: existing?.correctionNote ?? ""
    }
    useHRStore.setState({
      attendance: existing
        ? attendance.map((item) => (item.id === record.id ? record : item))
        : [record, ...attendance]
    })
    return record
  },
  checkOut() {
    const user = requireEmployee(),
      now = mockNow(),
      date = dateInZone(now, user.workTimeZone),
      attendance = useHRStore.getState().attendance
    const existing = attendance.find(
      (record) =>
        record.employeeId === user.employeeId && record.attendanceDate === date
    )
    if (!existing?.checkInAt || existing.checkOutAt)
      throw new Error("An active check-in is required before checking out.")
    if (now.getTime() <= Date.parse(existing.checkInAt))
      throw new Error("Check-out must occur after check-in.")
    useHRStore.setState({
      attendance: attendance.map((record) =>
        record.id === existing.id
          ? { ...record, checkOutAt: now.toISOString() }
          : record
      )
    })
  },
  correct(
    id: string,
    values: Pick<
      AttendanceRecord,
      | "checkInAt"
      | "checkOutAt"
      | "timeZoneAtCheckIn"
      | "status"
      | "correctionNote"
    >
  ) {
    requireAdmin()
    const attendance = useHRStore.getState().attendance
    const existing = attendance.find((record) => record.id === id)
    if (!existing) throw new Error("Attendance record not found.")
    if (
      !attendanceStatuses.includes(values.status) ||
      !values.correctionNote.trim()
    )
      throw new Error("Select a status and add a correction note.")
    const present = values.status === "Present" || values.status === "Late"
    if (
      present &&
      (!values.checkInAt ||
        !Number.isFinite(Date.parse(values.checkInAt)) ||
        !values.timeZoneAtCheckIn)
    )
      throw new Error(
        "Present and Late records require a valid check-in and timezone."
      )
    if (present) {
      try {
        new Intl.DateTimeFormat("en", { timeZone: values.timeZoneAtCheckIn! })
      } catch {
        throw new Error("Select a valid IANA timezone.")
      }
      if (
        dateInZone(new Date(values.checkInAt!), values.timeZoneAtCheckIn!) !==
        existing.attendanceDate
      )
        throw new Error(
          "Check-in must be on the attendance date in its captured timezone."
        )
    }
    if (!present && (values.checkInAt || values.checkOutAt))
      throw new Error(
        "Absent and On leave records must not contain working times."
      )
    if (!present && values.timeZoneAtCheckIn)
      throw new Error("A timezone at check-in requires a recorded check-in.")
    if (
      values.checkOutAt &&
      (!values.checkInAt ||
        !Number.isFinite(Date.parse(values.checkOutAt)) ||
        Date.parse(values.checkOutAt) <= Date.parse(values.checkInAt))
    )
      throw new Error("Check-out must be after check-in.")
    useHRStore.setState({
      attendance: attendance.map((record) =>
        record.id === id
          ? {
              ...record,
              ...values,
              correctionNote: values.correctionNote.trim()
            }
          : record
      )
    })
  }
}
export function payrollTotals(
  values: Pick<
    PayrollInput,
    "basicPay" | "allowances" | "bonus" | "totalDeductions"
  >
) {
  const grossCents =
    Math.round(values.basicPay * 100) +
    Math.round(values.allowances * 100) +
    Math.round(values.bonus * 100)
  return {
    grossPay: grossCents / 100,
    netPay: (grossCents - Math.round(values.totalDeductions * 100)) / 100
  }
}
export function validatePayroll(values: PayrollInput, editingId?: string) {
  const errors: Record<string, string> = {}
  if (
    !useEmployees
      .getState()
      .employees.some((employee) => employee.id === values.employeeId)
  )
    errors.employeeId = "Select an employee."
  for (const field of [
    "basicPay",
    "allowances",
    "bonus",
    "totalDeductions"
  ] as const) {
    const value = values[field]
    if (
      !Number.isFinite(value) ||
      !Number.isSafeInteger(Math.round(value * 100)) ||
      value < 0 ||
      (field === "basicPay" && value === 0) ||
      Math.abs(value * 100 - Math.round(value * 100)) > 1e-6
    )
      errors[field] = "Enter a valid INR amount with up to two decimal places."
  }
  if (!validDate(values.payPeriodStart))
    errors.payPeriodStart = "Select a valid period start."
  if (
    !validDate(values.payPeriodEnd) ||
    values.payPeriodEnd < values.payPeriodStart
  )
    errors.payPeriodEnd = "Period end must be on or after period start."
  if (payrollTotals(values).netPay < 0)
    errors.totalDeductions = "Deductions cannot exceed gross pay."
  if (!Number.isSafeInteger(Math.round(payrollTotals(values).grossPay * 100)))
    errors.basicPay =
      "The calculated gross pay exceeds the supported currency range."
  if (!paymentStatuses.includes(values.paymentStatus))
    errors.paymentStatus = "Select a payment status."
  if (
    values.paymentStatus === "Paid" &&
    (!values.paymentDate || !validDate(values.paymentDate))
  )
    errors.paymentDate = "Paid payroll requires a valid payment date."
  if (
    useHRStore
      .getState()
      .payroll.some(
        (record) =>
          record.id !== editingId &&
          record.employeeId === values.employeeId &&
          record.payPeriodStart === values.payPeriodStart &&
          record.payPeriodEnd === values.payPeriodEnd
      )
  )
    errors.payPeriodStart =
      "Payroll already exists for this employee and pay period."
  return errors
}
export const payrollRepository = {
  save(values: PayrollInput, id?: string) {
    requireAdmin()
    const errors = validatePayroll(values, id)
    if (Object.keys(errors).length) throw new Error(Object.values(errors)[0])
    const payroll = useHRStore.getState().payroll,
      existing = payroll.find((record) => record.id === id)
    if (id && !existing) throw new Error("Payroll record not found.")
    const record: PayrollRecord = {
      ...values,
      ...payrollTotals(values),
      paymentDate: values.paymentStatus === "Paid" ? values.paymentDate : null,
      id: existing?.id ?? nextId("PAY", payroll),
      payslipPdf: existing?.payslipPdf ?? null
    }
    useHRStore.setState({
      payroll: existing
        ? payroll.map((item) => (item.id === id ? record : item))
        : [record, ...payroll]
    })
    return record
  }
}
export function validateLeave(values: LeaveInput) {
  const errors: Record<string, string> = {}
  if (!leaveTypes.includes(values.leaveType))
    errors.leaveType = "Select a leave type."
  if (!validDate(values.startDate))
    errors.startDate = "Select a valid start date."
  if (!validDate(values.endDate) || values.endDate < values.startDate)
    errors.endDate = "End date must be on or after start date."
  if (!values.reason.trim() || values.reason.trim().length > 1000)
    errors.reason = "Enter a reason using 1–1000 characters."
  return errors
}
export const leaveRepository = {
  submit(values: LeaveInput) {
    const user = requireEmployee(),
      errors = validateLeave(values)
    if (
      Object.keys(errors).length ||
      !leaveDays(values.startDate, values.endDate)
    )
      throw new Error(Object.values(errors)[0] ?? "Select a valid date range.")
    const leaves = useHRStore.getState().leaves
    const record = {
      ...values,
      reason: values.reason.trim(),
      id: nextId("LEV", leaves),
      employeeId: user.employeeId!,
      requestStatus: "Submitted" as const,
      submittedOn: mockNow().toISOString(),
      reviewedBy: null,
      reviewedOn: null,
      adminComments: ""
    }
    useHRStore.setState({ leaves: [record, ...leaves] })
    return record
  },
  review(
    id: string,
    status: Exclude<LeaveStatus, "Submitted">,
    comments: string
  ) {
    const user = requireAdmin(),
      leaves = useHRStore.getState().leaves,
      existing = leaves.find((record) => record.id === id)
    if (!existing || existing.requestStatus !== "Submitted")
      throw new Error(
        "Only submitted requests can be reviewed. This request has already been reviewed."
      )
    if (status !== "Approved" && status !== "Rejected")
      throw new Error("Select an approval decision.")
    if (status === "Rejected" && !comments.trim())
      throw new Error("Provide a comment explaining the rejection.")
    if (comments.length > 1000)
      throw new Error("Use up to 1000 characters for admin comments.")
    useHRStore.setState({
      leaves: leaves.map((record) =>
        record.id === id
          ? {
              ...record,
              requestStatus: status,
              adminComments: comments.trim(),
              reviewedBy: user.id,
              reviewedOn: mockNow().toISOString()
            }
          : record
      )
    })
  }
}
