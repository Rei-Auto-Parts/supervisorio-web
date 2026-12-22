import { cn } from '../../../infra/tools/cn';

interface StatProps {
  readonly label: string;
  readonly value: string;
  readonly note?: string;
  /** Um valor por ponto do periodo; vira uma fileira de barras miudas, so para mostrar a forma. */
  readonly trend?: readonly number[];
  readonly color?: string;
  readonly className?: string;
}

const BAR = 5;
const HEIGHT = 34;

export function Stat({ label, value, note, trend = [], color, className }: StatProps) {
  const top = Math.max(...trend, 0);
  return (
    <div className={cn('bg-card flex flex-col gap-1 rounded-xl p-4', className)}>
      <dt className="text-muted-foreground text-sm font-medium">{label}</dt>
      <dd className="text-[26px] leading-tight font-bold tracking-tight whitespace-nowrap sm:text-[30px]">
        {value}
      </dd>
      {note !== undefined && <dd className="text-sm">{note}</dd>}
      {top > 0 && trend.length > 1 && (
        <dd aria-hidden="true" className="mt-auto pt-2">
          <svg
            viewBox={`0 0 ${trend.length * BAR} ${HEIGHT}`}
            preserveAspectRatio="none"
            className="h-9 w-full"
          >
            {trend.map((item, index) => {
              const height = Math.max((item / top) * HEIGHT, item > 0 ? 1 : 0);
              return (
                <rect
                  key={index}
                  x={index * BAR}
                  y={HEIGHT - height}
                  width={BAR - 1}
                  height={height}
                  fill={color ?? 'var(--brand)'}
                />
              );
            })}
          </svg>
        </dd>
      )}
    </div>
  );
}

export function StatGrid({
  label,
  children,
}: {
  readonly label: string;
  readonly children: React.ReactNode;
}) {
  return (
    <dl
      aria-label={label}
      className="grid grid-cols-[repeat(auto-fit,minmax(min(172px,45%),1fr))] gap-3 sm:gap-4"
    >
      {children}
    </dl>
  );
}
