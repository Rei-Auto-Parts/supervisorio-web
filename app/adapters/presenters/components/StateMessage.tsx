import { t } from '../../../infra/tools/i18n.tool';
import { Alert } from '../ui/alert';
import { Button } from '../ui/button';

interface QueryState {
  readonly isPending: boolean;
  readonly refetch: () => unknown;
}

/** O que mostrar quando ainda nao ha dado: carregando ou indisponivel. */
export function StateMessage({ query }: { readonly query: QueryState }) {
  if (query.isPending) {
    return (
      <p role="status" className="text-muted-foreground text-sm">
        {t('loading')}
      </p>
    );
  }
  return (
    <Alert>
      <p>{t('unavailable')}</p>
      <Button variant="outline" onClick={() => void query.refetch()}>
        {t('retry')}
      </Button>
    </Alert>
  );
}
