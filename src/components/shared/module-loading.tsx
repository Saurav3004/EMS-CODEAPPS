import { ModulePage } from "./module-page"
import { Skeleton } from "@/components/ui/skeleton"
export function ModuleLoading() {
  return (
    <ModulePage title="EmployeeHub" description="Loading your workspace…">
      <div role="status" aria-label="Loading workspace" className="space-y-4">
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {[0, 1, 2, 3].map((index) => (
            <Skeleton key={index} className="h-28 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-96 rounded-xl" />
      </div>
    </ModulePage>
  )
}
