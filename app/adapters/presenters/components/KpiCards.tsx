import type {
  ConsumptionSummaryDto,
  PeriodTotalsDto,
} from '../../../core/domain/dtos/consumption.dto';
import type { DosingSummaryDto } from '../../../core/domain/dtos/dosing.dto';
import { changePct, sandPerMold, sumBy } from '../../../core/domain/models/consumption.model';
import { formatNumber, formatSigned } from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';

interface KpiCardsProps {
  readonly summary: ConsumptionSummaryDto;
  readonly dosing: DosingSummaryDto | undefined;
  /** Com um misturador so, a areia por molde seria falsa: os moldes usam areia dos dois. */
  readonly allMixers: boolean;
}

function Kpi({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="bg-card flex flex-col gap-1 rounded-xl p-3 sm:p-4">
      <dt className="text-muted-foreground text-sm">{label}</dt>
      <dd className="text-2xl leading-tight sm:text-3xl font-bold whitespace-nowrap">{value}</dd>
      <dd className="text-sm">{note}</dd>
    </div>
  );
}

export function KpiCards({ summary, dosing, allMixers }: KpiCardsProps) {
  const note = (measure: (totals: PeriodTotalsDto) => number | null): string => {
    const change = changePct(summary, measure);
    return change === null ? t('noBase') : `${formatSigned(change)} ${t('vsPrevious')}`;
  };
  const molds = (totals: PeriodTotalsDto): number => sumBy(totals, (item) => item.molds);
  const batches = (totals: PeriodTotalsDto): number => sumBy(totals, (item) => item.batches);
  const tons = (totals: PeriodTotalsDto): number => sumBy(totals, (item) => item.sandKg) / 1000;
  const sand = dosing?.current.find((item) => item.component === 'sand');
  const sandBefore = dosing?.previous.find((item) => item.component === 'sand');
  return (
    <dl
      aria-label={t('kpisLabel')}
      className="grid grid-cols-[repeat(auto-fit,minmax(min(185px,45%),1fr))] gap-4"
    >
      <Kpi label={t('molds')} value={formatNumber(molds(summary.current))} note={note(molds)} />
      <Kpi
        label={t('batches')}
        value={formatNumber(batches(summary.current))}
        note={note(batches)}
      />
      <Kpi
        label={t('sandWeighed')}
        value={`${formatNumber(tons(summary.current))} ${t('unitTon')}`}
        note={note(tons)}
      />
      {allMixers &&
        summary.current.machines.map(({ machine }) => {
          const measure = (totals: PeriodTotalsDto): number | null =>
            sandPerMold(totals.machines.find((item) => item.machine === machine));
          const value = measure(summary.current);
          return (
            <Kpi
              key={machine}
              label={`${t('sandPerMold')}, ${machine}`}
              value={
                value === null ? formatNumber(null) : `${formatNumber(value, 1)} ${t('unitKg')}`
              }
              note={note(measure)}
            />
          );
        })}
      <Kpi
        label={t('sandDeviation')}
        value={formatSigned(sand?.deviationPct ?? null)}
        note={`${t('previousValue')} ${formatSigned(sandBefore?.deviationPct ?? null)}`}
      />
    </dl>
  );
}
