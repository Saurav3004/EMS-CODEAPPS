import { Eye, MoreHorizontal, Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { DirectoryEmployee } from "./types"

export interface EmployeeActionProps {
  onView: (employee: DirectoryEmployee) => void
  onEdit: (employee: DirectoryEmployee) => void
}

export function EmployeeActions({ employee, onView, onEdit }: EmployeeActionProps & { employee: DirectoryEmployee }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild><Button variant="ghost" size="icon-sm" aria-label={`Actions for ${employee.name}`} className="text-muted-foreground"><MoreHorizontal className="size-4" aria-hidden="true" /></Button></DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44 rounded-lg p-1.5">
        <DropdownMenuItem onSelect={() => onView(employee)} className="gap-2 text-xs"><Eye aria-hidden="true" />View Details</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => onEdit(employee)} className="gap-2 text-xs"><Pencil aria-hidden="true" />Edit Employee</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
