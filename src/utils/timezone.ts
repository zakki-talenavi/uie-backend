import { format, toZonedTime, fromZonedTime } from "date-fns-tz";

export const DEFAULT_TZ = process.env.APP_TIMEZONE || "UTC";

// format date ke string sesuai timezone
export function formatInTimeZone(
  date: Date | string,
  fmt: string,
  tz: string = DEFAULT_TZ
) {
  const zoned = toZonedTime(date, tz);
  return format(zoned, fmt, { timeZone: tz });
}

// convert local time (Jakarta) → UTC
export function toUTC(date: Date | string, tz: string = DEFAULT_TZ) {
  return fromZonedTime(date, tz);
}

// convert UTC → timezone lain
export function fromUTC(date: Date | string, tz: string = DEFAULT_TZ) {
  return toZonedTime(date, tz);
}
