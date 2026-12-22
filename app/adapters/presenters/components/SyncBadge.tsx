import { formatDay, formatMoment } from '../../../core/domain/models/format.model';
import type { SyncStatusDto } from '../../../core/domain/dtos/system-status.dto';
import { t } from '../../../infra/tools/i18n.tool';
import { useOptions, useSyncStatus } from '../hooks/usePanelQueries';

function describe(sync: SyncStatusDto): string {
  if (sync.state === 'unknown') return t('syncUnknown');
  if (sync.lastSuccessAt === null) return t('syncNever');
  const label = sync.state === 'ok' ? t('syncOk') : t('syncDelayed');
  return `${label} ${formatMoment(sync.lastSuccessAt)}`;
}

/** Separa "a fabrica parou" (dados ate uma data) de "os dados nao chegam" (sincronizacao). */
export function SyncBadge() {
  const options = useOptions();
  const sync = useSyncStatus();
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted-foreground lg:flex-col">
      {options.data?.lastDate != null && (
        <span>
          {t('dataUntil')} {formatDay(options.data.lastDate)}
        </span>
      )}
      {sync.data !== undefined && (
        <span className={sync.data.state === 'delayed' ? 'text-destructive font-bold' : undefined}>
          {describe(sync.data)}
        </span>
      )}
    </div>
  );
}
