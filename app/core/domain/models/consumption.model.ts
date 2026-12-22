import type {
  ConsumptionPointDto,
  ConsumptionSummaryDto,
  MachineTotalsDto,
  PeriodTotalsDto,
} from '../dtos/consumption.dto';

type Measure = (totals: MachineTotalsDto) => number;

export function sumBy(totals: PeriodTotalsDto, measure: Measure): number {
  return totals.machines.reduce((sum, machine) => sum + measure(machine), 0);
}

export function sandPerMold(totals: MachineTotalsDto | undefined): number | null {
  return totals === undefined || totals.molds === 0 || totals.sandKg === 0
    ? null
    : totals.sandKg / totals.molds;
}

/** Variacao em %. Sem base justa de comparacao nao ha variacao, em vez de um numero enganoso. */
export function changePct(
  summary: ConsumptionSummaryDto,
  measure: (totals: PeriodTotalsDto) => number | null,
): number | null {
  const now = measure(summary.current);
  const before = measure(summary.previous);
  if (!summary.comparable || now === null || before === null || before === 0) return null;
  return (now / before - 1) * 100;
}

export function changeOf(now: number, before: number): number | null {
  return before === 0 ? null : (now / before - 1) * 100;
}

/** Soma por data, na ordem do eixo: a linha miuda dos indicadores. */
export function totalsByBucket<P extends { readonly bucket: string }>(
  points: readonly P[],
  valueOf: (point: P) => number,
): number[] {
  const totals = new Map<string, number>();
  for (const point of points) {
    totals.set(point.bucket, (totals.get(point.bucket) ?? 0) + valueOf(point));
  }
  return [...totals.values()];
}

export interface SeriesRow {
  readonly bucket: string;
  readonly values: Readonly<Record<string, number | null>>;
}

/** Junta os pontos da mesma data numa linha, com um valor por serie, na ordem recebida. */
export function toRows<P extends { readonly bucket: string }>(
  points: readonly P[],
  nameOf: (point: P) => string,
  valueOf: (point: P) => number | null,
): SeriesRow[] {
  const rows = new Map<string, Record<string, number | null>>();
  for (const point of points) {
    const values = rows.get(point.bucket) ?? {};
    values[nameOf(point)] = valueOf(point);
    rows.set(point.bucket, values);
  }
  return [...rows].map(([bucket, values]) => ({ bucket, values }));
}

export function listMachines(points: readonly ConsumptionPointDto[]): string[] {
  return [...new Set(points.map((point) => point.machine))];
}
