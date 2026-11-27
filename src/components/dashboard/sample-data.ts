import type { AdminProfile, Employee, OverviewMetric } from "./types"

// A fixed preview snapshot keeps the sample figures and dates consistent.
export const snapshotDate = "2026-11-28"

export const adminProfile: AdminProfile = {
  name: "Alex Morgan",
  role: "HR Administrator",
  email: "alex.morgan@employeehub.example",
  avatar: ""
}

export const overviewMetrics: OverviewMetric[] = [
  {
    id: "employees",
    label: "Total Employees",
    value: 248,
    detail: "Across 6 departments",
    annotation: "+12 this month",
    positive: true
  },
  {
    id: "present",
    label: "Present Today",
    value: 226,
    detail: "91.1% attendance rate",
    annotation: "+2.4% vs. last week",
    positive: true
  },
  {
    id: "leave",
    label: "On Leave",
    value: 12,
    detail: "8 planned · 4 sick leave",
    annotation: "4.8% of your team"
  },
  {
    id: "requests",
    label: "Pending Leave Requests",
    value: 8,
    detail: "Awaiting your approval",
    annotation: "3 received today"
  }
]

export const employees: Employee[] = [
  {
    id: "EMP-0248",
    name: "Olivia Rhye",
    email: "olivia.rhye@employeehub.example",
    avatar: "",
    department: "Design",
    jobTitle: "Senior Product Designer",
    status: "Active",
    joinedAt: "2026-11-27"
  },
  {
    id: "EMP-0247",
    name: "Phoenix Baker",
    email: "phoenix.baker@employeehub.example",
    avatar: "",
    department: "Engineering",
    jobTitle: "Frontend Developer",
    status: "Onboarding",
    joinedAt: "2026-11-26"
  },
  {
    id: "EMP-0246",
    name: "Lana Steiner",
    email: "lana.steiner@employeehub.example",
    avatar: "",
    department: "People & Culture",
    jobTitle: "HR Business Partner",
    status: "Active",
    joinedAt: "2026-11-24"
  },
  {
    id: "EMP-0245",
    name: "Demi Wilkinson",
    email: "demi.wilkinson@employeehub.example",
    avatar: "",
    department: "Marketing",
    jobTitle: "Marketing Manager",
    status: "On leave",
    joinedAt: "2026-11-23"
  },
  {
    id: "EMP-0244",
    name: "Drew Cano",
    email: "drew.cano@employeehub.example",
    avatar: "",
    department: "Engineering",
    jobTitle: "Backend Developer",
    status: "Active",
    joinedAt: "2026-11-20"
  },
  {
    id: "EMP-0243",
    name: "Natali Craig",
    email: "natali.craig@employeehub.example",
    avatar: "",
    department: "Finance",
    jobTitle: "Financial Analyst",
    status: "Active",
    joinedAt: "2026-11-18"
  },
  {
    id: "EMP-0242",
    name: "Orlando Diggs",
    email: "orlando.diggs@employeehub.example",
    avatar: "",
    department: "Operations",
    jobTitle: "Operations Coordinator",
    status: "Onboarding",
    joinedAt: "2026-11-16"
  },
  {
    id: "EMP-0241",
    name: "Andi Lane",
    email: "andi.lane@employeehub.example",
    avatar: "",
    department: "Design",
    jobTitle: "UX Researcher",
    status: "Active",
    joinedAt: "2026-11-14"
  }
]
