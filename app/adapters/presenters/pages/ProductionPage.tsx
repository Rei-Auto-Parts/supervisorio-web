import { MACHINE_COLORS, NEUTRAL_COLOR } from '../../../core/domain/constants/panel.constants';
import type { PauseClassDto, ProductionPaceDto } from '../../../core/domain/dtos/insights.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import { changePct, listMachines, toRows } from '../../../core/domain/models/consumption.model';
import {
  formatMinutes,
  formatMoment,
  formatNumber,
} from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';
import { BarList } from '../components/BarList';
import { ColumnsChart } from '../components/ColumnsChart';
import { HeatMap } from '../components/HeatMap';
import { Panel } from '../components/Panel';
import { Stat, StatGrid } from '../components/Stat';
import { StateMessage } from '../components/StateMessage';
import {
  useConsumptionSeries,
  useConsumptionSummary,
  useProductionPace,
} from '../hooks/usePanelQueries';
import { PanelPage } from '../layout/PanelPage';
import { versusPrevious } from './OverviewPage';

const colorOf = (machine: string): string => MACHINE_COLORS[machine] ?? NEUTRAL_COLOR;

function className(item: PauseClassDto): string {
  return item.toMinutes === null
    ? `${t('above4h')} (${t('excluded')})`
    : `${formatMinutes(item.fromMinutes)} ${t('classTo')} ${formatMinutes(item.toMinutes)}`;
}

function PacePanels({
  pace,
  stale,
}: {
  readonly pace: ProductionPaceDto;
  readonly stale: boolean;
}) {
  return (
    <>
      <Panel title={t('heatTitle')} hint={t('heatHint')} stale={stale}>
        {pace.machines.map(({ machine }) => (
          <div key={machine} className="flex min-w-0 flex-col gap-1">
            <h3 className="text-base font-bold">{machine}</h3>
            <HeatMap
              label={`${t('heatTitle')}, ${machine}`}
              cells={pace.cells
                .filter((cell) => cell.machine === machine)
                .map((cell) => ({ ...cell, value: cell.moldsPerHour }))}
              format={(value) => formatNumber(value)}
            />
          </div>
        ))}
      </Panel>
      <div className="grid items-start gap-5 xl:grid-cols-2">
        <Panel title={t('pausesTitle')} hint={t('pausesHint')} stale={stale}>
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {pace.machines.map(({ machine }) => (
              <div key={machine}>
                <h3 className="text-base font-bold">{machine}</h3>
                <BarList
                  items={pace.classes
                    .filter((item) => item.machine === machine)
                    .map((item) => ({
                      id: String(item.fromMinutes),
                      label: className(item),
                      value: item.pauses,
                      text: `${formatNumber(item.pauses)} ${t('timesUnit')}`,
                      note: formatMinutes(item.minutes),
                      color: item.toMinutes === null ? NEUTRAL_COLOR : colorOf(machine),
                    }))}
                />
              </div>
            ))}
          </div>
        </Panel>
        <Panel title={t('longestTitle')} hint={t('longestHint')} stale={stale}>
          <BarList
            items={pace.longest.map((pause) => ({
              id: `${pause.machine}-${pause.startedAt}`,
              label: `${pause.machine}, ${formatMoment(pause.startedAt)}`,
              value: pause.minutes,
              text: formatMinutes(pause.minutes),
              note: pause.alarm ?? t('noAlarm'),
              color: colorOf(pause.machine),
            }))}
          />
        </Panel>
      </div>
    </>
  );
}

function ProductionContent({ query }: { readonly query: PanelQueryDto }) {
  const summary = useConsumptionSummary(query);
  const series = useConsumptionSeries(query);
  const pace = useProductionPace(query);
  if (summary.data === undefined || series.data === undefined) {
    return <StateMessage query={summary.data === undefined ? summary : series} />;
  }
  const { points, granularity } = series.data;
  const machines = listMachines(points);
  return (
    <>
      <StatGrid label={t('kpisLabel')}>
        {summary.data.current.machines.map(({ machine, molds }) => (
          <Stat
            key={machine}
            label={`${t('molds')}, ${machine}`}
            value={formatNumber(molds)}
            note={versusPrevious(
              changePct(
                summary.data,
                (totals) => totals.machines.find((item) => item.machine === machine)?.molds ?? null,
              ),
            )}
            trend={points.filter((point) => point.machine === machine).map((point) => point.molds)}
            color={colorOf(machine)}
          />
        ))}
        {(pace.data?.machines ?? []).map((item) => (
          <Stat
            key={item.machine}
            label={`${t('typicalInterval')}, ${item.machine}`}
            value={
              item.typicalIntervalS === null
                ? formatNumber(null)
                : `${formatNumber(item.typicalIntervalS)} ${t('unitSecond')}`
            }
            note={t('betweenRecords')}
          />
        ))}
      </StatGrid>
      <Panel
        title={t('moldsChart')}
        hint={granularity === 'week' ? t('weekHint') : undefined}
        stale={series.isPlaceholderData}
      >
        {machines.length === 0 ? (
          <p className="text-muted-foreground text-sm">{t('emptyPeriod')}</p>
        ) : (
          <ColumnsChart
            label={t('moldsChart')}
            series={machines}
            granularity={granularity}
            rows={toRows(
              points,
              (point) => point.machine,
              (point) => point.molds,
            )}
          />
        )}
      </Panel>
      {pace.data === undefined ? (
        <StateMessage query={pace} />
      ) : (
        pace.data.machines.length > 0 && (
          <PacePanels pace={pace.data} stale={pace.isPlaceholderData} />
        )
      )}
    </>
  );
}

export function ProductionPage() {
  return (
    <PanelPage title={t('navProduction')} shows={['machine', 'granularity']}>
      {(query) => <ProductionContent query={query} />}
    </PanelPage>
  );
}
