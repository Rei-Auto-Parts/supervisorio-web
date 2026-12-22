import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useId } from 'react';
import type { OptionsDto } from '../../../core/domain/dtos/options.dto';
import { addDays, addMonths, isDay, listYears } from '../../../core/domain/models/calendar.model';
import { MONTH_NAMES } from '../../../core/domain/models/format.model';
import type { PanelFilter } from '../../../core/domain/models/panel-filter.model';
import { t, type TextKey } from '../../../infra/tools/i18n.tool';
import { SelectField } from './SelectField';

interface PeriodPickerProps {
  readonly filter: PanelFilter;
  readonly options: OptionsDto;
  readonly now: string;
  readonly valid: boolean;
  readonly onChange: (values: Partial<PanelFilter>) => void;
}

const BUTTON =
  'h-10 cursor-pointer rounded-md bg-secondary px-2 text-sm font-semibold text-foreground hover:bg-border disabled:cursor-default disabled:opacity-50';
const MONTHS = MONTH_NAMES.map((label, index) => ({
  value: String(index + 1).padStart(2, '0'),
  label,
}));

/** Setas para andar um mes ou um ano sem abrir a lista. */
function Stepper({
  onStep,
  canGoBack,
  canGoOn,
  children,
}: {
  readonly onStep: (amount: number) => void;
  readonly canGoBack: boolean;
  readonly canGoOn: boolean;
  readonly children: React.ReactNode;
}) {
  return (
    <div className="flex items-end gap-1">
      <button
        type="button"
        className={BUTTON}
        disabled={!canGoBack}
        aria-label={t('previousPeriodButton')}
        onClick={() => onStep(-1)}
      >
        <ChevronLeft className="size-4" />
      </button>
      {children}
      <button
        type="button"
        className={BUTTON}
        disabled={!canGoOn}
        aria-label={t('nextPeriodButton')}
        onClick={() => onStep(1)}
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}

function DateField({
  labelKey,
  value,
  onChange,
}: {
  readonly labelKey: TextKey;
  readonly value: string;
  readonly onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold">
        {t(labelKey)}
      </label>
      <input
        id={id}
        type="date"
        value={value}
        onChange={(event) => isDay(event.target.value) && onChange(event.target.value)}
        className="h-10 rounded-md bg-secondary px-2 text-sm font-semibold text-foreground"
      />
    </div>
  );
}

export function PeriodPicker({ filter, options, now, valid, onChange }: PeriodPickerProps) {
  const years = listYears(options.firstDate, options.lastDate, now);
  const newest = years[0] ?? now.slice(0, 4);
  const oldest = years[years.length - 1] ?? newest;
  const withCurrent = (year: string): string[] => (years.includes(year) ? years : [year, ...years]);
  const yearOptions = (year: string) => withCurrent(year).map((value) => ({ value, label: value }));

  if (filter.mode === 'mes') {
    const [year = newest, month = '01'] = filter.month.split('-');
    return (
      <Stepper
        onStep={(amount) => onChange({ month: addMonths(filter.month, amount) })}
        canGoBack={filter.month > (options.firstDate ?? now).slice(0, 7)}
        canGoOn={filter.month < now.slice(0, 7)}
      >
        <SelectField
          label={t('monthLabel')}
          value={month}
          options={MONTHS}
          onChange={(value) => onChange({ month: `${year}-${value}` })}
        />
        <SelectField
          label={t('yearLabel')}
          value={year}
          options={yearOptions(year)}
          onChange={(value) => onChange({ month: `${value}-${month}` })}
        />
      </Stepper>
    );
  }
  if (filter.mode === 'ano') {
    return (
      <Stepper
        onStep={(amount) => onChange({ year: String(Number(filter.year) + amount) })}
        canGoBack={filter.year > oldest}
        canGoOn={filter.year < newest}
      >
        <SelectField
          label={t('yearLabel')}
          value={filter.year}
          options={yearOptions(filter.year)}
          onChange={(year) => onChange({ year })}
        />
      </Stepper>
    );
  }
  const end = options.lastDate ?? now;
  const shortcuts: ReadonlyArray<{ readonly key: TextKey; readonly start: string }> = [
    { key: 'last7', start: addDays(end, -6) },
    { key: 'last30', start: addDays(end, -29) },
    { key: 'last12Months', start: `${addMonths(end.slice(0, 7), -11)}-01` },
  ];
  return (
    <div className="flex flex-wrap items-end gap-2">
      <DateField
        labelKey="startLabel"
        value={filter.start}
        onChange={(start) => onChange({ start, end: filter.end })}
      />
      <DateField
        labelKey="endLabel"
        value={filter.end}
        onChange={(value) => onChange({ start: filter.start, end: value })}
      />
      <div role="group" aria-label={t('shortcutsLabel')} className="flex items-center gap-1">
        <span className="text-sm font-semibold">{t('shortcutsLabel')}</span>
        {shortcuts.map(({ key, start }) => (
          <button
            key={key}
            type="button"
            className={BUTTON}
            onClick={() => onChange({ start, end })}
          >
            {t(key)}
          </button>
        ))}
      </div>
      {!valid && (
        <p role="alert" className="w-full text-sm font-semibold">
          {t('periodInvalid')}
        </p>
      )}
    </div>
  );
}
