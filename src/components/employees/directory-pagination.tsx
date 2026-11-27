import { ChevronLeft, ChevronRight } from "lucide-react"
import type { Table } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { DirectoryEmployee } from "./types"

export function DirectoryPagination({ table }: { table: Table<DirectoryEmployee> }) {
  const total = table.getFilteredRowModel().rows.length
  const { pageIndex, pageSize } = table.getState().pagination
  const pageCount = Math.max(1, table.getPageCount())
  const start = total ? pageIndex * pageSize + 1 : 0
  const end = Math.min((pageIndex + 1) * pageSize, total)

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-4 border-t px-5 py-4 text-[11px] sm:px-6">
      <p role="status" aria-live="polite" className="text-muted-foreground">Showing <span className="font-medium text-foreground">{start}–{end}</span> of <span className="font-medium text-foreground">{total}</span> employees</p>
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2"><span className="text-muted-foreground">Rows per page</span><Select value={String(pageSize)} onValueChange={value => table.setPageSize(Number(value))}><SelectTrigger aria-label="Rows per page" size="sm" className="h-8 w-[65px] rounded-lg text-[11px] shadow-none"><SelectValue /></SelectTrigger><SelectContent>{[5, 10, 20, 50].map(size => <SelectItem key={size} value={String(size)} className="text-xs">{size}</SelectItem>)}</SelectContent></Select></div>
        <nav aria-label="Directory pagination" className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm" className="size-8 rounded-lg shadow-none" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()} aria-label="Previous directory page"><ChevronLeft className="size-3.5" aria-hidden="true" /></Button>
          <span className="min-w-12 text-center text-muted-foreground"><span className="font-medium text-foreground">{pageIndex + 1}</span> of {pageCount}</span>
          <Button variant="outline" size="icon-sm" className="size-8 rounded-lg shadow-none" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()} aria-label="Next directory page"><ChevronRight className="size-3.5" aria-hidden="true" /></Button>
        </nav>
      </div>
    </div>
  )
}
