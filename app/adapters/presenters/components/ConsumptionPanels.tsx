import { MACHINE_COLORS, NEUTRAL_COLOR } from '../../../core/domain/constants/panel.constants';
import type { ConsumptionSeriesDto } from '../../../core/domain/dtos/consumption.dto';
import { listMachines, sandPerMold, toRows } from '../../../core/domain/models/consumption.model';
import { formatNumber } from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';
import { ColumnsChart } from './ColumnsChart';
import { Panel } from './Panel';
import { TrendChart } from './TrendChart';

interface ConsumptionPanelsProps {
  readonly series: ConsumptionSeriesDto;
  readonly allMixers: boolean;
  readonly stale: boolean;
}

export function ConsumptionPanels({ series, allMixers, stale }: ConsumptionPanelsProps) {
  const { points, granularity } = series;
  const machines = listMachines(points);
  const weekHint = granularity === 'week' ? t('weekHint') : undefined;
  if (machines.length === 0) {
    return (
      <Panel title={t('moldsChart')} stale={stale}>
        <p className="text-muted-foreground text-sm">{t('emptyPeriod')}</p>
      </Panel>
    );
  }
  const columns = { series: machines, granularity };
  return (
    <>
      <Panel title={t('moldsChart')} hint={weekHint} stale={stale}>
        <ColumnsChart
          {...columns}
          label={t('moldsChart')}
          rows={toRows(
            points,
            (point) => point.machine,
            (point) => point.molds,
          )}
        />
      </Panel>
      <Panel title={t('sandChart')} hint={weekHint} stale={stale}>
        <ColumnsChart
          {...columns}
          label={t('sandChart')}
          rows={toRows(
            points,
            (point) => point.machine,
            (point) => point.sandKg / 1000,
          )}
        />
      </Panel>
      <Panel
        title={t('sandPerMoldChart')}
        hint={allMixers ? t('axisHint') : t('needsAllMixers')}
        stale={stale}
      >
        {allMixers &&
          machines.map((machine) => (
            <TrendChart
              key={machine}
              name={machine}
              rows={toRows(points, (point) => point.machine, sandPerMold)}
              granularity={granularity}
              color={MACHINE_COLORS[machine] ?? NEUTRAL_COLOR}
              format={(value) => formatNumber(value, 1)}
            />
          ))}
      </Panel>
    </>
  );
}
