import { useEffect, useState } from "react"
import { LogIn, LogOut } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { StatusBadge } from "@/components/shared/status-badge"
import { attendanceRepository } from "@/services/hr-repository"
import {
  dateInZone,
  formatTimestamp,
  mockNow,
  workingHours
} from "@/lib/hr-format"
import type { AttendanceRecord, CurrentUser } from "@/types/hr"
export function PersonalAttendance({
  records,
  user
}: {
  records: AttendanceRecord[]
  user: CurrentUser
}) {
  const [now, setNow] = useState(mockNow)
  useEffect(() => {
    const timer = window.setInterval(() => setNow(mockNow()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const record = records.find(
    (item) => item.attendanceDate === dateInZone(now, user.workTimeZone)
  )
  const hours = workingHours(
    record?.checkInAt ?? null,
    record?.checkOutAt ?? (record?.checkInAt ? now.toISOString() : null)
  )
  function act(action: "in" | "out") {
    try {
      if (action === "in") attendanceRepository.checkIn()
      else attendanceRepository.checkOut()
      toast.success(
        action === "in"
          ? "You’re checked in. Have a good day!"
          : "You’re checked out. See you next time."
      )
    } catch (error) {
      toast.error((error as Error).message)
    }
  }
  return (
    <Card className="gap-4 px-5 py-5 shadow-xs sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Today’s attendance</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Demo time · {formatTimestamp(now.toISOString(), user.workTimeZone)}{" "}
            · {user.workTimeZone}
          </p>
        </div>
        <StatusBadge status={record?.status ?? "Absent"} />
      </div>
      <div className="grid gap-4 text-xs sm:grid-cols-3">
        <div>
          <p className="text-muted-foreground">Check-in</p>
          <p className="mt-1.5 font-medium">
            {record?.checkInAt
              ? formatTimestamp(record.checkInAt, user.workTimeZone)
              : "Not checked in"}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">Check-out</p>
          <p className="mt-1.5 font-medium">
            {record?.checkOutAt
              ? formatTimestamp(record.checkOutAt, user.workTimeZone)
              : "Not checked out"}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">Working hours</p>
          <p className="mt-1.5 font-medium">
            {hours === null
              ? "—"
              : `${hours.toFixed(2)} hours${record?.checkOutAt ? "" : " · in progress"}`}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 border-t pt-4">
        <Button
          disabled={!!record?.checkInAt}
          onClick={() => act("in")}
          className="h-10 rounded-lg"
        >
          <LogIn aria-hidden="true" />
          Check in
        </Button>
        <Button
          variant="outline"
          disabled={!record?.checkInAt || !!record?.checkOutAt}
          onClick={() => act("out")}
          className="h-10 rounded-lg"
        >
          <LogOut aria-hidden="true" />
          Check out
        </Button>
      </div>
    </Card>
  )
}
