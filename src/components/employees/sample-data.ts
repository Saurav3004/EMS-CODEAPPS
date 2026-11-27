import { employees as dashboardEmployees } from "@/components/dashboard/sample-data"
import type { DirectoryEmployee } from "./types"

const additionalEmployees: Omit<
  DirectoryEmployee,
  "employeeRole" | "workTimeZone"
>[] = [
  {
    id: "EMP-0240",
    firstName: "Priya",
    lastName: "Sharma",
    name: "Priya Sharma",
    email: "priya.sharma@employeehub.example",
    avatar: "",
    department: "Engineering",
    jobTitle: "QA Engineer",
    employmentType: "Full-time",
    status: "Active",
    joinedAt: "2026-10-21",
    workPhone: "+91 98765 43210"
  },
  {
    id: "EMP-0239",
    firstName: "James",
    lastName: "Wilson",
    name: "James Wilson",
    email: "james.wilson@employeehub.example",
    avatar: "",
    department: "Finance",
    jobTitle: "Finance Manager",
    employmentType: "Full-time",
    status: "Active",
    joinedAt: "2026-09-14",
    workPhone: "+1 415 555 0139"
  },
  {
    id: "EMP-0238",
    firstName: "Sofia",
    lastName: "Martinez",
    name: "Sofia Martinez",
    email: "sofia.martinez@employeehub.example",
    avatar: "",
    department: "Design",
    jobTitle: "Brand Designer",
    employmentType: "Contract",
    status: "Active",
    joinedAt: "2026-08-10",
    workPhone: "+1 415 555 0138"
  },
  {
    id: "EMP-0237",
    firstName: "Arjun",
    lastName: "Patel",
    name: "Arjun Patel",
    email: "arjun.patel@employeehub.example",
    avatar: "",
    department: "Operations",
    jobTitle: "Operations Manager",
    employmentType: "Full-time",
    status: "On leave",
    joinedAt: "2026-07-06",
    workPhone: "+91 98765 43211"
  },
  {
    id: "EMP-0236",
    firstName: "Grace",
    lastName: "Kim",
    name: "Grace Kim",
    email: "grace.kim@employeehub.example",
    avatar: "",
    department: "Marketing",
    jobTitle: "Content Strategist",
    employmentType: "Part-time",
    status: "Active",
    joinedAt: "2026-06-22",
    workPhone: "+1 415 555 0136"
  },
  {
    id: "EMP-0235",
    firstName: "Ethan",
    lastName: "Brooks",
    name: "Ethan Brooks",
    email: "ethan.brooks@employeehub.example",
    avatar: "",
    department: "Engineering",
    jobTitle: "DevOps Engineer",
    employmentType: "Full-time",
    status: "Active",
    joinedAt: "2026-05-18",
    workPhone: "+1 415 555 0135"
  },
  {
    id: "EMP-0234",
    firstName: "Aisha",
    lastName: "Khan",
    name: "Aisha Khan",
    email: "aisha.khan@employeehub.example",
    avatar: "",
    department: "People & Culture",
    jobTitle: "Talent Acquisition Partner",
    employmentType: "Full-time",
    status: "Active",
    joinedAt: "2026-04-13",
    workPhone: "+91 98765 43212"
  },
  {
    id: "EMP-0233",
    firstName: "Lucas",
    lastName: "Chen",
    name: "Lucas Chen",
    email: "lucas.chen@employeehub.example",
    avatar: "",
    department: "Engineering",
    jobTitle: "Software Engineering Intern",
    employmentType: "Internship",
    status: "Active",
    joinedAt: "2026-03-09",
    workPhone: "+1 415 555 0133"
  },
  {
    id: "EMP-0232",
    firstName: "Maya",
    lastName: "Thompson",
    name: "Maya Thompson",
    email: "maya.thompson@employeehub.example",
    avatar: "",
    department: "Marketing",
    jobTitle: "Growth Specialist",
    employmentType: "Contract",
    status: "Inactive",
    joinedAt: "2025-11-17",
    workPhone: "+1 415 555 0132"
  },
  {
    id: "EMP-0231",
    firstName: "Noah",
    lastName: "Williams",
    name: "Noah Williams",
    email: "noah.williams@employeehub.example",
    avatar: "",
    department: "Finance",
    jobTitle: "Payroll Specialist",
    employmentType: "Part-time",
    status: "Active",
    joinedAt: "2025-10-06",
    workPhone: "+1 415 555 0131"
  },
  {
    id: "EMP-0230",
    firstName: "Isabella",
    lastName: "Rossi",
    name: "Isabella Rossi",
    email: "isabella.rossi@employeehub.example",
    avatar: "",
    department: "Design",
    jobTitle: "Visual Design Intern",
    employmentType: "Internship",
    status: "Active",
    joinedAt: "2025-08-25",
    workPhone: "+39 02 5550 0130"
  },
  {
    id: "EMP-0229",
    firstName: "Oliver",
    lastName: "Davis",
    name: "Oliver Davis",
    email: "oliver.davis@employeehub.example",
    avatar: "",
    department: "Operations",
    jobTitle: "Office Coordinator",
    employmentType: "Full-time",
    status: "Inactive",
    joinedAt: "2025-06-16",
    workPhone: "+1 415 555 0129"
  }
]

export const initialEmployees: DirectoryEmployee[] = [
  ...dashboardEmployees.map(
    (employee, index): DirectoryEmployee => ({
      ...employee,
      firstName: employee.name.split(" ")[0],
      lastName: employee.name.split(" ").slice(1).join(" "),
      employmentType:
        index === 4 ? "Contract" : index === 7 ? "Part-time" : "Full-time",
      status: employee.status === "On leave" ? "On leave" : "Active",
      workPhone: `+1 415 555 01${48 - index}`,
      employeeRole: employee.id === "EMP-0246" ? "Admin" : "Employee",
      workTimeZone: "Asia/Kolkata"
    })
  ),
  ...additionalEmployees.map((employee) => ({
    ...employee,
    employeeRole: "Employee" as const,
    workTimeZone: "Asia/Kolkata"
  }))
]
