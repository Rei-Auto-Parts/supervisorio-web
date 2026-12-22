import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from 'recharts';
import type { Granularity } from '../../../core/domain/constants/filters.constants';
import { MACHINE_COLORS, NEUTRAL_COLOR } from '../../../core/domain/constants/panel.constants';
import { layoutBars } from '../../../core/domain/models/chart-layout.model';
import type { SeriesRow } from '../../../core/domain/models/consumption.model';
import { formatBucket, formatNumber } from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';
import { useElementWidth } from '../hooks/useElementWidth';

interface ColumnsChartProps {
  readonly label: string;
  readonly rows: readonly SeriesRow[];
  readonly series: readonly string[];
  readonly granularity: Granularity;
  /** Cor por serie; sem ela, vale a cor da moldadora. */
  readonly colors?: Readonly<Record<string, string>>;
  readonly height?: number;
}

const TICK = { fontSize: 12, fill: 'var(--muted-foreground)' };

/** Zero sai sem rotulo: a barra ausente ja diz isso, e o grafico fica limpo. */
function barLabel(value: unknown): string {
  const amount = Number(value);
  return amount > 0 ? formatNumber(amount, amount < 10 && !Number.isInteger(amount) ? 1 : 0) : '';
}

/** Colunas por moldadora com o valor sempre escrito. Sem largura, o rotulo vira e o grafico rola. */
export function ColumnsChart({
  label,
  rows,
  series,
  granularity,
  colors = MACHINE_COLORS,
  height = 320,
}: ColumnsChartProps) {
  const [ref, available] = useElementWidth();
  const { width, vertical } = layoutBars(
    available,
    rows.length,
    series.length,
    rows.flatMap((row) => series.map((name) => barLabel(row.values[name]))),
  );
  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <figcaption className="flex flex-wrap gap-4 text-sm font-medium">
        {series.map((name) => (
          <span key={name} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-3 rounded-sm"
              style={{ background: colors[name] ?? NEUTRAL_COLOR }}
            />
            {name}
          </span>
        ))}
        {width > available && (
          <span className="text-muted-foreground font-normal">{t('scrollHint')}</span>
        )}
      </figcaption>
      <div ref={ref} className="overflow-x-auto" tabIndex={0} role="group" aria-label={label}>
        <BarChart
          width={width}
          height={height}
          data={[...rows]}
          barGap={2}
          barCategoryGap={5}
          margin={{ top: vertical ? 48 : 22, right: 4, bottom: 4, left: 0 }}
        >
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="bucket"
            interval={0}
            tickLine={false}
            axisLine={{ stroke: 'var(--border)' }}
            tick={TICK}
            tickFormatter={(bucket: string) => formatBucket(bucket, granularity)}
          />
          <YAxis
            width={60}
            tickLine={false}
            axisLine={false}
            tick={TICK}
            tickFormatter={(value: number) => formatNumber(value)}
          />
          {series.map((name) => (
            <Bar
              key={name}
              name={name}
              dataKey={(row: SeriesRow) => row.values[name] ?? 0}
              fill={colors[name] ?? NEUTRAL_COLOR}
              radius={[4, 4, 0, 0]}
              maxBarSize={56}
              isAnimationActive={false}
            >
              <LabelList
                position="top"
                formatter={barLabel}
                angle={vertical ? -90 : 0}
                offset={vertical ? 22 : 6}
                fill="var(--foreground)"
                fontSize={12}
                fontWeight={600}
              />
            </Bar>
          ))}
        </BarChart>
      </div>
    </figure>
  );
}
