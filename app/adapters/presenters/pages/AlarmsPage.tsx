import { FAULT_COLOR, WARNING_COLOR } from '../../../core/domain/constants/panel.constants';
import type { AlarmKind, AlarmsDto } from '../../../core/domain/dtos/insights.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import { changeOf } from '../../../core/domain/models/consumption.model';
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
import { useAlarms, useAlarmSeries } from '../hooks/usePanelQueries';
import { useUrlChoice } from '../hooks/useUrlChoice';
import { PanelPage } from '../layout/PanelPage';
import { Button } from '../ui/button';
import { versusPrevious } from './OverviewPage';

const KIND_COLORS = { [t('faults')]: FAULT_COLOR, [t('warnings')]: WARNING_COLOR };
const colorOf = (kind: AlarmKind): string => (kind === 'fault' ? FAULT_COLOR : WARNING_COLOR);

function AlarmStats({ alarms }: { readonly alarms: AlarmsDto }) {
  const { current, previous } = alarms;
  const note = (now: number, before: number): string => versusPrevious(changeOf(now, before));
  return (
    <StatGrid label={t('kpisLabel')}>
      <Stat
        label={t('faults')}
        value={formatNumber(current.faults)}
        note={note(current.faults, previous.faults)}
      />
      <Stat
        label={t('faultTime')}
        value={formatMinutes(current.faultMinutes)}
        note={`${note(current.faultMinutes, previous.faultMinutes)}, ${t('faultTimeHint')}`}
      />
      <Stat
        label={t('warnings')}
        value={formatNumber(current.warnings)}
        note={note(current.warnings, previous.warnings)}
      />
      <Stat label={t('flickers')} value={formatNumber(current.flickers)} note={t('flickersHint')} />
    </StatGrid>
  );
}

function AlarmsContent({ query }: { readonly query: PanelQueryDto }) {
  const [area, chooseArea] = useUrlChoice('area');
  const [tag, chooseTag] = useUrlChoice('alarm');
  const alarms = useAlarms(query, area);
  const series = useAlarmSeries(query, area, tag);
  if (alarms.data === undefined) return <StateMessage query={alarms} />;
  const { areas, ranking, cells, open } = alarms.data;
  const points = series.data?.points ?? [];
  const showing = ranking.find((item) => item.tag === tag)?.message ?? tag;
  const stale = alarms.isPlaceholderData;
  if (areas.length === 0) {
    return (
      <>
        <AlarmStats alarms={alarms.data} />
        <Panel title={t('navAlarms')}>
          <p className="text-sm">{t('noAlarms')}</p>
        </Panel>
      </>
    );
  }
  return (
    <>
      <AlarmStats alarms={alarms.data} />
      <Panel
        title={t('alarmSeriesTitle')}
        hint={tag === null ? undefined : `${t('showingAlarm')} ${showing}`}
        stale={series.isPlaceholderData}
        aside={
          tag !== null && (
            <Button variant="outline" onClick={() => chooseTag(null)}>
              {t('clearAlarm')}
            </Button>
          )
        }
      >
        {series.data === undefined ? (
          <StateMessage query={series} />
        ) : (
          <ColumnsChart
            label={t('alarmSeriesTitle')}
            series={[t('faults'), t('warnings')]}
            colors={KIND_COLORS}
            granularity={series.data.granularity}
            height={280}
            rows={points.map((point) => ({
              bucket: point.bucket,
              values: { [t('faults')]: point.faults, [t('warnings')]: point.warnings },
            }))}
          />
        )}
      </Panel>
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Panel title={t('rankingTitle')} hint={t('rankingHint')} stale={stale}>
          <BarList
            selected={tag}
            onSelect={chooseTag}
            items={ranking.map((item) => ({
              id: item.tag,
              label: item.message,
              value: item.occurrences,
              text: formatNumber(item.occurrences),
              color: colorOf(item.kind),
              note: [
                t(item.kind === 'fault' ? 'faultSingle' : 'warningSingle'),
                `${formatMinutes(item.minutes)} ${t('inTotal')}`,
                `${formatMinutes(item.typicalS === null ? null : item.typicalS / 60)} ${t('typical')}`,
              ].join(', '),
            }))}
          />
        </Panel>
        <div className="flex min-w-0 flex-col gap-5">
          <Panel title={t('areasTitle')} hint={t('areasHint')} stale={stale}>
            <BarList
              selected={area}
              onSelect={chooseArea}
              items={areas.map((item) => ({
                id: item.area,
                label: item.area,
                value: item.faults,
                text: formatNumber(item.faults),
                color: FAULT_COLOR,
                note: `${formatMinutes(item.faultMinutes)} ${t('inFault')}, ${formatNumber(item.warnings)} ${t('warnings').toLowerCase()}`,
              }))}
            />
          </Panel>
          <Panel title={t('openTitle')} hint={t('openHint')} stale={stale}>
            {open.length === 0 ? (
              <p className="text-sm">{t('noOpen')}</p>
            ) : (
              <ul>
                {open.map((item) => (
                  <li key={item.tag} className="flex gap-3 border-t py-2 text-sm first:border-t-0">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-2.5 shrink-0 rounded-full"
                      style={{ background: colorOf(item.kind) }}
                    />
                    <span>
                      <span className="font-semibold">{item.message}</span>
                      <span className="text-muted-foreground block text-[13px]">
                        {t(item.kind === 'fault' ? 'faultSingle' : 'warningSingle')} {t('since')}{' '}
                        {formatMoment(item.startedAt)}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>
      <Panel title={t('faultHeatTitle')} hint={t('faultHeatHint')} stale={stale}>
        <HeatMap
          label={t('faultHeatTitle')}
          color={FAULT_COLOR}
          cells={cells.map((cell) => ({ ...cell, value: cell.faults }))}
          format={(value) => formatNumber(value)}
        />
      </Panel>
    </>
  );
}

export function AlarmsPage() {
  return (
    <PanelPage title={t('navAlarms')} shows={['granularity']}>
      {(query) => <AlarmsContent query={query} />}
    </PanelPage>
  );
}
