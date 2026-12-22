import {
  DEFAULT_COMPONENT,
  MACHINE_COLORS,
  NEUTRAL_COLOR,
} from '../../../core/domain/constants/panel.constants';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import {
  listMachines,
  sandPerMold,
  sumBy,
  toRows,
  totalsByBucket,
} from '../../../core/domain/models/consumption.model';
import { formatNumber } from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';
import { ColumnsChart } from '../components/ColumnsChart';
import { Panel } from '../components/Panel';
import { SelectField } from '../components/SelectField';
import { Stat, StatGrid } from '../components/Stat';
import { StateMessage } from '../components/StateMessage';
import { TrendChart } from '../components/TrendChart';
import {
  useComponentSeries,
  useConsumptionSeries,
  useConsumptionSummary,
  useDosingSummary,
} from '../hooks/usePanelQueries';
import { useUrlChoice } from '../hooks/useUrlChoice';
import { PanelPage } from '../layout/PanelPage';

/** A areia passa facil de mil toneladas; o resto se le melhor em kg. */
function weight(total: number, unit: string): string {
  if (unit === '') return formatNumber(total);
  return total >= 100_000
    ? `${formatNumber(total / 1000)} ${t('unitTon')}`
    : `${formatNumber(total)} ${unit}`;
}

function ConsumptionContent({ query }: { readonly query: PanelQueryDto }) {
  const [asked, choose] = useUrlChoice('component');
  const summary = useConsumptionSummary(query);
  const series = useConsumptionSeries(query);
  const materials = useDosingSummary(query);
  const components = useComponentSeries(query);
  if (summary.data === undefined || materials.data === undefined) {
    return <StateMessage query={summary.data === undefined ? summary : materials} />;
  }
  // Com um misturador so, dividir pelos moldes seria falso: eles usam areia dos dois.
  const allMixers = query.mixer === null;
  // E com as duas moldadoras juntas a media misturaria moldes de tamanhos muito diferentes.
  const perMold = allMixers && query.machine !== null;
  const molds = sumBy(summary.data.current, (item) => item.molds);
  const list = materials.data.current;
  const component = list.find((item) => item.component === asked) ?? list[0];
  const points = components.data?.points ?? [];
  const chosen = points.filter((point) => point.component === component?.component);
  const inTons = component?.component === DEFAULT_COMPONENT;
  const machines = listMachines(series.data?.points ?? []);
  return (
    <>
      <StatGrid label={t('materialsTitle')}>
        {list.map((item) => (
          <Stat
            key={item.component}
            label={item.name}
            value={weight(item.total, item.unit)}
            note={
              perMold && molds > 0
                ? `${formatNumber(item.total / molds, item.component === DEFAULT_COMPONENT ? 1 : 2)}${item.unit === '' ? '' : ` ${item.unit}`} ${t('perMold')}`
                : undefined
            }
            trend={totalsByBucket(
              points.filter((point) => point.component === item.component),
              (point) => point.total,
            )}
          />
        ))}
      </StatGrid>
      <Panel
        title={t('componentChart')}
        hint={
          component === undefined
            ? undefined
            : `${component.name}${component.unit === '' ? '' : `, ${inTons ? t('unitTon') : component.unit}`}`
        }
        stale={components.isPlaceholderData}
        aside={
          <SelectField
            label={t('componentLabel')}
            value={component?.component ?? ''}
            options={list.map((item) => ({ value: item.component, label: item.name }))}
            onChange={(value) => value !== asked && choose(value)}
          />
        }
      >
        {components.data === undefined ? (
          <StateMessage query={components} />
        ) : chosen.every((point) => point.total === 0) ? (
          <p className="text-muted-foreground text-sm">{t('noValues')}</p>
        ) : (
          <ColumnsChart
            label={t('componentChart')}
            series={[...new Set(chosen.map((point) => point.machine))]}
            granularity={components.data.granularity}
            rows={toRows(
              chosen,
              (point) => point.machine,
              (point) => (inTons ? point.total / 1000 : point.total),
            )}
          />
        )}
      </Panel>
      {series.data !== undefined && machines.length > 0 && (
        <Panel
          title={t('sandPerMoldChart')}
          hint={allMixers ? t('axisHint') : t('needsAllMixers')}
          stale={series.isPlaceholderData}
        >
          {allMixers &&
            machines.map((machine) => (
              <TrendChart
                key={machine}
                name={machine}
                rows={toRows(series.data.points, (point) => point.machine, sandPerMold)}
                granularity={series.data.granularity}
                color={MACHINE_COLORS[machine] ?? NEUTRAL_COLOR}
                format={(value) => formatNumber(value, 1)}
              />
            ))}
        </Panel>
      )}
    </>
  );
}

export function ConsumptionPage() {
  return (
    <PanelPage title={t('navConsumption')}>
      {(query) => <ConsumptionContent query={query} />}
    </PanelPage>
  );
}
