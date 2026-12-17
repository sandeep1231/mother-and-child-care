import {
  addDays,
  estimateDueDate,
  formatCalendarDate,
  localToday,
  parseIsoDate,
  toIsoDate,
} from './due-date';

describe('due-date', () => {
  const today = { year: 2026, month: 11, day: 27 };

  describe('parseIsoDate', () => {
    it('accepts real calendar dates', () => {
      expect(parseIsoDate('2026-11-27')).toEqual({ year: 2026, month: 11, day: 27 });
    });

    it('accepts 29 February in a leap year only', () => {
      expect(parseIsoDate('2024-02-29')).toEqual({ year: 2024, month: 2, day: 29 });
      expect(parseIsoDate('2023-02-29')).toBeNull();
      expect(parseIsoDate('2100-02-29')).toBeNull(); // century, not a leap year
      expect(parseIsoDate('2000-02-29')).not.toBeNull(); // divisible by 400
    });

    it('rejects impossible or malformed dates', () => {
      for (const bad of ['2026-13-01', '2026-04-31', '2026-00-10', '26-11-27', '2026/11/27', 'abc', '', '1899-12-31']) {
        expect(parseIsoDate(bad), bad).toBeNull();
      }
    });
  });

  describe('estimateDueDate', () => {
    it('adds 280 days to the LMP', () => {
      const outcome = estimateDueDate('2026-09-18', today);
      expect(outcome.ok).toBe(true);
      if (outcome.ok) {
        expect(toIsoDate(outcome.result.dueDate)).toBe('2027-06-25');
        expect(outcome.result.gestation).toEqual({ weeks: 10, days: 0 });
      }
    });

    it('handles a pregnancy spanning a leap day', () => {
      // 2023-06-01 + 280 days crosses 29 Feb 2024
      const outcome = estimateDueDate('2023-06-01', { year: 2023, month: 9, day: 1 });
      expect(outcome.ok && toIsoDate(outcome.result.dueDate)).toBe('2024-03-07');
    });

    it('accepts today as the LMP (0 weeks 0 days)', () => {
      const outcome = estimateDueDate('2026-11-27', today);
      expect(outcome.ok && outcome.result.gestation).toEqual({ weeks: 0, days: 0 });
    });

    it('rejects empty, invalid, future and too-old dates', () => {
      expect(estimateDueDate('', today)).toEqual({ ok: false, error: 'required' });
      expect(estimateDueDate('2026-02-30', today)).toEqual({ ok: false, error: 'invalid' });
      expect(estimateDueDate('2026-11-28', today)).toEqual({ ok: false, error: 'future' });
      expect(estimateDueDate('2025-11-01', today)).toEqual({ ok: false, error: 'too-old' });
    });

    it('accepts exactly 42 weeks ago but not a day more', () => {
      const lmp42 = toIsoDate(addDays(today, -294));
      const lmp43 = toIsoDate(addDays(today, -295));
      expect(estimateDueDate(lmp42, today).ok).toBe(true);
      expect(estimateDueDate(lmp43, today)).toEqual({ ok: false, error: 'too-old' });
    });
  });

  describe('time zones', () => {
    it('formats the calendar date without shifting it', () => {
      // Formatting at UTC means an Indian (UTC+5:30) or US (UTC-8) visitor sees the same date.
      expect(formatCalendarDate({ year: 2027, month: 6, day: 25 }, 'en-IN')).toContain('25 June 2027');
    });

    it('uses the visitor’s local calendar date for "today", even just before midnight', () => {
      const lateEvening = new Date(2026, 10, 27, 23, 59, 30); // local time
      expect(localToday(lateEvening)).toEqual({ year: 2026, month: 11, day: 27 });
      const justAfterMidnight = new Date(2026, 10, 28, 0, 0, 5);
      expect(localToday(justAfterMidnight)).toEqual({ year: 2026, month: 11, day: 28 });
    });

    it('day arithmetic is unaffected by daylight-saving transitions', () => {
      // Across the March DST change in many zones; UTC arithmetic keeps whole days.
      expect(toIsoDate(addDays({ year: 2026, month: 3, day: 7 }, 2))).toBe('2026-03-09');
      expect(toIsoDate(addDays({ year: 2026, month: 10, day: 31 }, 2))).toBe('2026-11-02');
    });
  });
});
