import type { DirectoryEmployee } from "@/components/employees/types"
export type ApplicationRole = "Admin" | "Employee"
export interface CurrentUser {
  id: string
  role: ApplicationRole
  name: string
  email: string
  employeeId: string | null
  workTimeZone: string
}
export const attendanceStatuses = [
  "Present",
  "Absent",
  "Late",
  "On leave"
] as const
export type AttendanceStatus = (typeof attendanceStatuses)[number]
export interface AttendanceRecord {
  id: string // Attendance Number in the mock repository.
  employeeId: string
  attendanceDate: string
  checkInAt: string | null // UTC ISO timestamp, not a display-time string.
  checkOutAt: string | null
  timeZoneAtCheckIn: string | null // IANA timezone captured with check-in.
  status: AttendanceStatus // UI classification, separate from the future Dataverse mapping.
  correctionNote: string // Mock audit annotation; not a new Dataverse column.
}
export const paymentStatuses = ["Paid", "Pending"] as const
export type PaymentStatus = (typeof paymentStatuses)[number]
export interface PayrollInput {
  employeeId: string
  payPeriodStart: string
  payPeriodEnd: string
  basicPay: number
  allowances: number
  bonus: number
  totalDeductions: number
  paymentStatus: PaymentStatus
  paymentDate: string | null
}
export interface PayrollRecord extends PayrollInput {
  id: string
  grossPay: number
  netPay: number
  payslipPdf: string | null
}
export const leaveTypes = [
  "Annual",
  "Sick",
  "Casual",
  "Unpaid",
  "Other"
] as const
export const leaveStatuses = ["Submitted", "Approved", "Rejected"] as const
export type LeaveType = (typeof leaveTypes)[number]
export type LeaveStatus = (typeof leaveStatuses)[number]
export interface LeaveInput {
  leaveType: LeaveType
  startDate: string
  endDate: string
  reason: string
}
export interface LeaveRequest extends LeaveInput {
  id: string
  employeeId: string
  requestStatus: LeaveStatus
  submittedOn: string
  reviewedBy: string | null
  reviewedOn: string | null
  adminComments: string
}
export type WithEmployee<T> = T & { employee: DirectoryEmployee }
