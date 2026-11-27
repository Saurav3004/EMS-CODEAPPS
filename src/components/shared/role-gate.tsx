import { Fragment, type ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { roleNavigation } from "@/config/current-user"
import { useCurrentUser } from "@/hooks/use-current-user"
export function RoleGate({ children }: { children: ReactNode }) {
  const { role } = useCurrentUser(),
    { pathname } = useLocation()
  if (!roleNavigation[role].some((item) => item.path === pathname))
    return <Navigate to="/" replace />
  return <Fragment key={role}>{children}</Fragment>
}
