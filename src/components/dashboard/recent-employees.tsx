import { useState } from "react"
import { ArrowDownWideNarrow, ArrowLeftRight, Check, ChevronLeft, ChevronRight, ListFilter, Search, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EmployeeTable } from "./employee-table"
import type { Employee, EmployeeStatus } from "./types"

type StatusFilter = "all" | EmployeeStatus
type SortOrder = "newest" | "name-asc" | "name-desc"

const statuses: StatusFilter[] = ["all", "Active", "Onboarding", "On leave"]
const pageSize = 5

export function RecentEmployees({ employees }: { employees: Employee[] }) {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<StatusFilter>("all")
  const [department, setDepartment] = useState("all")
  const [sort, setSort] = useState<SortOrder>("newest")
  const [page, setPage] = useState(1)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  const departments = [...new Set(employees.map(employee => employee.department))].sort()
  const search = query.trim().toLowerCase()
  const filtered = employees.filter(employee =>
    (status === "all" || employee.status === status) &&
    (department === "all" || employee.department === department) &&
    [employee.name, employee.id, employee.email, employee.department, employee.jobTitle].some(value => value.toLowerCase().includes(search))
  ).sort((a, b) => sort === "newest" ? b.joinedAt.localeCompare(a.joinedAt) : sort === "name-asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name))
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const pageEmployees = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  const hasFilters = query !== "" || status !== "all" || department !== "all"

  function selectEmployee(id: string, selected: boolean) {
    setSelectedIds(previous => {
      const next = new Set(previous)
      if (selected) next.add(id)
      else next.delete(id)
      return next
    })
  }

  function selectPage(selected: boolean) {
    setSelectedIds(previous => {
      const next = new Set(previous)
      pageEmployees.forEach(employee => { if (selected) next.add(employee.id); else next.delete(employee.id) })
      return next
    })
  }

  function clearFilters() {
    setQuery("")
    setStatus("all")
    setDepartment("all")
    setPage(1)
  }

  return (
    <section aria-labelledby="recent-employees-title">
      <Tabs value={status} onValueChange={value => { setStatus(value as StatusFilter); setPage(1) }} className="gap-0">
      <Card className="gap-0 overflow-hidden rounded-xl py-0 shadow-[0_2px_3px_0_rgb(25_27_36/0.02)]">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 pb-4 sm:px-6">
          <div><div className="flex items-center gap-2.5"><h2 id="recent-employees-title" className="text-[16px] font-semibold tracking-tight">Recent Employees</h2><Badge variant="secondary" className="rounded-md bg-violet-50 px-1.5 text-[10px] text-primary">{employees.length} members</Badge></div><p className="mt-1.5 text-xs text-muted-foreground">Meet the newest people making things happen.</p></div>
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><Check className="size-3 text-primary" aria-hidden="true" /> November 2026 snapshot</div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 pt-1 pb-5 sm:px-6">
            <TabsList aria-label="Filter employees by status" className="h-9 gap-1 rounded-lg bg-[#f5f6f8] p-1">
              {statuses.map(value => <TabsTrigger key={value} value={value} className="rounded-md px-2 text-[10px] text-muted-foreground shadow-none min-[480px]:px-2.5 min-[480px]:text-[11px] data-[state=active]:bg-white data-[state=active]:text-foreground data-[state=active]:shadow-xs">{value === "all" ? "All employees" : value}</TabsTrigger>)}
            </TabsList>
          <div className="flex w-full items-center gap-2 xl:w-auto">
            <div className="relative min-w-0 flex-1 xl:w-[200px]"><Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" /><Input type="search" aria-label="Search employees" placeholder="Search employees…" value={query} onChange={event => { setQuery(event.target.value); setPage(1) }} className="h-9 rounded-lg bg-white pr-3 pl-9 text-xs shadow-none md:text-xs" /></div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="outline" className="h-9 gap-1.5 rounded-lg px-2.5 text-[11px] shadow-none" aria-label={department === "all" ? "Filter by department" : `Department filter: ${department}`}><ListFilter className="size-3.5" aria-hidden="true" /><span className="hidden min-[420px]:inline">Filters</span>{department !== "all" && <span className="size-1.5 rounded-full bg-primary" />}</Button></DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 rounded-lg"><DropdownMenuLabel className="text-xs">Department</DropdownMenuLabel><DropdownMenuSeparator /><DropdownMenuRadioGroup value={department} onValueChange={value => { setDepartment(value); setPage(1) }}><DropdownMenuRadioItem value="all" className="text-xs">All departments</DropdownMenuRadioItem>{departments.map(value => <DropdownMenuRadioItem value={value} key={value} className="text-xs">{value}</DropdownMenuRadioItem>)}</DropdownMenuRadioGroup></DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="outline" className="h-9 gap-1.5 rounded-lg px-2.5 text-[11px] shadow-none" aria-label="Sort employees"><ArrowDownWideNarrow className="size-3.5" aria-hidden="true" /><span className="hidden min-[420px]:inline">Sort by</span></Button></DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-lg"><DropdownMenuRadioGroup value={sort} onValueChange={value => { setSort(value as SortOrder); setPage(1) }}><DropdownMenuRadioItem value="newest" className="text-xs">Newest first</DropdownMenuRadioItem><DropdownMenuRadioItem value="name-asc" className="text-xs">Name: A–Z</DropdownMenuRadioItem><DropdownMenuRadioItem value="name-desc" className="text-xs">Name: Z–A</DropdownMenuRadioItem></DropdownMenuRadioGroup></DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <TabsContent value={status} className="m-0">
        <p className="flex items-center gap-1.5 border-b px-5 py-2 text-[10px] text-muted-foreground md:hidden"><ArrowLeftRight className="size-3" aria-hidden="true" />Swipe to see more employee details</p>
        {(hasFilters || selectedIds.size > 0) && <div className="flex flex-wrap items-center gap-3 border-b bg-violet-50/30 px-5 py-2 text-[11px] sm:px-6">{selectedIds.size > 0 && <button className="flex items-center gap-1.5 text-primary focus-visible:outline-2" onClick={() => setSelectedIds(new Set())}>{selectedIds.size} selected <X className="size-3" aria-hidden="true" /><span className="sr-only">Clear selection</span></button>}{department !== "all" && <span className="text-muted-foreground">{department}</span>}{hasFilters && <button onClick={clearFilters} className="ml-auto flex items-center gap-1 text-muted-foreground hover:text-foreground focus-visible:outline-2"><X className="size-3" aria-hidden="true" />Clear filters</button>}</div>}
        <EmployeeTable employees={pageEmployees} selectedIds={selectedIds} onSelect={selectEmployee} onSelectPage={selectPage} nameSort={sort === "newest" ? null : sort === "name-asc" ? "asc" : "desc"} onSortName={() => { setSort(sort === "name-asc" ? "name-desc" : "name-asc"); setPage(1) }} />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 sm:px-6">
          <p role="status" aria-live="polite" className="text-[11px] text-muted-foreground">Showing <span className="font-medium text-foreground">{filtered.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filtered.length)}</span> of <span className="font-medium text-foreground">{filtered.length}</span> employees</p>
          <nav aria-label="Employee table pagination" className="flex items-center gap-1.5"><Button variant="outline" size="icon-sm" className="size-7 rounded-md shadow-none" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} aria-label="Previous page"><ChevronLeft className="size-3.5" aria-hidden="true" /></Button>{Array.from({ length: totalPages }, (_, index) => index + 1).map(number => <Button key={number} variant={currentPage === number ? "secondary" : "ghost"} size="icon-sm" className={currentPage === number ? "size-7 rounded-md bg-violet-50 text-[11px] text-primary hover:bg-violet-100" : "size-7 text-[11px] text-muted-foreground"} aria-label={`Page ${number}`} aria-current={currentPage === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</Button>)}<Button variant="outline" size="icon-sm" className="size-7 rounded-md shadow-none" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)} aria-label="Next page"><ChevronRight className="size-3.5" aria-hidden="true" /></Button></nav>
        </div>
        </TabsContent>
      </Card>
      </Tabs>
    </section>
  )
}
