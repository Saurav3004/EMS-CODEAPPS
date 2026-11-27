import { useState, type ReactNode } from "react"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  SearchX
} from "lucide-react"
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from "@tanstack/react-table"
import type { ColumnDef, SortingState } from "@tanstack/react-table"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { FilterSelect } from "./filter-controls"
export function ModuleTable<T extends { id: string }>({
  title,
  data,
  columns,
  filters,
  renderMobile,
  initialSorting = [],
  emptyAction
}: {
  title: string
  data: T[]
  columns: ColumnDef<T>[]
  filters: ReactNode
  renderMobile: (record: T) => ReactNode
  initialSorting?: SortingState
  emptyAction?: ReactNode
}) {
  const [sorting, setSorting] = useState<SortingState>(initialSorting)
  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getRowId: (row) => row.id,
    initialState: { pagination: { pageSize: 5 } },
    enableSortingRemoval: false
  })
  const { pageIndex, pageSize } = table.getState().pagination
  const rows = table.getRowModel().rows
  const empty = (
    <div className="px-5 py-14 text-center">
      <SearchX
        className="mx-auto size-6 text-muted-foreground"
        aria-hidden="true"
      />
      <h3 className="mt-3 text-sm font-semibold">No records found</h3>
      <p className="mt-1 text-xs text-muted-foreground">
        Try another search or adjust your filters.
      </p>
      {emptyAction}
    </div>
  )
  return (
    <Card className="gap-0 overflow-hidden rounded-xl py-0 shadow-[0_2px_3px_0_rgb(25_27_36/0.02)]">
      <div className="flex items-center gap-2 px-5 pt-5 pb-1 sm:px-6">
        <h2 className="text-base font-semibold tracking-tight">{title}</h2>
        <span className="rounded-md bg-violet-50 px-1.5 py-0.5 text-[10px] text-primary">
          {data.length}
        </span>
      </div>
      {filters}
      <div className="border-b px-5 py-3 md:hidden">
        <FilterSelect
          label="Sort records"
          value={
            sorting[0]
              ? `${sorting[0].id}:${sorting[0].desc ? "desc" : "asc"}`
              : "none"
          }
          options={[
            { value: "none", label: "Default order" },
            ...table
              .getAllColumns()
              .filter((column) => column.getCanSort())
              .flatMap((column) => [
                {
                  value: `${column.id}:asc`,
                  label: `${String(column.columnDef.header)} ↑`
                },
                {
                  value: `${column.id}:desc`,
                  label: `${String(column.columnDef.header)} ↓`
                }
              ])
          ]}
          onChange={(value) => {
            const [id, order] = value.split(":")
            setSorting(id === "none" ? [] : [{ id, desc: order === "desc" }])
          }}
        />
      </div>
      <div className="hidden md:block">
        <Table aria-label={title} className="min-w-[950px] text-[11px]">
          <TableHeader className="bg-[#f7f8fa]">
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id} className="hover:bg-transparent">
                {group.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="h-11 px-3 text-[10px] text-muted-foreground first:pl-6 last:pr-5"
                    aria-sort={
                      header.column.getIsSorted() === "asc"
                        ? "ascending"
                        : header.column.getIsSorted() === "desc"
                          ? "descending"
                          : undefined
                    }
                  >
                    {header.column.getCanSort() ? (
                      <button
                        aria-label={`Sort by ${String(header.column.columnDef.header)}`}
                        onClick={header.column.getToggleSortingHandler()}
                        className="flex items-center gap-1.5 rounded-sm py-2 focus-visible:outline-2 focus-visible:outline-primary"
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {header.column.getIsSorted() === "asc" ? (
                          <ArrowUp className="size-3" />
                        ) : header.column.getIsSorted() === "desc" ? (
                          <ArrowDown className="size-3" />
                        ) : (
                          <ArrowUpDown className="size-3 opacity-40" />
                        )}
                      </button>
                    ) : (
                      flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id} className="h-[72px] hover:bg-[#fcfbff]">
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="px-3 first:pl-6 last:pr-5"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {!rows.length && (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="whitespace-normal"
                >
                  {empty}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="md:hidden">
        {rows.length
          ? rows.map((row) => (
              <div key={row.id}>{renderMobile(row.original)}</div>
            ))
          : empty}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t px-5 py-4 text-[11px] sm:px-6">
        <p role="status" aria-live="polite" className="text-muted-foreground">
          Showing {data.length ? pageIndex * pageSize + 1 : 0}–
          {Math.min((pageIndex + 1) * pageSize, data.length)} of {data.length}{" "}
          records
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-muted-foreground">Rows per page</span>
          <FilterSelect
            label="Rows per page"
            value={String(pageSize)}
            options={[5, 10, 20, 50].map((size) => ({
              value: String(size),
              label: String(size)
            }))}
            onChange={(value) => table.setPageSize(Number(value))}
          />
          <nav
            aria-label="Record pagination"
            className="flex items-center gap-2"
          >
            <Button
              variant="outline"
              size="icon-sm"
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
              aria-label="Previous records page"
            >
              <ChevronLeft className="size-3.5" />
            </Button>
            <span>
              {pageIndex + 1} of {Math.max(1, table.getPageCount())}
            </span>
            <Button
              variant="outline"
              size="icon-sm"
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
              aria-label="Next records page"
            >
              <ChevronRight className="size-3.5" />
            </Button>
          </nav>
        </div>
      </div>
    </Card>
  )
}
