import { useMemo, useState } from "react"
import { ArrowDown, ArrowUp, ArrowUpDown, SearchX } from "lucide-react"
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table"
import type { ColumnFiltersState, PaginationState, SortingState } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DirectoryFilters } from "./directory-filters"
import { DirectoryPagination } from "./directory-pagination"
import { createEmployeeColumns } from "./employee-columns"
import { EmployeeMobileList } from "./employee-mobile-list"
import type { EmployeeActionProps } from "./employee-actions"
import type { DirectoryEmployee } from "./types"

function EmptyDirectory({ onClear }: { onClear: () => void }) {
  return <div className="px-5 py-14 text-center"><span className="mx-auto flex size-11 items-center justify-center rounded-xl bg-muted"><SearchX className="size-5 text-muted-foreground" aria-hidden="true" /></span><h3 className="mt-4 text-sm font-semibold">No employees found</h3><p className="mt-1.5 text-xs text-muted-foreground">Try another name, email or ID, or adjust your filters.</p><Button variant="outline" onClick={onClear} className="mt-4 rounded-lg text-xs">Clear filters</Button></div>
}

export function EmployeeDirectory({ employees, onView, onEdit }: EmployeeActionProps & { employees: DirectoryEmployee[] }) {
  const [globalFilter, setGlobalFilter] = useState("")
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([{ id: "joinedAt", desc: true }])
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 })
  const columns = useMemo(() => createEmployeeColumns({ onView, onEdit }), [onView, onEdit])
  const table = useReactTable({
    data: employees, columns,
    state: { globalFilter, columnFilters, sorting, pagination },
    onGlobalFilterChange: setGlobalFilter, onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting, onPaginationChange: setPagination,
    globalFilterFn: (row, _columnId, value: string) => [row.original.name, row.original.email, row.original.id].some(field => field.toLowerCase().includes(value.trim().toLowerCase())),
    getCoreRowModel: getCoreRowModel(), getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(), getPaginationRowModel: getPaginationRowModel(),
    enableSortingRemoval: false,
  })
  const rows = table.getRowModel().rows
  const clearFilters = () => { table.setGlobalFilter(""); table.resetColumnFilters() }

  return (
    <section aria-labelledby="directory-title">
      <Card className="gap-0 overflow-hidden rounded-xl py-0 shadow-[0_2px_3px_0_rgb(25_27_36/0.02)]">
        <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-4 sm:px-6">
          <div><div className="flex items-center gap-2.5"><h2 id="directory-title" className="text-[16px] font-semibold tracking-tight">Employee directory</h2><Badge variant="secondary" className="rounded-md bg-violet-50 px-1.5 text-[10px] text-primary">{table.getFilteredRowModel().rows.length}</Badge></div><p className="mt-1.5 text-xs text-muted-foreground">Your people and the details that matter.</p></div>
        </div>
        <DirectoryFilters table={table} />
        <div className="hidden md:block">
          <Table aria-label="Employee directory" className="min-w-[1100px] text-[11px]">
            <TableHeader className="bg-[#f7f8fa]">
              {table.getHeaderGroups().map(group => <TableRow key={group.id} className="hover:bg-transparent">{group.headers.map(header => (
                <TableHead key={header.id} className="h-11 px-3 text-[10px] font-medium text-muted-foreground first:pl-6 last:pr-5" aria-sort={header.column.getIsSorted() === "asc" ? "ascending" : header.column.getIsSorted() === "desc" ? "descending" : header.column.getCanSort() ? "none" : undefined}>
                  {header.column.getCanSort() ? <button type="button" aria-label={`Sort by ${String(header.column.columnDef.header)}`} onClick={header.column.getToggleSortingHandler()} className="flex items-center gap-1.5 rounded-sm py-2 focus-visible:outline-2 focus-visible:outline-primary">{flexRender(header.column.columnDef.header, header.getContext())}{header.column.getIsSorted() === "asc" ? <ArrowUp className="size-3" aria-hidden="true" /> : header.column.getIsSorted() === "desc" ? <ArrowDown className="size-3" aria-hidden="true" /> : <ArrowUpDown className="size-3 opacity-40" aria-hidden="true" />}</button> : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}</TableRow>)}
            </TableHeader>
            <TableBody>
              {rows.map(row => <TableRow key={row.id} className="h-[72px] border-border/80 hover:bg-[#fcfbff]">{row.getVisibleCells().map(cell => <TableCell key={cell.id} className="px-3 first:pl-6 last:pr-5">{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}</TableRow>)}
              {rows.length === 0 && <TableRow><TableCell colSpan={columns.length} className="whitespace-normal"><EmptyDirectory onClear={clearFilters} /></TableCell></TableRow>}
            </TableBody>
          </Table>
        </div>
        {rows.length > 0 ? <EmployeeMobileList employees={rows.map(row => row.original)} onView={onView} onEdit={onEdit} /> : <div className="md:hidden"><EmptyDirectory onClear={clearFilters} /></div>}
        <DirectoryPagination table={table} />
      </Card>
    </section>
  )
}
