import { describe, expect, it } from 'vitest';
import {
  addDays,
  addMonths,
  isDay,
  isMonth,
  listYears,
  monthPeriod,
  today,
  yearPeriod,
} from '../../../../../core/domain/models/calendar.model';

const NOW = '2026-12-22';

describe('calendar.model', () => {
  it('deve somar dias e meses atravessando o ano e o bissexto', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
    expect(addMonths('2026-12', 1)).toBe('2027-01');
    expect(addMonths('2026-01', -1)).toBe('2025-12');
    expect(addMonths('2026-05', -17)).toBe('2024-12');
  });

  it('deve recusar data que nao existe', () => {
    expect(isDay('2026-02-30')).toBe(false);
    expect(isDay('2026-2-3')).toBe(false);
    expect(isDay(null)).toBe(false);
    expect(isDay('2026-02-28')).toBe(true);
    expect(isMonth('2026-13')).toBe(false);
    expect(isMonth('2026-12')).toBe(true);
  });

  it('deve usar o dia do relogio local', () => {
    expect(today(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });

  it('deve cortar em hoje so o mes e o ano em andamento', () => {
    expect(monthPeriod('2026-12', NOW)).toEqual({ start: '2026-12-01', end: NOW });
    expect(monthPeriod('2026-11', NOW)).toEqual({ start: '2026-11-01', end: '2026-11-30' });
    expect(monthPeriod('2027-01', NOW)).toEqual({ start: '2027-01-01', end: '2027-01-31' });
    expect(yearPeriod('2026', NOW)).toEqual({ start: '2026-01-01', end: NOW });
    expect(yearPeriod('2025', NOW)).toEqual({ start: '2025-01-01', end: '2025-12-31' });
  });

  it('deve oferecer o ano novo sem mudar o codigo', () => {
    expect(listYears('2024-10-20', '2026-11-27', '2028-01-02')).toEqual([
      '2028',
      '2027',
      '2026',
      '2025',
      '2024',
    ]);
    expect(listYears(null, null, NOW)).toEqual(['2026']);
  });
});
