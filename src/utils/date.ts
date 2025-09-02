import {
  format,
  parseISO,
  addDays,
  addHours,
  isBefore,
  isAfter,
  Locale,
} from "date-fns";
import { id, ja } from "date-fns/locale";

/**
 * Format tanggal ke string dengan default format.
 * Default locale: English.
 * @param date Date | string (ISO)
 * @param fmt format string (default: yyyy-MM-dd HH:mm:ss)
 * @param locale opsional, misalnya `id` untuk Indonesia
 */
export function formatDate(
  date: Date | string,
  fmt = "yyyy-MM-dd HH:mm:ss",
  locale?: Locale
) {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, fmt, locale ? { locale } : undefined);
}

/**
 * Tambah hari ke sebuah tanggal.
 */
export function addDaysToDate(date: Date | string, days: number) {
  const d = typeof date === "string" ? parseISO(date) : date;
  return addDays(d, days);
}

/**
 * Tambah jam ke sebuah tanggal.
 */
export function addHoursToDate(date: Date | string, hours: number) {
  const d = typeof date === "string" ? parseISO(date) : date;
  return addHours(d, hours);
}

/**
 * Cek apakah date sudah expired (sebelum now).
 */
export function isExpired(date: Date | string) {
  const d = typeof date === "string" ? parseISO(date) : date;
  return isBefore(d, new Date());
}

/**
 * Cek apakah date masih valid (sesudah now).
 */
export function isFuture(date: Date | string) {
  const d = typeof date === "string" ? parseISO(date) : date;
  return isAfter(d, new Date());
}

export { id as localeID };
export { ja as localeJA };
