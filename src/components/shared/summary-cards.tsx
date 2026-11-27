import { Card } from "@/components/ui/card"
export interface SummaryValue {
  label: string
  value: string | number
  detail?: string
}
export function SummaryCards({
  items,
  label = "Overview"
}: {
  items: SummaryValue[]
  label?: string
}) {
  return (
    <section
      aria-label={label}
      className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-4"
    >
      {items.map((item) => (
        <Card
          key={item.label}
          className="gap-0 rounded-xl px-4 py-4 shadow-[0_2px_3px_0_rgb(25_27_36/0.02)] sm:px-5"
        >
          <h2 className="min-h-8 text-xs font-medium text-muted-foreground">
            {item.label}
          </h2>
          <p
            data-summary={item.label}
            className="mt-1 break-words text-xl leading-tight font-semibold tracking-[-0.025em] tabular-nums sm:text-[26px]"
          >
            {item.value}
          </p>
          {item.detail && (
            <p className="mt-2 text-[11px] text-muted-foreground">
              {item.detail}
            </p>
          )}
        </Card>
      ))}
    </section>
  )
}
