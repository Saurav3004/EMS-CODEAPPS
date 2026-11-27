import assert from "node:assert/strict"
import { registerHooks, createRequire } from "node:module"
import { readFileSync, existsSync } from "node:fs"
import { resolve, dirname } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
const workspace = fileURLToPath(new URL("../", import.meta.url))
  .replaceAll("\\", "/")
  .replace(/\/$/, "")
const require = createRequire(pathToFileURL(workspace + "/package.json"))
const ts = require("typescript")
registerHooks({
  resolve(specifier, context, next) {
    let target
    if (specifier.startsWith("@/"))
      target = resolve(workspace, "src", specifier.slice(2))
    else if (specifier.startsWith(".") && context.parentURL?.includes("/src/"))
      target = resolve(dirname(fileURLToPath(context.parentURL)), specifier)
    if (target) {
      if (!existsSync(target)) target += ".ts"
      return next(pathToFileURL(target).href, context)
    }
    return next(specifier, context)
  },
  load(url, context, next) {
    if (
      url.startsWith(pathToFileURL(workspace + "/src/").href) &&
      url.endsWith(".ts")
    )
      return {
        format: "module",
        source: ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), {
          compilerOptions: {
            module: ts.ModuleKind.ESNext,
            target: ts.ScriptTarget.ES2022
          }
        }).outputText,
        shortCircuit: true
      }
    return next(url, context)
  }
})
const { useEmployees } = await import(
  pathToFileURL(workspace + "/src/hooks/use-employees.ts")
)
const { useSession } = await import(
  pathToFileURL(workspace + "/src/stores/session-store.ts")
)
const { useHRStore } = await import(
  pathToFileURL(workspace + "/src/stores/hr-store.ts")
)
const {
  attendanceRepository,
  payrollRepository,
  leaveRepository,
  payrollTotals,
  validatePayroll,
  validateLeave
} = await import(pathToFileURL(workspace + "/src/services/hr-repository.ts"))
const { localTimeToISO, workingHours, leaveDays } = await import(
  pathToFileURL(workspace + "/src/lib/hr-format.ts")
)
const pass = (label) => console.log("PASS " + label)
const state = useHRStore.getState()
const ids = new Set(useEmployees.getState().employees.map((e) => e.id))
assert(
  [...state.attendance, ...state.payroll, ...state.leaves].every((r) =>
    ids.has(r.employeeId)
  )
)
pass("all module records reference existing employees")
assert(
  state.attendance
    .filter((r) => r.status === "Absent" || r.status === "On leave")
    .every(
      (r) =>
        r.checkInAt === null &&
        r.checkOutAt === null &&
        r.timeZoneAtCheckIn === null
    )
)
pass("absent and leave records have no fabricated timestamps")
assert.equal(
  localTimeToISO("2026-11-28", "09:00", "Asia/Kolkata"),
  "2026-11-28T03:30:00.000Z"
)
assert.equal(
  localTimeToISO("2026-11-15", "09:00", "America/New_York"),
  "2026-11-15T14:00:00.000Z"
)
assert.equal(
  localTimeToISO("2026-05-01", "09:00", "Europe/London"),
  "2026-05-01T08:00:00.000Z"
)
assert.throws(() => localTimeToISO("2026-03-08", "02:30", "America/New_York"))
pass("UTC conversion handles IANA offsets and nonexistent DST times")
assert.equal(workingHours("2026-11-28T03:30:00Z", "2026-11-28T12:00:00Z"), 8.5)
pass("working hours use timestamp durations")
useSession.getState().setRole("Employee")
assert.throws(() => attendanceRepository.checkOut())
const checkIn = attendanceRepository.checkIn()
assert.equal(checkIn.employeeId, "EMP-0248")
assert.equal(checkIn.timeZoneAtCheckIn, "Asia/Kolkata")
assert.throws(() => attendanceRepository.checkIn())
await new Promise((r) => setTimeout(r, 10))
attendanceRepository.checkOut()
assert.throws(() => attendanceRepository.checkOut())
pass("personal attendance enforces check-in and check-out transitions")
assert.throws(() =>
  attendanceRepository.correct("ATT-0002", {
    checkInAt: null,
    checkOutAt: null,
    timeZoneAtCheckIn: null,
    status: "Absent",
    correctionNote: "test"
  })
)
pass("Admin mutations are unavailable in Employee demo mode")
useSession.getState().setRole("Admin")
attendanceRepository.correct("ATT-0002", {
  checkInAt: null,
  checkOutAt: null,
  timeZoneAtCheckIn: null,
  status: "Absent",
  correctionNote: "Reader was offline."
})
assert.equal(
  useHRStore.getState().attendance.find((r) => r.id === "ATT-0002").checkInAt,
  null
)
assert.throws(() =>
  attendanceRepository.correct("ATT-0002", {
    checkInAt: "2026-11-28T03:30:00Z",
    checkOutAt: null,
    timeZoneAtCheckIn: "Asia/Kolkata",
    status: "Absent",
    correctionNote: "invalid"
  })
)
pass("attendance correction validates status and times")
assert.deepEqual(
  payrollTotals({
    basicPay: 52000.1,
    allowances: 6500.2,
    bonus: 2500.3,
    totalDeductions: 3200.1
  }),
  { grossPay: 61000.6, netPay: 57800.5 }
)
pass("INR calculations are exact at paise precision")
const pay = {
  employeeId: "EMP-0240",
  payPeriodStart: "2026-12-01",
  payPeriodEnd: "2026-12-31",
  basicPay: 60000,
  allowances: 6000,
  bonus: 2000,
  totalDeductions: 5000,
  paymentStatus: "Pending",
  paymentDate: null
}
assert(validatePayroll({ ...pay, totalDeductions: 999999 }).totalDeductions)
assert(validatePayroll({ ...pay, basicPay: 1e308 }).basicPay)
assert(validatePayroll({ ...pay, bonus: 0.001 }).bonus)
assert(
  validatePayroll({ ...pay, paymentStatus: "Paid", paymentDate: null })
    .paymentDate
)
const saved = payrollRepository.save(pay)
assert.equal(saved.grossPay, 68000)
assert.equal(saved.netPay, 63000)
assert.equal(saved.payslipPdf, null)
assert.throws(() => payrollRepository.save(pay))
payrollRepository.save(
  { ...pay, paymentStatus: "Paid", paymentDate: "2026-12-31" },
  saved.id
)
assert.equal(
  useHRStore.getState().payroll.find((r) => r.id === saved.id).paymentStatus,
  "Paid"
)
pass("payroll create/edit validates money, payment dates and duplicates")
useSession.getState().setRole("Employee")
assert(
  validateLeave({
    leaveType: "Annual",
    startDate: "2026-12-10",
    endDate: "2026-12-09",
    reason: ""
  }).endDate
)
const leave = leaveRepository.submit({
  leaveType: "Annual",
  startDate: "2026-12-08",
  endDate: "2026-12-10",
  reason: " Family commitment. "
})
assert.equal(leave.employeeId, "EMP-0248")
assert.equal(leave.reason, "Family commitment.")
assert.equal(leaveDays(leave.startDate, leave.endDate), 3)
assert.throws(() => leaveRepository.review(leave.id, "Approved", ""))
pass("leave submission is personal and uses inclusive calendar duration")
useSession.getState().setRole("Admin")
assert.throws(() => leaveRepository.review(leave.id, "Rejected", ""))
leaveRepository.review(leave.id, "Rejected", "Please revise your dates.")
assert.throws(() => leaveRepository.review(leave.id, "Approved", ""))
const reviewed = useHRStore.getState().leaves.find((r) => r.id === leave.id)
assert(reviewed.reviewedBy && reviewed.reviewedOn)
assert.equal(reviewed.adminComments, "Please revise your dates.")
pass("leave review records metadata and prevents repeat decisions")
