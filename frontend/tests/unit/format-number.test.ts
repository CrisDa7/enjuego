import { it, expect, describe } from 'vitest';

import { fNumber, fPercent, fCurrency, fShortenNumber } from '../../src/utils/format-number';

describe('Numeric formatting', () => {
  it.each([null, undefined, Number.NaN])(
    'returns an empty string for missing numeric input: %s',
    (value) => {
      expect(fNumber(value)).toBe('');
      expect(fCurrency(value)).toBe('');
      expect(fPercent(value)).toBe('');
      expect(fShortenNumber(value)).toBe('');
    }
  );

  it.each([
    [1234.56, '1,234.56'],
    ['1234.5', '1,234.5'],
    [0, '0'],
    [-1234.5, '-1,234.5'],
  ])('formats number %s as %s', (value, expected) => {
    expect(fNumber(value)).toBe(expected);
  });

  it('formats USD currency', () => {
    expect(fCurrency(1234.5)).toBe('$1,234.5');
  });

  it('formats negative currency', () => {
    expect(fCurrency(-25)).toBe('-$25');
  });

  it('formats percentages without multiplying the input again', () => {
    expect(fPercent(25)).toBe('25%');
  });

  it('rounds percentages to one decimal place', () => {
    expect(fPercent(12.34)).toBe('12.3%');
  });

  it('formats thousands using compact notation', () => {
    expect(fShortenNumber(1250)).toBe('1.25k');
  });

  it('formats millions using lowercase notation', () => {
    expect(fShortenNumber(2500000)).toBe('2.5m');
  });

  it('supports custom number formatting options', () => {
    expect(
      fNumber(12, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    ).toBe('12.00');
  });
});
