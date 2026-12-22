import {
  GRANULARITIES,
  type Granularity,
  type PeriodMode,
} from '../../../core/domain/constants/filters.constants';
import type { OptionsDto } from '../../../core/domain/dtos/options.dto';
import { t, type TextKey } from '../../../infra/tools/i18n.tool';
import type { PanelFilterState } from '../hooks/usePanelFilter';
import { PeriodPicker } from './PeriodPicker';
import { SegmentedControl, type SegmentOption } from './SegmentedControl';
import { SelectField } from './SelectField';

const MODES: ReadonlyArray<SegmentOption<PeriodMode>> = [
  { value: 'mes', label: t('modeMonth') },
  { value: 'ano', label: t('modeYear') },
  { value: 'periodo', label: t('modeRange') },
];
const GRANULARITY_LABELS: Readonly<Record<Granularity, TextKey>> = {
  day: 'granularityDay',
  week: 'granularityWeek',
  month: 'granularityMonth',
  year: 'granularityYear',
};

export type PanelFilterName = 'machine' | 'mixer' | 'granularity';

interface FilterBarProps {
  readonly title: string;
  readonly options: OptionsDto;
  readonly state: PanelFilterState;
  /** Filtros que fazem sentido na tela; periodo aparece sempre. */
  readonly shows: readonly PanelFilterName[];
}

export function FilterBar({ title, options, state, shows }: FilterBarProps) {
  const { filter, change } = state;
  const machines = options.machines.filter(
    (machine) => machine.active || machine.name === filter.machine,
  );
  return (
    <section aria-label={t('filtersLabel')} className="bg-card border-b">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-8 sm:py-5">
        <h1 className="text-[28px] leading-none font-bold tracking-tight">{title}</h1>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <SegmentedControl
            label={t('periodLabel')}
            options={MODES}
            value={filter.mode}
            onChange={(mode) => change({ mode })}
          />
          <PeriodPicker
            filter={filter}
            options={options}
            now={state.now}
            valid={state.valid}
            onChange={change}
          />
          {shows.includes('machine') && (
            <SegmentedControl<string | null>
              label={t('machineLabel')}
              options={[
                { value: null, label: t('all') },
                ...machines.map(({ name }) => ({ value: name, label: name })),
              ]}
              value={filter.machine}
              onChange={(machine) => change({ machine })}
            />
          )}
          {shows.includes('mixer') && (
            <SegmentedControl<string | null>
              label={t('mixerLabel')}
              options={[
                { value: null, label: t('both') },
                ...options.mixers.map((name) => ({ value: name, label: name })),
              ]}
              value={filter.mixer}
              onChange={(mixer) => change({ mixer })}
            />
          )}
          {shows.includes('granularity') && (
            <SelectField
              label={t('granularityLabel')}
              value={filter.granularity ?? ''}
              options={[
                { value: '', label: t('granularityAuto') },
                ...GRANULARITIES.map((value) => ({ value, label: t(GRANULARITY_LABELS[value]) })),
              ]}
              onChange={(value) =>
                change({ granularity: value === '' ? null : (value as Granularity) })
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}
