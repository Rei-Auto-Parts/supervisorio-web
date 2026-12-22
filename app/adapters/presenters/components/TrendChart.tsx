import { CartesianGrid, LabelList, Line, LineChart, ReferenceLine, XAxis, YAxis } from 'recharts';
import type { Granularity } from '../../../core/domain/constants/filters.constants';
import { isValley, layoutLine, lineTicks } from '../../../core/domain/models/chart-layout.model';
import type { SeriesRow } from '../../../core/domain/models/consumption.model';
import { formatBucket } from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';
import { useElementWidth } from '../hooks/useElementWidth';

interface TrendChartProps {
  readonly name: string;
  readonly rows: readonly SeriesRow[];
  readonly granularity: Granularity;
  readonly color: string;
  readonly format: (value: number) => string;
  /** Marca o zero, para ver o que esta acima e abaixo da receita. */
  readonly showZero?: boolean;
}

const TICK = { fontSize: 12, fill: 'var(--muted-foreground)' };

/** Uma serie por grafico, com o valor escrito em cada ponto. Data sem valor deixa um vao. */
export function TrendChart({
  name,
  rows,
  granularity,
  color,
  format,
  showZero = false,
}: TrendChartProps) {
  const [ref, available] = useElementWidth();
  const values = rows.map((row) => row.values[name] ?? null);
  const empty = values.every((value) => value === null);
  const ticks = lineTicks(showZero ? [...values, 0] : values);
  const span = (ticks[ticks.length - 1] ?? 1) - (ticks[0] ?? 0);
  const labels = values.map((value) => (value === null ? '' : format(value)));
  return (
    <figure className="flex min-w-0 flex-col gap-1">
      <figcaption className="text-sm font-semibold">{name}</figcaption>
      <div ref={ref} className="overflow-x-auto" tabIndex={0} role="group" aria-label={name}>
        {empty ? (
          <p className="text-muted-foreground py-8 text-sm">{t('noValues')}</p>
        ) : (
          <LineChart
            width={layoutLine(available, rows.length, labels)}
            height={210}
            data={[...rows]}
            margin={{ top: 24, right: 28, bottom: 4, left: 0 }}
          >
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="bucket"
              interval={0}
              padding={{ left: 20, right: 4 }}
              tickLine={false}
              axisLine={{ stroke: 'var(--border)' }}
              tick={TICK}
              tickFormatter={(bucket: string) => formatBucket(bucket, granularity)}
            />
            <YAxis
              width={60}
              domain={[ticks[0] ?? 0, ticks[ticks.length - 1] ?? 1]}
              ticks={ticks}
              tickLine={false}
              axisLine={false}
              tick={TICK}
              tickFormatter={format}
            />
            {showZero && <ReferenceLine y={0} stroke="var(--muted-foreground)" />}
            <Line
              name={name}
              dataKey={(row: SeriesRow) => row.values[name] ?? null}
              stroke={color}
              strokeWidth={2}
              dot={{ r: 4, fill: color, stroke: 'var(--card)', strokeWidth: 2 }}
              isAnimationActive={false}
            >
              <LabelList
                content={({ x, y, index = 0 }) => (
                  <text
                    x={Number(x)}
                    y={Number(y) + (isValley(values, index, span) ? 20 : -10)}
                    textAnchor="middle"
                    fill="var(--foreground)"
                    fontSize={12}
                    fontWeight={600}
                  >
                    {labels[index]}
                  </text>
                )}
              />
            </Line>
          </LineChart>
        )}
      </div>
    </figure>
  );
}
