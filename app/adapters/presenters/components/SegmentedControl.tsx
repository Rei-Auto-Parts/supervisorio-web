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
      <div className="flex overflow-hidden rounded-md bg-white">
        {options.map((option) => (
          <button
            key={option.value ?? ''}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={cn(
              'h-10 cursor-pointer px-3 text-sm font-semibold whitespace-nowrap text-[#242424]',
              'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#002c83]',
              option.value === value ? 'bg-brand-light text-[#002c83]' : 'hover:bg-[#e4eefa]',
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
