import { initialEmployees } from "@/components/employees/sample-data"
import { localTimeToISO } from "@/lib/hr-format"
import type {
  AttendanceRecord,
  AttendanceStatus,
  LeaveRequest,
  PayrollRecord
} from "@/types/hr"
const dates = [
  "2026-11-28",
  "2026-11-27",
  "2026-11-26",
  "2026-11-25",
  "2026-11-24",
  "2026-11-23",
  "2026-11-20"
]
export const initialAttendance: AttendanceRecord[] = dates.flatMap(
  (date, day) =>
    initialEmployees.map((employee, index) => {
      const statuses: AttendanceStatus[] = [
        "Present",
        "Present",
        "Late",
        "Absent",
        "On leave"
      ]
      const status =
        employee.status === "Inactive" || (day === 0 && index === 0)
          ? "Absent"
          : day === 0 && employee.status === "On leave"
            ? "On leave"
            : statuses[(index + day) % statuses.length]
      const present = status === "Present" || status === "Late"
      return {
        id: `ATT-${String(day * initialEmployees.length + index + 1).padStart(4, "0")}`,
        employeeId: employee.id,
        attendanceDate: date,
        checkInAt: present
          ? localTimeToISO(
              date,
              status === "Late" ? "09:40" : "09:00",
              employee.workTimeZone
            )
          : null,
        checkOutAt:
          present && day > 0
            ? localTimeToISO(date, "17:30", employee.workTimeZone)
            : null,
        timeZoneAtCheckIn: present ? employee.workTimeZone : null,
        status,
        correctionNote: ""
      }
    })
)
export const initialPayroll: PayrollRecord[] = ["11", "10", "09"].flatMap(
  (month, period) =>
    initialEmployees.map((employee, index) => {
      const basicPay =
        employee.employmentType === "Internship"
          ? 18000
          : employee.employmentType === "Part-time"
            ? 28000
            : 52000 + index * 2250
      const allowances = 6500,
        bonus = period === 1 ? 2500 : 0,
        totalDeductions = 3200,
        grossPay = basicPay + allowances + bonus
      const paid = period > 0 || (index > 0 && index % 3 === 0)
      return {
        id: `PAY-${String(period * initialEmployees.length + index + 1).padStart(4, "0")}`,
        employeeId: employee.id,
        payPeriodStart: `2026-${month}-01`,
        payPeriodEnd: `2026-${month}-${month === "10" ? "31" : "30"}`,
        basicPay,
        allowances,
        bonus,
        grossPay,
        totalDeductions,
        netPay: grossPay - totalDeductions,
        paymentStatus: paid ? "Paid" : "Pending",
        paymentDate: paid
          ? period === 0
            ? "2026-11-28"
            : `2026-${month}-${month === "10" ? "31" : "30"}`
          : null,
        payslipPdf: null
      }
    })
)
export const initialLeaves: LeaveRequest[] = initialEmployees.flatMap(
  (employee, index) => [
    {
      id: `LEV-${String(index * 2 + 1).padStart(4, "0")}`,
      employeeId: employee.id,
      leaveType: (["Annual", "Sick", "Casual", "Unpaid", "Other"] as const)[
        index % 5
      ],
      startDate: "2026-12-02",
      endDate: "2026-12-04",
      reason:
        "Planned time away with family. Handover will be completed before leave.",
      requestStatus: "Submitted" as const,
      submittedOn: "2026-11-27T08:00:00Z",
      reviewedBy: null,
      reviewedOn: null,
      adminComments: ""
    },
    {
      id: `LEV-${String(index * 2 + 2).padStart(4, "0")}`,
      employeeId: employee.id,
      leaveType: "Sick" as const,
      startDate: "2026-11-12",
      endDate: "2026-11-13",
      reason: "Medical rest as advised by my doctor.",
      requestStatus:
        index % 4 === 1 ? ("Rejected" as const) : ("Approved" as const),
      submittedOn: "2026-11-11T06:30:00Z",
      reviewedBy: "mock-admin-alex",
      reviewedOn: "2026-11-11T08:30:00Z",
      adminComments:
        index % 4 === 1
          ? "Please clarify these dates with HR and submit a new request."
          : "Approved. Wishing you a quick recovery."
    }
  ]
)
