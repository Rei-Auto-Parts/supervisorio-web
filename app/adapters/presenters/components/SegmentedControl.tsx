import { cn } from '../../../infra/tools/cn';

export interface SegmentOption<V extends string | null> {
  readonly value: V;
  readonly label: string;
}

interface SegmentedControlProps<V extends string | null> {
  readonly label: string;
  readonly options: ReadonlyArray<SegmentOption<V>>;
  readonly value: V;
  readonly onChange: (value: V) => void;
}

export function SegmentedControl<V extends string | null>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<V>) {
  return (
    <fieldset>
      <legend className="pb-1 text-sm font-semibold">{label}</legend>
      <div className="flex overflow-hidden rounded-md bg-secondary">
        {options.map((option) => (
          <button
            key={option.value ?? ''}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={cn(
              'h-10 cursor-pointer px-3 text-sm font-semibold whitespace-nowrap text-foreground',
              'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
              option.value === value ? 'bg-primary text-primary-foreground' : 'hover:bg-border',
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
