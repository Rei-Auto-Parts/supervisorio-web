import { useSearchParams } from 'react-router-dom';
import { FILTER_PARAMS } from '../../../core/domain/constants/filters.constants';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import { formatNumber } from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';
import { BatchesTable } from '../components/BatchesTable';
import { Panel } from '../components/Panel';
import { StateMessage } from '../components/StateMessage';
import { useBatches } from '../hooks/usePanelQueries';
import { PanelPage } from '../layout/PanelPage';
import { Button } from '../ui/button';

function BatchesContent({ query }: { readonly query: PanelQueryDto }) {
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Math.floor(Number(params.get(FILTER_PARAMS.page))) || 1);
  const batches = useBatches(query, page);
  if (batches.data === undefined) return <StateMessage query={batches} />;
  const { items, total, pageSize } = batches.data;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const go = (next: number): void =>
    setParams((current) => {
      const target = new URLSearchParams(current);
      target.set(FILTER_PARAMS.page, String(next));
      return target;
    });
  return (
    <Panel
      title={`${formatNumber(total)} ${t('batchesFound')}`}
      hint={t('actualTarget')}
      stale={batches.isPlaceholderData}
    >
      {total === 0 ? (
        <p className="text-muted-foreground text-sm">{t('emptyPeriod')}</p>
      ) : (
        <BatchesTable items={items} />
      )}
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <Button
          variant="outline"
          disabled={page <= 1}
          onClick={() => go(Math.min(page, pages + 1) - 1)}
        >
          {t('previousPage')}
        </Button>
        <span>
          {t('pageLabel')} {formatNumber(page)} {t('pageOf')} {formatNumber(pages)}
        </span>
        <Button variant="outline" disabled={page >= pages} onClick={() => go(page + 1)}>
          {t('nextPage')}
        </Button>
      </div>
    </Panel>
  );
}

export function BatchesPage() {
  return (
    <PanelPage title={t('batchesTitle')} shows={['machine', 'mixer']}>
      {(query) => <BatchesContent query={query} />}
    </PanelPage>
  );
}
