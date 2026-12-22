/** Medidas para o rotulo caber sempre em todo ponto; quando falta largura, o grafico rola. */
const AXIS_WIDTH = 60;
const VERTICAL_LABEL_WIDTH = 15;
const CHAR_WIDTH = 7;
const MIN_BUCKET_WIDTH = 34;
const BUCKET_GAP = 4;

export interface ChartLayout {
  readonly width: number;
  readonly vertical: boolean;
}

function longest(labels: readonly string[]): number {
  return labels.reduce((size, label) => Math.max(size, label.length), 0) * CHAR_WIDTH;
}

export function layoutBars(
  available: number,
  buckets: number,
  series: number,
  labels: readonly string[],
): ChartLayout {
  const needed = (label: number): number =>
    AXIS_WIDTH + buckets * Math.max(MIN_BUCKET_WIDTH, series * label + BUCKET_GAP);
  const vertical = needed(longest(labels) + 2) > available;
  return {
    width: vertical ? Math.max(available, needed(VERTICAL_LABEL_WIDTH)) : available,
    vertical,
  };
}

export function layoutLine(available: number, buckets: number, labels: readonly string[]): number {
  return Math.max(
    available,
    AXIS_WIDTH + 20 + buckets * Math.max(MIN_BUCKET_WIDTH, longest(labels) - 1),
  );
}

const MAX_STEPS = 4;
const LABEL_ROOM = 0.6;

/** Marcas redondas do eixo, com folga para o rotulo nao encostar na borda. */
export function lineTicks(values: ReadonlyArray<number | null>): number[] {
  const known = values.filter((value): value is number => value !== null);
  if (known.length === 0) return [0, 1];
  const low = Math.min(...known);
  const high = Math.max(...known);
  const rough = Math.max(high - low, Math.abs(high) * 0.02, 0.1) / MAX_STEPS;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = ([1, 2, 5].find((factor) => factor * power >= rough) ?? 10) * power;
  const first = Math.floor(low / step - LABEL_ROOM);
  const last = Math.ceil(high / step + LABEL_ROOM);
  return Array.from({ length: last - first + 1 }, (_, index) =>
    Number(((first + index) * step).toPrecision(12)),
  );
}

/** Fracao da altura do grafico a partir da qual a descida conta como vale. */
const VALLEY_DEPTH = 0.1;

/** No fundo de um vale o rotulo vai para baixo do ponto, longe da linha. `span` e o eixo todo. */
export function isValley(
  values: ReadonlyArray<number | null>,
  index: number,
  span: number,
): boolean {
  const value = values[index];
  if (value === null || value === undefined) return false;
  const around = [values[index - 1], values[index + 1]].filter(
    (item): item is number => item !== null && item !== undefined,
  );
  return (
    around.length > 0 && around.reduce((sum, item) => sum + item - value, 0) > span * VALLEY_DEPTH
  );
}
