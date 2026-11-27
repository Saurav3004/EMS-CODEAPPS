import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
const styles: Record<string, string> = {
  Present: "border-emerald-100 bg-emerald-50 text-emerald-700",
  Paid: "border-emerald-100 bg-emerald-50 text-emerald-700",
  Approved: "border-emerald-100 bg-emerald-50 text-emerald-700",
  Absent: "border-rose-100 bg-rose-50 text-rose-700",
  Rejected: "border-rose-100 bg-rose-50 text-rose-700",
  Late: "border-amber-100 bg-amber-50 text-amber-700",
  Pending: "border-amber-100 bg-amber-50 text-amber-700",
  Submitted: "border-violet-100 bg-violet-50 text-violet-700",
  "On leave": "border-amber-100 bg-amber-50 text-amber-700"
}
export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 px-2 py-0.5 text-[11px] font-medium",
        styles[status] ?? "border-border bg-muted text-muted-foreground"
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </Badge>
  )
}
