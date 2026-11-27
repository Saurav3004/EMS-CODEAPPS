import { differenceInCalendarDays, format, isValid, parseISO } from "date-fns"
import { mockSessionConfig } from "@/config/current-user"
const clockStartedAt = Date.now()
export const mockNow = () =>
  new Date(
    new Date(mockSessionConfig.clockStart).getTime() +
      Date.now() -
      clockStartedAt
  )
export function dateInZone(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date)
  return ["year", "month", "day"]
    .map((type) => parts.find((part) => part.type === type)?.value)
    .join("-")
}
export const mockToday = () =>
  dateInZone(mockNow(), mockSessionConfig.defaultTimeZone)
export const formatDate = (value: string | null) =>
  value ? format(parseISO(value), "dd MMM yyyy") : "—"
export const formatTime = (value: string | null, timeZone: string) =>
  value
    ? new Intl.DateTimeFormat("en-IN", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(value))
    : "—"
export const formatTimestamp = (
  value: string | null,
  timeZone = mockSessionConfig.defaultTimeZone
) =>
  value
    ? new Intl.DateTimeFormat("en-IN", {
        timeZone,
        dateStyle: "medium",
        timeStyle: "short"
      }).format(new Date(value))
    : "—"
export const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(value)
export const validDate = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  isValid(parseISO(value)) &&
  format(parseISO(value), "yyyy-MM-dd") === value
export const leaveDays = (start: string, end: string) =>
  validDate(start) && validDate(end) && end >= start
    ? differenceInCalendarDays(parseISO(end), parseISO(start)) + 1
    : 0
export const workingHours = (start: string | null, end: string | null) =>
  start && end
    ? Math.max(0, (Date.parse(end) - Date.parse(start)) / 3600000)
    : null
export function timeInput(value: string | null, timeZone: string) {
  if (!value) return ""
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(new Date(value))
  return `${parts.find((part) => part.type === "hour")?.value}:${parts.find((part) => part.type === "minute")?.value}`
}
export function localTimeToISO(date: string, time: string, timeZone: string) {
  if (!validDate(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time))
    throw new Error("Enter a valid date and time.")
  const intended = Date.parse(`${date}T${time}:00Z`)
  let instant = intended
  for (let index = 0; index < 3; index++)
    instant +=
      intended -
      Date.parse(
        `${dateInZone(new Date(instant), timeZone)}T${timeInput(new Date(instant).toISOString(), timeZone)}:00Z`
      )
  const result = new Date(instant).toISOString()
  if (
    dateInZone(new Date(result), timeZone) !== date ||
    timeInput(result, timeZone) !== time
  )
    throw new Error("This time does not exist in the selected timezone.")
  return result
}
