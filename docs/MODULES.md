# EmployeeHub module preview

EmployeeHub now includes Attendance, Payroll, and Leave Requests for Admin and Employee roles. All operations use local mock data; no authentication, Dataverse calls, APIs, database changes, or new dependencies were introduced.

## Navigation and demo identity

`src/config/current-user.ts` defines the two navigation configurations, the mock administrator, the logged-in employee (`EMP-0248`, Olivia Rhye), and the starting mock clock. The header profile menu contains the **Demo role** switcher. Settings also provides this control.

| Route             | Admin                                   | Employee                                     |
| ----------------- | --------------------------------------- | -------------------------------------------- |
| `/`               | Organization dashboard                  | My Dashboard                                 |
| `/employees`      | Employee management                     | Redirect to My Dashboard                     |
| `/attendance`     | Organization attendance and corrections | Check-in/out and personal history            |
| `/payroll`        | Payroll management                      | Personal pay history and payslip information |
| `/leave-requests` | Request review                          | Apply for leave and personal requests        |
| `/profile`        | Redirect to Dashboard                   | My Profile                                   |
| `/settings`       | Demo workspace settings                 | Redirect to My Dashboard                     |

`RoleGate` uses the centralized navigation configuration and resets transient page state when roles change. `useHRRecords` scopes attendance, payroll, leave, and employee subscriptions before the Employee UI receives records. These controls are for demonstration and are not a security boundary. Future authentication and Dataverse authorization must replace role resolution and enforce access on the server.

## Mock data and operations

- The existing employee store remains the source of employee IDs, names, departments, and profile details. Employee Role and Work Time Zone are now included with default values on new profiles.
- `src/data/hr-sample-data.ts` seeds 140 attendance records, 60 payroll records, and 40 leave requests against the existing 20 sample profiles.
- `src/stores/hr-store.ts` holds the module snapshots. `src/services/hr-repository.ts` owns check-in, check-out, correction, payroll save, leave submission, and one-time review operations.
- Components subscribe to scoped hooks and call repositories rather than modifying fixture arrays.
- All changes survive route and role switching, and reset on a page refresh. The Admin Dashboard retains its layout and derives its counts and recent employees from the current shared state.

## Dates, timestamps, and calculations

- The demo clock starts at **28 November 2026, 09:10 Asia/Kolkata** and advances with elapsed real time. Its configuration is centralized.
- Attendance dates are calendar strings. Check-in/out values are UTC ISO timestamps with a separately captured IANA timezone. Absent and On leave records have no invented working timestamps. Admin corrections accept local date/time values, including overnight check-outs, and convert them to UTC with validation.
- Attendance status and correction notes are frontend classifications/audit annotations. They do not introduce Dataverse columns; their eventual persistence or policy mapping is separate.
- Payroll dates are calendar strings. Currency uses INR. Gross Pay = Basic Pay + Allowances + Bonus; Net Pay = Gross Pay − Deductions. Calculations use integer paise and reject invalid amounts, excess deductions, duplicate employee/period records, and Paid records without a payment date.
- Leave duration includes both start and end dates and is displayed as **calendar days**. Leave balance, accrual, public holiday, and working-day policies are intentionally absent. Reviews capture reviewer, timestamp, decision, and comments; finalized requests cannot be reviewed again.
- No sample PDF is supplied. Payslip information is displayed in a dialog; no PDF download is fabricated.

## UI and verification

All profile displays use the shared initials component. Desktop/tablet tables support sorting and pagination; mobile screens use record cards and a sort selector. Dialog content scrolls within the viewport and review actions wrap on mobile.

Run:

```sh
npm run build
node tests/hr-repository.test.mjs
```

The repository regression test uses Node 24's module hooks and the already-installed TypeScript compiler; it adds no dependencies. It verifies employee references, timestamp invariants, IANA/DST conversion, attendance transitions, monetary validation, and leave review rules in an isolated Node process.

Browser verification covered both role navigations, personal data isolation, check-in/out, corrections, filtered CSV export, payroll create/edit/status changes, leave submission/approval/rejection, existing Employees functionality, and widths from 360 to 1440 pixels. The existing Power Apps Vite configuration, BASENAME normalization, and providers are preserved.
