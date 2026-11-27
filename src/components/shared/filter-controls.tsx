import type { ReactNode } from "react"
import { Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
export interface SelectOption {
  value: string
  label: string
}
export function FilterSelect({
  label,
  value,
  options,
  onChange
}: {
  label: string
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        aria-label={label}
        className="h-9 min-w-0 rounded-lg bg-white text-[11px] shadow-none"
      >
        <SelectValue className="min-w-0 truncate" />
      </SelectTrigger>
      <SelectContent className="rounded-lg">
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            className="text-xs"
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
export function FilterBar({
  search,
  onSearch,
  children,
  onClear,
  active
}: {
  search?: string
  onSearch?: (value: string) => void
  children: ReactNode
  onClear: () => void
  active: boolean
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-b px-5 py-4 sm:px-6">
      {onSearch && (
        <div className="relative w-full md:mr-auto md:w-64">
          <Search
            className="absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search records"
            placeholder="Search employees…"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            className="h-9 rounded-lg pl-9 text-base shadow-none md:text-xs"
          />
        </div>
      )}
      <div className="grid w-full min-w-0 grid-cols-2 gap-2 md:flex md:w-auto md:flex-wrap">
        {children}
      </div>
      {active && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="h-8 px-1 text-[11px] text-muted-foreground"
        >
          <X className="size-3" aria-hidden="true" />
          Clear filters
        </Button>
      )}
    </div>
  )
}
