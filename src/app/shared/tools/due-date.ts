/**
 * Pregnancy due-date estimation (Naegele's rule: LMP + 280 days).
 * All arithmetic is on calendar dates in UTC, so results never shift with the
 * visitor's time zone or daylight-saving changes.
 */

export const PREGNANCY_DAYS = 280;
/** LMP dates older than 42 weeks are treated as a likely typing mistake. */
export const MAX_LMP_AGE_DAYS = 42 * 7;
const MS_PER_DAY = 86_400_000;

export interface CalendarDate {
  year: number;
  month: number; // 1–12
  day: number;
}

export type DueDateError = 'required' | 'invalid' | 'future' | 'too-old';

export interface DueDateResult {
  dueDate: CalendarDate;
  /** Completed weeks and days since LMP, as of `today`. */
  gestation: { weeks: number; days: number };
}

/** Parses a strict "YYYY-MM-DD" string into a real calendar date (rejects 2023-02-29, 2024-13-01…). */
export function parseIsoDate(value: string | null | undefined): CalendarDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec((value ?? '').trim());
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  if (year < 1900 || month < 1 || month > 12 || day < 1) return null;
  const check = new Date(Date.UTC(year, month - 1, day));
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
    return null;
  }
  return { year, month, day };
}

export function toDayNumber(date: CalendarDate): number {
  return Date.UTC(date.year, date.month - 1, date.day) / MS_PER_DAY;
}

export function fromDayNumber(dayNumber: number): CalendarDate {
  const d = new Date(dayNumber * MS_PER_DAY);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

export function addDays(date: CalendarDate, days: number): CalendarDate {
  return fromDayNumber(toDayNumber(date) + days);
}

export function toIsoDate(date: CalendarDate): string {
  const pad = (n: number, width = 2) => String(n).padStart(width, '0');
  return `${pad(date.year, 4)}-${pad(date.month)}-${pad(date.day)}`;
}

/** The visitor's local calendar date — what "today" means to them. */
export function localToday(now: Date = new Date()): CalendarDate {
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}

export function estimateDueDate(
  lmpIso: string | null | undefined,
  today: CalendarDate,
): { ok: true; result: DueDateResult } | { ok: false; error: DueDateError } {
  if (!lmpIso || !lmpIso.trim()) return { ok: false, error: 'required' };
  const lmp = parseIsoDate(lmpIso);
  if (!lmp) return { ok: false, error: 'invalid' };

  const elapsed = toDayNumber(today) - toDayNumber(lmp);
  if (elapsed < 0) return { ok: false, error: 'future' };
  if (elapsed > MAX_LMP_AGE_DAYS) return { ok: false, error: 'too-old' };

  return {
    ok: true,
    result: {
      dueDate: addDays(lmp, PREGNANCY_DAYS),
      gestation: { weeks: Math.floor(elapsed / 7), days: elapsed % 7 },
    },
  };
}

/** Formats a calendar date for display without any time-zone shift. */
export function formatCalendarDate(date: CalendarDate, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(Date.UTC(date.year, date.month - 1, date.day)));
}
