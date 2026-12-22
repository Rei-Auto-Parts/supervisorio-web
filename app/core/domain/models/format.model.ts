import type { Granularity } from '../constants/filters.constants';
import type { PeriodDto } from '../dtos/period.dto';

export const EMPTY = '—';
export const MONTH_NAMES = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
] as const;

export function formatNumber(value: number | null, digits = 0): string {
  if (value === null) return EMPTY;
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: 'always',
  });
}

/** `+4,2%`, `−0,3%` ou `0,0%`: zero arredondado nao leva sinal. */
export function formatSigned(value: number | null, digits = 1, suffix = '%'): string {
  if (value === null) return EMPTY;
  const text = formatNumber(Math.abs(value), digits);
  const sign = /[1-9]/.test(text) ? (value > 0 ? '+' : '−') : '';
  return `${sign}${text}${suffix}`;
}

/** Duracao curta para leitura rapida: `45 s`, `12 min`, `3 h 20 min`. */
export function formatMinutes(minutes: number | null): string {
  if (minutes === null) return EMPTY;
  if (minutes > 0 && minutes < 1) return `${formatNumber(minutes * 60)} s`;
  const whole = Math.round(minutes);
  if (whole < 60) return `${whole} min`;
  const rest = whole % 60;
  const hours = `${formatNumber(Math.floor(whole / 60))} h`;
  return rest === 0 || whole >= 24 * 60 ? hours : `${hours} ${rest} min`;
}

export function formatDay(day: string): string {
  return `${day.slice(8, 10)}/${day.slice(5, 7)}/${day.slice(0, 4)}`;
}

/** A data vem local e sem fuso: e so texto, nunca passa por `Date`. */
export function formatMoment(moment: string | null, withSeconds = false): string {
  if (moment === null) return EMPTY;
  return `${formatDay(moment)} ${moment.slice(11, withSeconds ? 19 : 16)}`;
}

export function formatPeriod({ start, end }: PeriodDto): string {
  return start === end ? formatDay(start) : `${formatDay(start)} a ${formatDay(end)}`;
}

export function formatBucket(bucket: string, granularity: Granularity): string {
  if (granularity === 'year') return bucket.slice(0, 4);
  if (granularity === 'month') {
    const name = MONTH_NAMES[Number(bucket.slice(5, 7)) - 1] ?? '';
    return `${name.slice(0, 3).toLowerCase()}/${bucket.slice(2, 4)}`;
  }
  return bucket.slice(8, 10) + '/' + bucket.slice(5, 7);
}
