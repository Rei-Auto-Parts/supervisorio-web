import type { ReactNode } from 'react';
import { cn } from '../../../infra/tools/cn';

interface PanelProps {
  readonly title: string;
  readonly hint?: string;
  readonly aside?: ReactNode;
  readonly stale?: boolean;
  readonly children: ReactNode;
}

/** Cartao com titulo. `stale` esmaece o dado antigo enquanto o novo recorte carrega. */
export function Panel({ title, hint, aside, stale = false, children }: PanelProps) {
  return (
    <section
      aria-label={title}
      aria-busy={stale}
      className={cn(
        'bg-card flex min-w-0 flex-col gap-3 rounded-xl p-4 transition-opacity sm:p-5',
        stale && 'opacity-60',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold tracking-tight">{title}</h2>
        {aside}
      </div>
      {hint !== undefined && <p className="text-muted-foreground text-sm">{hint}</p>}
      {children}
    </section>
  );
}
