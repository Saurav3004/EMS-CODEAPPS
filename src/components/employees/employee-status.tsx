import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { EmploymentStatus } from "./types"

const statusStyles: Record<EmploymentStatus, string> = {
  Active: "border-emerald-100 bg-emerald-50 text-emerald-700",
  "On leave": "border-amber-100 bg-amber-50 text-amber-700",
  Inactive: "border-border bg-muted text-muted-foreground",
}

export function EmployeeStatusBadge({ status }: { status: EmploymentStatus }) {
  return <Badge variant="outline" className={cn("gap-1.5 px-2 py-0.5 text-[11px] font-medium", statusStyles[status])}><span className="size-1.5 rounded-full bg-current" aria-hidden="true" />{status}</Badge>
}
