import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import { DEFAULT_COMPONENT, FAULT_COLOR } from '../../../core/domain/constants/panel.constants';
import {
  changeOf,
  changePct,
  sumBy,
  totalsByBucket,
} from '../../../core/domain/models/consumption.model';
import {
  formatMinutes,
  formatNumber,
  formatPeriod,
  formatSigned,
} from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';
import { FlowMap } from '../components/FlowMap';
import { Panel } from '../components/Panel';
import { Stat, StatGrid } from '../components/Stat';
import { StateMessage } from '../components/StateMessage';
import { Timeline } from '../components/Timeline';
import {
  useAlarms,
  useAlarmSeries,
  useConsumptionSeries,
  useConsumptionSummary,
  useDosingSeries,
  useDosingSummary,
  useFlow,
  useProductionPace,
} from '../hooks/usePanelQueries';
import { PanelPage } from '../layout/PanelPage';

/** `+4,2% vs. anterior`, ou o aviso de que nao ha base. */
export function versusPrevious(change: number | null): string {
  return change === null ? t('noBase') : `${formatSigned(change)} ${t('vsPrevious')}`;
}

function OverviewContent({ query }: { readonly query: PanelQueryDto }) {
  const flow = useFlow(query);
  const summary = useConsumptionSummary(query);
  const series = useConsumptionSeries(query);
  const dosing = useDosingSummary(query);
  const deviation = useDosingSeries(query, DEFAULT_COMPONENT);
  const alarms = useAlarms(query, null);
  const alarmSeries = useAlarmSeries(query, null, null);
  const pace = useProductionPace(query);

  if (flow.data === undefined || summary.data === undefined) {
    return <StateMessage query={flow.data === undefined ? flow : summary} />;
  }
  const { current, previous, comparable } = summary.data;
  const points = series.data?.points ?? [];
  const buckets = [...new Set(points.map((point) => point.bucket))];
  const sand = dosing.data?.current.find((item) => item.component === DEFAULT_COMPONENT);
  const sandBefore = dosing.data?.previous.find((item) => item.component === DEFAULT_COMPONENT);
  // O desvio vem por misturador; a linha do tempo mostra a media pesada pelas bateladas.
  const deviationAt = (bucket: string): number | null => {
    const found = (deviation.data?.points ?? []).filter(
      (point) => point.bucket === bucket && point.deviationPct !== null,
    );
    const batches = found.reduce((sum, point) => sum + point.comparedBatches, 0);
    if (batches === 0) return null;
    return (
      found.reduce((sum, point) => sum + (point.deviationPct ?? 0) * point.comparedBatches, 0) /
      batches
    );
  };
  const faults = alarmSeries.data?.points ?? [];
  return (
    <>
      <p className="text-muted-foreground -mb-1 text-sm">
        {formatPeriod(current.period)}. {t('comparedWith')} {formatPeriod(previous.period)}.
      </p>
      <FlowMap links={flow.data} machines={current.machines} />
      <StatGrid label={t('kpisLabel')}>
        <Stat
          label={t('molds')}
          value={formatNumber(sumBy(current, (item) => item.molds))}
          note={versusPrevious(
            changePct(summary.data, (totals) => sumBy(totals, (item) => item.molds)),
          )}
          trend={totalsByBucket(points, (point) => point.molds)}
        />
        <Stat
          label={t('batches')}
          value={formatNumber(sumBy(current, (item) => item.batches))}
          note={versusPrevious(
            changePct(summary.data, (totals) => sumBy(totals, (item) => item.batches)),
          )}
          trend={totalsByBucket(points, (point) => point.batches)}
        />
        <Stat
          label={t('sandDeviation')}
          value={formatSigned(sand?.deviationPct ?? null)}
          note={`${t('previousValue')} ${formatSigned(sandBefore?.deviationPct ?? null)}`}
        />
        <Stat
          label={t('faults')}
          value={formatNumber(alarms.data?.current.faults ?? null)}
          note={
            alarms.data === undefined
              ? undefined
              : versusPrevious(
                  comparable
                    ? changeOf(alarms.data.current.faults, alarms.data.previous.faults)
                    : null,
                )
          }
          trend={faults.map((point) => point.faults)}
          color={FAULT_COLOR}
        />
        {(pace.data?.machines ?? []).map((machine) => (
          <Stat
            key={machine.machine}
            label={`${t('pauseTime')}, ${machine.machine}`}
            value={formatMinutes(machine.pauseMinutes)}
            note={`${formatNumber(machine.pauses)} ${t('timesUnit')}`}
          />
        ))}
      </StatGrid>
      {series.data !== undefined && points.length > 0 && (
        <Panel title={t('lanesTitle')} hint={t('lanesHint')} stale={series.isPlaceholderData}>
          <Timeline
            label={t('lanesTitle')}
            buckets={buckets}
            granularity={series.data.granularity}
            lanes={[
              {
                name: t('molds'),
                color: 'var(--machine-a)',
                values: totalsByBucket(points, (point) => point.molds),
                format: (value) => formatNumber(value),
              },
              {
                name: t('sandDeviation'),
                color: 'var(--brand)',
                values: buckets.map(deviationAt),
                format: (value) => formatSigned(value),
              },
              {
                name: t('laneFaults'),
                color: FAULT_COLOR,
                values: buckets.map(
                  (bucket) => faults.find((point) => point.bucket === bucket)?.faults ?? 0,
                ),
                format: (value) => formatNumber(value),
              },
            ]}
          />
        </Panel>
      )}
    </>
  );
}

export function OverviewPage() {
  return (
    <PanelPage title={t('navOverview')} shows={['granularity']}>
      {(query) => <OverviewContent query={query} />}
    </PanelPage>
  );
}
