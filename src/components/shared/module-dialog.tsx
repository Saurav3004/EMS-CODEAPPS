import { useRef, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
export function FormField({
  name,
  label,
  error,
  required = true,
  children
}: {
  name: string
  label: string
  error?: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={`field-${name}`} className="text-xs">
        {label}
        {required && (
          <span className="text-primary" aria-hidden="true">
            *
          </span>
        )}
      </Label>
      {children}
      {error && (
        <p id={`error-${name}`} className="text-[11px] text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
export function FormDialog({
  title,
  description,
  onClose,
  onSubmit,
  saveLabel = "Save changes",
  errors,
  children
}: {
  title: string
  description: string
  onClose: () => void
  onSubmit: () => void
  saveLabel?: string
  errors: Record<string, string>
  children: ReactNode
}) {
  const ref = useRef<HTMLFormElement>(null)
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-xl p-0 sm:max-w-[640px]">
        <div className="shrink-0 border-b px-5 py-5 sm:px-6">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="mt-1.5 text-xs">
            {description}
          </DialogDescription>
        </div>
        <form
          ref={ref}
          noValidate
          className="flex min-h-0 flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit()
            requestAnimationFrame(() =>
              ref.current
                ?.querySelector<HTMLElement>('[aria-invalid="true"]')
                ?.focus()
            )
          }}
        >
          <div className="min-h-0 overflow-y-auto px-5 py-5 sm:px-6">
            {!!Object.keys(errors).length && (
              <p
                role="alert"
                className="mb-4 rounded-lg bg-destructive/5 p-3 text-xs text-destructive"
              >
                {errors.form || "Please review the highlighted fields."}
              </p>
            )}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {children}
            </div>
          </div>
          <div className="flex shrink-0 justify-end gap-2 border-t bg-[#fcfcfd] px-5 py-4 sm:px-6">
            <Button
              variant="outline"
              type="button"
              onClick={onClose}
              className="h-10 rounded-lg"
            >
              Cancel
            </Button>
            <Button type="submit" className="h-10 rounded-lg">
              {saveLabel}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
export function DetailsDialog({
  title,
  description,
  onClose,
  action,
  children
}: {
  title: string
  description: string
  onClose: () => void
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto rounded-xl p-0 sm:max-w-[600px]">
        <div className="border-b px-6 py-5">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="mt-1.5 text-xs">
            {description}
          </DialogDescription>
        </div>
        <div className="space-y-5 px-6 py-6">{children}</div>
        <div className="flex flex-wrap justify-end gap-2 border-t bg-[#fcfcfd] px-6 py-4">
          <Button
            variant="outline"
            onClick={onClose}
            className="h-10 rounded-lg"
          >
            Close
          </Button>
          {action}
        </div>
      </DialogContent>
    </Dialog>
  )
}
