import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import { formatPeriod } from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';
import { ConsumptionPanels } from '../components/ConsumptionPanels';
import { DeviationPanel } from '../components/DeviationPanel';
import { DosingTable } from '../components/DosingTable';
import { KpiCards } from '../components/KpiCards';
import { Panel } from '../components/Panel';
import { StateMessage } from '../components/StateMessage';
import {
  useConsumptionSeries,
  useConsumptionSummary,
  useDosingSummary,
} from '../hooks/usePanelQueries';
import { PanelPage } from '../layout/PanelPage';

function DosingContent({ query }: { readonly query: PanelQueryDto }) {
  const summary = useConsumptionSummary(query);
  const series = useConsumptionSeries(query);
  const dosing = useDosingSummary(query);
  const allMixers = query.mixer === null;
  return (
    <>
      {summary.data === undefined ? (
        <StateMessage query={summary} />
      ) : (
        <>
          <p className="text-muted-foreground text-sm">
            {formatPeriod(summary.data.current.period)}. {t('comparedWith')}{' '}
            {formatPeriod(summary.data.previous.period)}.
          </p>
          <KpiCards summary={summary.data} dosing={dosing.data} allMixers={allMixers} />
        </>
      )}
      {series.data === undefined ? (
        <StateMessage query={series} />
      ) : (
        <ConsumptionPanels
          series={series.data}
          allMixers={allMixers}
          stale={series.isPlaceholderData}
        />
      )}
      <Panel title={t('dosingTitle')} hint={t('dosingHint')} stale={dosing.isPlaceholderData}>
        {dosing.data === undefined ? (
          <StateMessage query={dosing} />
        ) : (
          <DosingTable summary={dosing.data} />
        )}
      </Panel>
      {dosing.data !== undefined && (
        <DeviationPanel query={query} components={dosing.data.current} />
      )}
    </>
  );
}

export function DosingPage() {
  return <PanelPage title={t('navDosing')}>{(query) => <DosingContent query={query} />}</PanelPage>;
}
