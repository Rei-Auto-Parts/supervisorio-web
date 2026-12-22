import type { SyncStatusDto } from '../../../core/domain/dtos/system-status.dto';
import { formatMoment } from '../../../core/domain/models/format.model';
import { t } from '../../../infra/tools/i18n.tool';
import { Panel } from '../components/Panel';
import { StateMessage } from '../components/StateMessage';
import { useHealth, useSyncStatus } from '../hooks/usePanelQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

/** Mesmo limite da API: tres ciclos do sincronizador. */
const DELAY_MINUTES = 30;

function situation(table: SyncStatusDto['tables'][number]): string {
  if (table.hasError) return t('tableError');
  const minutes = table.minutesSinceSuccess;
  return minutes === null || minutes > DELAY_MINUTES ? t('tableDelayed') : t('tableOk');
}

export function HealthPage() {
  const health = useHealth();
  const sync = useSyncStatus();
  return (
    <main className="flex flex-col gap-5 px-4 py-6 sm:px-8">
      <h1 className="text-[28px] leading-none font-bold tracking-tight">{t('healthTitle')}</h1>
      {health.data === undefined ? (
        <StateMessage query={health} />
      ) : (
        <dl className="grid grid-cols-2 gap-4 sm:max-w-md">
          {(['api', 'database'] as const).map((service) => (
            <div key={service} className="bg-card rounded-xl p-4">
              <dt className="text-muted-foreground text-sm">
                {t(service === 'api' ? 'serviceApi' : 'serviceDatabase')}
              </dt>
              <dd className="text-lg font-bold">
                {t(health.data[service] === 'up' ? 'stateUp' : 'stateDown')}
              </dd>
            </div>
          ))}
        </dl>
      )}
      <Panel title={t('syncTitle')}>
        {sync.data === undefined ? (
          <StateMessage query={sync} />
        ) : sync.data.tables.length === 0 ? (
          <p className="text-muted-foreground text-sm">{t('syncUnknown')}</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('colTable')}</TableHead>
                <TableHead>{t('colLastSuccess')}</TableHead>
                <TableHead>{t('colSituation')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sync.data.tables.map((table) => (
                <TableRow key={table.table}>
                  <TableCell className="font-semibold">{table.table}</TableCell>
                  <TableCell>{formatMoment(table.lastSuccessAt)}</TableCell>
                  <TableCell>{situation(table)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Panel>
    </main>
  );
}
