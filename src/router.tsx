import { createBrowserRouter } from "react-router-dom"
import Layout from "@/pages/_layout"
import HomePage from "@/pages/home"
import NotFoundPage from "@/pages/not-found"
import { EmployeesLoading } from "@/components/employees/employees-loading"
import { ModuleLoading } from "@/components/shared/module-loading"

// IMPORTANT: Do not remove or modify the code below!
// Normalize basename when hosted in Power Apps
const BASENAME = new URL(".", location.href).pathname
if (location.pathname.endsWith("/index.html")) {
  history.replaceState(null, "", BASENAME + location.search + location.hash);
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout showHeader={false} />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "employees", HydrateFallback: EmployeesLoading, lazy: async () => ({ Component: (await import("@/pages/employees")).default }) },
      { path: "attendance", HydrateFallback: ModuleLoading, lazy: async () => ({ Component: (await import("@/pages/attendance")).default }) },
      { path: "payroll", HydrateFallback: ModuleLoading, lazy: async () => ({ Component: (await import("@/pages/payroll")).default }) },
      { path: "leave-requests", HydrateFallback: ModuleLoading, lazy: async () => ({ Component: (await import("@/pages/leaves")).default }) },
      { path: "profile", HydrateFallback: ModuleLoading, lazy: async () => ({ Component: (await import("@/pages/profile")).default }) },
      { path: "settings", HydrateFallback: ModuleLoading, lazy: async () => ({ Component: (await import("@/pages/settings")).default }) },
    ],
  },
], { 
  basename: BASENAME // IMPORTANT: Set basename for proper routing when hosted in Power Apps
})
