import {
  FILTER_PARAMS,
  GRANULARITIES,
  type Granularity,
  PERIOD_MODES,
  type PeriodMode,
} from '../constants/filters.constants';
import type { OptionsDto } from '../dtos/options.dto';
import type { PanelQueryDto } from '../dtos/panel-query.dto';
import { addDays, isDay, isMonth, monthPeriod, yearPeriod } from './calendar.model';

export interface PanelFilter {
  readonly mode: PeriodMode;
  readonly month: string;
  readonly year: string;
  readonly start: string;
  readonly end: string;
  readonly machine: string | null;
  readonly mixer: string | null;
  readonly granularity: Granularity | null;
}

/**
 * Le os filtros da URL. O que falta ou esta errado cai no mes do ultimo dado, e nao no mes atual:
 * nas ferias o painel abre com informacao, e nao vazio.
 */
export function readFilter(params: URLSearchParams, options: OptionsDto, now: string): PanelFilter {
  const last = options.lastDate ?? now;
  const get = (key: keyof typeof FILTER_PARAMS): string | null => params.get(FILTER_PARAMS[key]);
  const month = get('month');
  const year = get('year');
  const end = get('end');
  const safeEnd = isDay(end) ? end : last;
  const start = get('start');
  return {
    mode: PERIOD_MODES.find((mode) => mode === get('mode')) ?? 'mes',
    month: isMonth(month) ? month : last.slice(0, 7),
    year: year !== null && /^\d{4}$/.test(year) ? year : last.slice(0, 4),
    start: isDay(start) ? start : addDays(safeEnd, -29),
    end: safeEnd,
    machine: options.machines.find((machine) => machine.name === get('machine'))?.name ?? null,
    mixer: options.mixers.find((mixer) => mixer === get('mixer')) ?? null,
    granularity: GRANULARITIES.find((item) => item === get('granularity')) ?? null,
  };
}

export function isFilterValid(filter: PanelFilter): boolean {
  return filter.mode !== 'periodo' || filter.start <= filter.end;
}

export function toQuery(filter: PanelFilter, now: string): PanelQueryDto {
  const { machine, mixer, granularity, start, end } = filter;
  const period =
    filter.mode === 'mes'
      ? monthPeriod(filter.month, now)
      : filter.mode === 'ano'
        ? yearPeriod(filter.year, now)
        : { start, end };
  return { period, machine, mixer, granularity };
}

/** Mudar qualquer filtro volta para a primeira pagina da lista. */
export function writeFilter(
  params: URLSearchParams,
  change: Partial<PanelFilter>,
): URLSearchParams {
  const next = new URLSearchParams(params);
  next.delete(FILTER_PARAMS.page);
  for (const [key, value] of Object.entries(change) as [keyof PanelFilter, string | null][]) {
    if (value === null) next.delete(FILTER_PARAMS[key]);
    else next.set(FILTER_PARAMS[key], value);
  }
  return next;
}
