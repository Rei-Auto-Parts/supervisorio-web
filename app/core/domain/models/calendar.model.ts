import type { PeriodDto } from '../dtos/period.dto';

const DAY_MS = 86_400_000;

/** Datas sao texto `AAAA-MM-DD`. A conta usa UTC so para somar dias, sem fuso nem horario de verao. */
function toTime(day: string): number {
  return Date.parse(`${day}T00:00:00Z`);
}

export function addDays(day: string, amount: number): string {
  return new Date(toTime(day) + amount * DAY_MS).toISOString().slice(0, 10);
}

export function isDay(value: string | null): value is string {
  return (
    value !== null &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(toTime(value)) &&
    addDays(value, 0) === value
  );
}

export function isMonth(value: string | null): value is string {
  return value !== null && /^\d{4}-\d{2}$/.test(value) && isDay(`${value}-01`);
}

/** O dia de hoje no relogio de quem olha a tela. */
export function today(now: Date = new Date()): string {
  const pad = (value: number): string => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function addMonths(month: string, amount: number): string {
  const index = Number(month.slice(0, 4)) * 12 + Number(month.slice(5, 7)) - 1 + amount;
  const year = Math.floor(index / 12);
  return `${String(year).padStart(4, '0')}-${String((index % 12) + 1).padStart(2, '0')}`;
}

/** Mes inteiro; o mes em andamento vai so ate hoje, para comparar com os mesmos dias do anterior. */
export function monthPeriod(month: string, now: string): PeriodDto {
  return clipToToday({ start: `${month}-01`, end: addDays(`${addMonths(month, 1)}-01`, -1) }, now);
}

export function yearPeriod(year: string, now: string): PeriodDto {
  return clipToToday({ start: `${year}-01-01`, end: `${year}-12-31` }, now);
}

function clipToToday(period: PeriodDto, now: string): PeriodDto {
  return period.start <= now && now < period.end ? { start: period.start, end: now } : period;
}

/** Do primeiro ano com dados ate o ano atual: um ano novo aparece sozinho. */
export function listYears(
  firstDate: string | null,
  lastDate: string | null,
  now: string,
): string[] {
  const last = Math.max(Number(now.slice(0, 4)), Number((lastDate ?? now).slice(0, 4)));
  const first = Math.min(Number((firstDate ?? now).slice(0, 4)), last);
  return Array.from({ length: last - first + 1 }, (_, index) => String(last - index));
}
