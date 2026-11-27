import { cn } from "@/lib/utils"
interface InitialsAvatarProps {
  name?: string
  firstName?: string
  lastName?: string
  className?: string
  src?: string
}
export function InitialsAvatar({
  name,
  firstName,
  lastName,
  className
}: InitialsAvatarProps) {
  const parts = name?.trim().split(/\s+/).filter(Boolean) ?? []
  const first = firstName?.trim() || parts[0] || "",
    last = lastName?.trim() || (parts.length > 1 ? parts[parts.length - 1] : "")
  const initials =
    `${Array.from(first)[0] ?? ""}${Array.from(last)[0] ?? ""}`.toLocaleUpperCase() ||
    "?"
  return (
    <span
      role="img"
      aria-label={
        name?.trim() ||
        [firstName, lastName].filter(Boolean).join(" ") ||
        "Team member"
      }
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-700 ring-1 ring-black/5",
        className
      )}
    >
      {initials}
    </span>
  )
}
