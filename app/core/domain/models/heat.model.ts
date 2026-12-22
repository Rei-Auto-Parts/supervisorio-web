export const WEEKDAYS = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'] as const;
export const HOURS: readonly number[] = Array.from({ length: 24 }, (_, hour) => hour);

export interface HeatCell {
  readonly weekday: number;
  readonly hour: number;
  readonly value: number;
}

export interface HeatRow {
  readonly weekday: number;
  readonly label: string;
  /** Um por hora; nulo quando nao houve registro. `strength` vai de 0 a 1 sobre o maior valor. */
  readonly cells: ReadonlyArray<{ readonly value: number; readonly strength: number } | null>;
}

export function toHeatRows(cells: readonly HeatCell[]): HeatRow[] {
  const top = Math.max(...cells.map((cell) => cell.value), 0);
  const byKey = new Map(cells.map((cell) => [`${cell.weekday}-${cell.hour}`, cell.value]));
  return WEEKDAYS.map((label, index) => ({
    weekday: index + 1,
    label,
    cells: HOURS.map((hour) => {
      const value = byKey.get(`${index + 1}-${hour}`);
      return value === undefined || top === 0 ? null : { value, strength: value / top };
    }),
  }));
}
