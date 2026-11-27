import { create } from "zustand"
import {
  initialAttendance,
  initialLeaves,
  initialPayroll
} from "@/data/hr-sample-data"
import type { AttendanceRecord, LeaveRequest, PayrollRecord } from "@/types/hr"
// Repositories own mutations; components subscribe to this in-memory snapshot.
export const useHRStore = create<{
  attendance: AttendanceRecord[]
  payroll: PayrollRecord[]
  leaves: LeaveRequest[]
}>(() => ({
  attendance: initialAttendance,
  payroll: initialPayroll,
  leaves: initialLeaves
}))
