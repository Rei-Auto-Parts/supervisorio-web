import { useSearchParams } from 'react-router-dom';
import { FILTER_PARAMS } from '../../../core/domain/constants/filters.constants';
import { DEFAULT_COMPONENT, NEUTRAL_COLOR } from '../../../core/domain/constants/panel.constants';
import type { ComponentDosingDto } from '../../../core/domain/dtos/dosing.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import { toRows } from '../../../core/domain/models/consumption.model';
import { formatSigned } from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';
import { useDosingSeries } from '../hooks/usePanelQueries';
import { Panel } from './Panel';
import { SelectField } from './SelectField';
import { StateMessage } from './StateMessage';
import { TrendChart } from './TrendChart';

interface DeviationPanelProps {
  readonly query: PanelQueryDto;
  readonly components: readonly ComponentDosingDto[];
}

export function DeviationPanel({ query, components }: DeviationPanelProps) {
  const [params, setParams] = useSearchParams();
  const asked = params.get(FILTER_PARAMS.component);
  const component =
    components.find((item) => item.component === asked)?.component ?? DEFAULT_COMPONENT;
  const series = useDosingSeries(query, component);
  const choose = (value: string): void =>
    setParams((current) => {
      const next = new URLSearchParams(current);
      next.set(FILTER_PARAMS.component, value);
      return next;
    });
  const points = series.data?.points ?? [];
  const mixers = [...new Set(points.map((point) => point.mixer))];
  return (
    <Panel
      title={t('deviationChart')}
      stale={series.isPlaceholderData}
      aside={
        <SelectField
          label={t('componentLabel')}
          value={component}
          options={components.map((item) => ({ value: item.component, label: item.name }))}
          onChange={choose}
          className="border"
        />
      }
    >
      {series.data === undefined ? (
        <StateMessage query={series} />
      ) : mixers.length === 0 ? (
        <p className="text-muted-foreground text-sm">{t('emptyPeriod')}</p>
      ) : (
        mixers.map((mixer) => (
          <TrendChart
            key={mixer}
            name={mixer}
            rows={toRows(
              points,
              (point) => point.mixer,
              (point) => point.deviationPct,
            )}
            granularity={series.data.granularity}
            color={NEUTRAL_COLOR}
            format={(value) => formatSigned(value)}
            showZero
          />
        ))
      )}
    </Panel>
  );
}
