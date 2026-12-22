import type { Granularity } from '../../../core/domain/constants/filters.constants';
import { formatBucket } from '../../../core/domain/models/format.model';
import { useElementWidth } from '../hooks/useElementWidth';

export interface Lane {
  readonly name: string;
  readonly color: string;
  readonly values: ReadonlyArray<number | null>;
  readonly format: (value: number) => string;
}

interface TimelineProps {
  readonly label: string;
  readonly buckets: readonly string[];
  readonly granularity: Granularity;
  readonly lanes: readonly Lane[];
}

const LANE_HEIGHT = 122;
const NAME_HEIGHT = 40;
const PLOT_HEIGHT = 66;
const MIN_COLUMN = 36;

/** Faixas empilhadas sobre o mesmo eixo de datas. Valor negativo desce abaixo da linha do zero. */
export function Timeline({ label, buckets, granularity, lanes }: TimelineProps) {
  const [ref, available] = useElementWidth();
  const width = Math.max(available, buckets.length * MIN_COLUMN);
  const column = width / Math.max(buckets.length, 1);
  const bar = Math.min(column * 0.62, 46);
  const center = (index: number): number => column * (index + 0.5);
  const height = lanes.length * LANE_HEIGHT + 26;
  return (
    <div ref={ref} className="overflow-x-auto" tabIndex={0} role="group" aria-label={label}>
      <svg width={width} height={height} className="block" fontSize={12}>
        {lanes.map((lane, row) => {
          const known = lane.values.filter((value): value is number => value !== null);
          const high = Math.max(...known, 0);
          const low = Math.min(...known, 0);
          const scale = PLOT_HEIGHT / (high - low || 1);
          const zero = row * LANE_HEIGHT + NAME_HEIGHT + high * scale;
          return (
            <g key={lane.name}>
              <text
                x={0}
                y={row * LANE_HEIGHT + 16}
                fontSize={14}
                fontWeight={700}
                fill="var(--foreground)"
              >
                {lane.name}
              </text>
              <line x1={0} x2={width} y1={zero} y2={zero} stroke="var(--border)" />
              {lane.values.map((value, index) => {
                if (value === null || (value === 0 && low === 0)) return null;
                const size = Math.max(Math.abs(value) * scale, 1.5);
                const up = value >= 0;
                return (
                  <g key={buckets[index]}>
                    <rect
                      x={center(index) - bar / 2}
                      y={up ? zero - size : zero}
                      width={bar}
                      height={size}
                      rx={2}
                      fill={lane.color}
                    />
                    <text
                      x={center(index)}
                      y={up ? zero - size - 6 : zero + size + 14}
                      textAnchor="middle"
                      fontWeight={600}
                      fill="var(--foreground)"
                    >
                      {lane.format(value)}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
        {buckets.map((bucket, index) => (
          <text
            key={bucket}
            x={center(index)}
            y={height - 6}
            textAnchor="middle"
            fill="var(--muted-foreground)"
          >
            {formatBucket(bucket, granularity)}
          </text>
        ))}
      </svg>
    </div>
  );
}
