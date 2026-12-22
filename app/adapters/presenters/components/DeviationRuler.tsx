import type { ComponentDosingDto } from '../../../core/domain/dtos/dosing.dto';
import { rulerPosition, toRulerRows } from '../../../core/domain/models/deviation.model';
import { formatSigned } from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';

const MARKS = [-15, -10, -5, 0, 5, 10, 15] as const;

interface DeviationRulerProps {
  readonly name: string;
  readonly components: readonly ComponentDosingDto[];
}

/** Cada componente numa regua com a receita no centro. */
export function DeviationRuler({ name, components }: DeviationRulerProps) {
  const rows = toRulerRows(components);
  if (rows.length === 0) {
    return <p className="text-muted-foreground text-sm">{t('noValues')}</p>;
  }
  return (
    <div role="group" aria-label={name} className="flex min-w-0 flex-col gap-1">
      <h3 className="text-base font-bold">{name}</h3>
      <div className="text-muted-foreground flex justify-between text-[13px]">
        <span>{t('below')}</span>
        <span>{t('above')}</span>
      </div>
      <ul className="flex flex-col">
        {rows.map((row) => (
          <li key={row.component} className="border-t py-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="font-semibold">{row.name}</span>
              <span>
                <strong className="text-xl tabular-nums">{formatSigned(row.deviation)}</strong>
                <span className="text-muted-foreground ml-2 text-[13px] tabular-nums">
                  {formatSigned(row.low)} {t('spreadTo')} {formatSigned(row.high)}
                </span>
              </span>
            </div>
            <div aria-hidden="true" className="relative mt-2 h-6">
              <span className="bg-muted absolute inset-x-0 top-1.5 h-3 rounded-full" />
              {MARKS.map((mark) => (
                <span
                  key={mark}
                  className={
                    mark === 0
                      ? 'bg-foreground absolute top-0 h-6 w-0.5 -translate-x-1/2'
                      : 'bg-border absolute top-1.5 h-3 w-px'
                  }
                  style={{ left: `${rulerPosition(mark)}%` }}
                />
              ))}
              <span
                className="bg-brand absolute top-1.5 h-3 rounded-full opacity-55"
                style={{ left: `${row.from}%`, width: `${Math.max(row.to - row.from, 1)}%` }}
              />
              <span
                className="bg-primary ring-card absolute top-0.5 size-5 -translate-x-1/2 rounded-full ring-3"
                style={{ left: `${row.marker}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="text-muted-foreground relative h-5 border-t text-[13px] tabular-nums">
        {MARKS.map((mark) => (
          <span
            key={mark}
            className={
              mark === -15
                ? 'absolute pt-1'
                : mark === 15
                  ? 'absolute right-0 pt-1'
                  : 'absolute -translate-x-1/2 pt-1'
            }
            style={mark === 15 ? undefined : { left: `${rulerPosition(mark)}%` }}
          >
            {formatSigned(mark, 0)}
          </span>
        ))}
      </div>
    </div>
  );
}
