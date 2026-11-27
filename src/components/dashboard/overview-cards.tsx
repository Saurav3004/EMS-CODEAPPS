import { ArrowUpRight, CalendarClock, ClipboardCheck, Clock3, UsersRound } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { OverviewMetric } from "./types"

const metricIcons = { employees: UsersRound, present: ClipboardCheck, leave: CalendarClock, requests: Clock3 }

export function OverviewCards({ metrics }: { metrics: OverviewMetric[] }) {
  return (
    <section aria-label="Employee overview" className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 xl:grid-cols-4">
      {metrics.map(metric => {
        const Icon = metricIcons[metric.id]
        return (
          <Card key={metric.id} className="gap-0 rounded-xl py-0 shadow-[0_2px_3px_0_rgb(25_27_36/0.02)]">
            <CardContent className="px-4 pt-5 pb-4 sm:px-5">
              <div className="flex min-h-9 items-center justify-between gap-2 sm:min-h-8"><h2 className="text-xs font-medium text-muted-foreground">{metric.label}</h2><span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f4f0ff] text-primary"><Icon className="size-4" aria-hidden="true" /></span></div>
              <p className="mt-3 text-[34px] leading-none font-semibold tracking-[-0.04em] tabular-nums">{metric.value}</p>
              <p className="mt-2 text-[11px] text-muted-foreground">{metric.detail}</p>
              <div className="mt-4 flex min-h-7 items-center gap-1.5 border-t pt-3 text-[10px] font-medium">
                {metric.positive ? <><ArrowUpRight className="size-3 text-emerald-600" aria-hidden="true" /><span className="text-emerald-700">{metric.annotation}</span></> : <><span className="size-1.5 rounded-full bg-primary/60" /><span className="text-muted-foreground">{metric.annotation}</span></>}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </section>
  )
}
