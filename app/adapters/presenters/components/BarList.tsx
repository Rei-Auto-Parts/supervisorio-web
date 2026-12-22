import { cn } from '../../../infra/tools/cn';

export interface BarItem {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly text: string;
  readonly note?: string;
  readonly color?: string;
}

interface BarListProps {
  readonly items: readonly BarItem[];
  /** Com ela, cada linha vira um botao que liga e desliga o filtro. */
  readonly onSelect?: (id: string) => void;
  readonly selected?: string | null;
}

function Row({ item, top }: { readonly item: BarItem; readonly top: number }) {
  return (
    <>
      <span className="flex items-baseline justify-between gap-4">
        <span className="text-sm leading-snug font-semibold">{item.label}</span>
        <span className="text-base font-bold whitespace-nowrap tabular-nums">{item.text}</span>
      </span>
      <span aria-hidden="true" className="bg-muted mt-1.5 block h-2.5 w-full rounded-sm">
        <span
          className="block h-full rounded-sm"
          style={{
            width: `${item.value === 0 ? 0 : Math.max((item.value / top) * 100, 0.5)}%`,
            background: item.color ?? 'var(--brand)',
          }}
        />
      </span>
      {item.note !== undefined && (
        <span className="text-muted-foreground mt-1 block text-[13px]">{item.note}</span>
      )}
    </>
  );
}

export function BarList({ items, onSelect, selected = null }: BarListProps) {
  const top = Math.max(...items.map((item) => item.value), 0);
  return (
    <ul className="flex flex-col gap-1">
      {items.map((item) => (
        <li key={item.id}>
          {onSelect === undefined ? (
            <div className="py-2">
              <Row item={item} top={top} />
            </div>
          ) : (
            <button
              type="button"
              aria-pressed={item.id === selected}
              onClick={() => onSelect(item.id)}
              className={cn(
                'hover:bg-muted -mx-2 block w-[calc(100%+1rem)] cursor-pointer rounded-md px-2 py-2 text-left',
                item.id === selected && 'bg-secondary hover:bg-secondary',
              )}
            >
              <Row item={item} top={top} />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
