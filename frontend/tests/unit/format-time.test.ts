import { it, vi, expect, describe } from 'vitest';

import { fDate, fToNow, fDateTime } from '../../src/utils/format-time';

describe('Date formatting', () => {
  const date = new Date(2026, 11, 5, 14, 30, 0);

  it.each([null, undefined, 'invalid-date'])('rejects invalid or missing dates: %s', (value) => {
    expect(fDate(value)).toBe('Invalid date');
    expect(fDateTime(value)).toBe('Invalid date');
    expect(fToNow(value)).toBe('Invalid date');
  });

  it('formats the default date pattern', () => {
    expect(fDate(date)).toBe('05 Dec 2026');
  });

  it('supports a custom date pattern', () => {
    expect(fDate(date, 'DD/MM/YYYY')).toBe('05/12/2026');
  });

  it('formats the default date and time pattern', () => {
    expect(fDateTime(date)).toBe('05 Dec 2026 2:30 pm');
  });

  it('supports a custom date and time pattern', () => {
    expect(fDateTime(date, 'YYYY-MM-DD HH:mm')).toBe('2026-12-05 14:30');
  });

  it('formats relative time using a controlled system clock', () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date(2026, 11, 5, 12, 0, 0));

    expect(fToNow(new Date(2026, 11, 3, 12, 0, 0))).toBe('2 days');
  });
});
