import { Search, X } from "lucide-react"
import type { Table } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { departments, employmentStatuses, employmentTypes } from "./types"
import type { DirectoryEmployee } from "./types"

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (value: string) => void }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={`Filter by ${label}`} className="h-9 w-full rounded-lg bg-white text-[11px] shadow-none md:w-auto"><SelectValue /></SelectTrigger>
      <SelectContent className="rounded-lg"><SelectItem value="all" className="text-xs">All {label === "status" ? "statuses" : label === "department" ? "departments" : "types"}</SelectItem>{options.map(option => <SelectItem key={option} value={option} className="text-xs">{option}</SelectItem>)}</SelectContent>
    </Select>
  )
}

export function DirectoryFilters({ table }: { table: Table<DirectoryEmployee> }) {
  const hasFilters = !!table.getState().globalFilter || table.getState().columnFilters.length > 0
  const sorting = table.getState().sorting[0]
  const sortValue = `${sorting?.id ?? "joinedAt"}:${sorting?.desc ? "desc" : "asc"}`
  const filters = [
    { id: "department", label: "department", options: departments },
    { id: "status", label: "status", options: employmentStatuses },
    { id: "employmentType", label: "employment type", options: employmentTypes },
  ]

  return (
    <div className="border-b px-5 pt-1 pb-5 sm:px-6">
      <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
        <div className="relative min-w-0 md:mr-auto md:w-[260px]">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input type="search" aria-label="Search directory" placeholder="Search name, email or ID…" value={table.getState().globalFilter ?? ""} onChange={event => table.setGlobalFilter(event.target.value)} className="h-9 rounded-lg bg-white pl-9 text-base shadow-none md:text-xs" />
        </div>
        <div className="grid grid-cols-2 gap-2 md:flex md:flex-wrap">
          {filters.map(filter => <FilterSelect key={filter.id} label={filter.label} options={filter.options} value={(table.getColumn(filter.id)?.getFilterValue() as string) ?? "all"} onChange={value => table.getColumn(filter.id)?.setFilterValue(value === "all" ? undefined : value)} />)}
          <div className="md:hidden">
            <Select value={sortValue} onValueChange={value => { const [id, order] = value.split(":"); table.setSorting([{ id, desc: order === "desc" }]) }}>
              <SelectTrigger aria-label="Sort directory" className="h-9 w-full rounded-lg text-[11px] shadow-none"><SelectValue /></SelectTrigger>
              <SelectContent className="rounded-lg">
                <SelectItem value="joinedAt:desc">Newest first</SelectItem><SelectItem value="joinedAt:asc">Oldest first</SelectItem>
                <SelectItem value="name:asc">Name: A–Z</SelectItem><SelectItem value="name:desc">Name: Z–A</SelectItem>
                <SelectItem value="department:asc">Department: A–Z</SelectItem><SelectItem value="employmentType:asc">Employment type: A–Z</SelectItem>
                <SelectItem value="status:asc">Status: A–Z</SelectItem><SelectItem value="id:desc">Employee ID: highest first</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        {hasFilters && <Button variant="ghost" size="sm" onClick={() => { table.setGlobalFilter(""); table.resetColumnFilters() }} className="h-8 w-fit gap-1.5 px-1 text-[11px] text-muted-foreground"><X className="size-3" aria-hidden="true" />Clear filters</Button>}
      </div>
    </div>
  )
}
