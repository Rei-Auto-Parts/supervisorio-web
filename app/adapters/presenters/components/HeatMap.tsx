import { type HeatCell, HOURS, toHeatRows } from '../../../core/domain/models/heat.model';

interface HeatMapProps {
  readonly label: string;
  readonly cells: readonly HeatCell[];
  readonly format: (value: number) => string;
  readonly color?: string;
}

/** Sete dias por 24 horas. O numero fica dentro da celula; a cor so ajuda a achar o padrao. */
export function HeatMap({ label, cells, format, color = 'var(--heat)' }: HeatMapProps) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={label}>
      <table className="w-full min-w-[860px] table-fixed border-separate border-spacing-[2px] text-xs">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            <th className="w-10" />
            {HOURS.map((hour) => (
              <th key={hour} scope="col" className="text-muted-foreground pb-1 font-medium">
                {hour}h
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {toHeatRows(cells).map((row) => (
            <tr key={row.weekday}>
              <th scope="row" className="text-left text-sm font-semibold">
                {row.label}
              </th>
              {row.cells.map((cell, hour) => (
                <td
                  key={hour}
                  className="bg-muted h-9 rounded-[3px] text-center font-semibold tabular-nums"
                  style={
                    cell === null
                      ? undefined
                      : {
                          background: `color-mix(in oklab, ${color} ${Math.round(8 + cell.strength * 92)}%, var(--card))`,
                          color: cell.strength > 0.52 ? 'var(--heat-ink)' : 'var(--foreground)',
                        }
                  }
                >
                  {cell !== null && format(cell.value)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
