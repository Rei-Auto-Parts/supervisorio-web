import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import { t } from '../../../infra/tools/i18n.tool';
import { DeviationPanel } from '../components/DeviationPanel';
import { DeviationRuler } from '../components/DeviationRuler';
import { DosingTable } from '../components/DosingTable';
import { Panel } from '../components/Panel';
import { StateMessage } from '../components/StateMessage';
import { useDosingSummary } from '../hooks/usePanelQueries';
import { PanelPage } from '../layout/PanelPage';

const MIXERS = ['MT-1', 'MT-2'] as const;

/** Um misturador por vez, para comparar os dois lado a lado. */
function MixerRuler({ query, mixer }: { readonly query: PanelQueryDto; readonly mixer: string }) {
  const dosing = useDosingSummary({ ...query, mixer });
  return dosing.data === undefined ? (
    <StateMessage query={dosing} />
  ) : (
    <DeviationRuler name={mixer} components={dosing.data.current} />
  );
}

function DosingContent({ query }: { readonly query: PanelQueryDto }) {
  const dosing = useDosingSummary(query);
  const mixers = query.mixer === null ? MIXERS : [query.mixer];
  return (
    <>
      <Panel title={t('rulerTitle')} hint={t('rulerHint')} stale={dosing.isPlaceholderData}>
        <div className={mixers.length > 1 ? 'grid gap-x-12 gap-y-8 lg:grid-cols-2' : undefined}>
          {mixers.map((mixer) => (
            <MixerRuler key={mixer} query={query} mixer={mixer} />
          ))}
        </div>
      </Panel>
      {dosing.data === undefined ? (
        <StateMessage query={dosing} />
      ) : (
        <>
          <DeviationPanel query={query} components={dosing.data.current} />
          <Panel title={t('dosingTitle')} hint={t('dosingHint')} stale={dosing.isPlaceholderData}>
            <DosingTable summary={dosing.data} />
          </Panel>
        </>
      )}
    </>
  );
}

export function DosingPage() {
  return <PanelPage title={t('navDosing')}>{(query) => <DosingContent query={query} />}</PanelPage>;
}
