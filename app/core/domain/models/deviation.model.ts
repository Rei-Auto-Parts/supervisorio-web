import type { ComponentDosingDto } from '../dtos/dosing.dto';

/** A regua vai ate este desvio; o que passa encosta na ponta e o numero escrito diz quanto foi. */
export const RULER_LIMIT = 15;

export interface RulerRow {
  readonly component: string;
  readonly name: string;
  readonly deviation: number;
  /** Posicoes na regua, em % da largura. */
  readonly marker: number;
  readonly from: number;
  readonly to: number;
  readonly low: number;
  readonly high: number;
}

export function rulerPosition(deviation: number): number {
  const clipped = Math.max(-RULER_LIMIT, Math.min(RULER_LIMIT, deviation));
  return ((clipped + RULER_LIMIT) / (2 * RULER_LIMIT)) * 100;
}

/** So entra componente com receita gravada no periodo. */
export function toRulerRows(components: readonly ComponentDosingDto[]): RulerRow[] {
  return components.flatMap((item) => {
    if (item.deviationPct === null) return [];
    const low = item.lowDeviationPct ?? item.deviationPct;
    const high = item.highDeviationPct ?? item.deviationPct;
    return [
      {
        component: item.component,
        name: item.name,
        deviation: item.deviationPct,
        marker: rulerPosition(item.deviationPct),
        from: rulerPosition(low),
        to: rulerPosition(high),
        low,
        high,
      },
    ];
  });
}
