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

interface FilterBarProps {
  readonly title: string;
  readonly options: OptionsDto;
  readonly state: PanelFilterState;
  readonly showGranularity?: boolean;
}

export function FilterBar({ title, options, state, showGranularity = true }: FilterBarProps) {
  const { filter, change } = state;
  const machines = options.machines.filter(
    (machine) => machine.active || machine.name === filter.machine,
  );
  return (
    <section
      aria-label={t('filtersLabel')}
      className="bg-gradient-to-b from-[#0c6f9d] to-[#0a6590] text-white"
    >
      <div className="mx-auto flex max-w-[1500px] flex-col gap-3 px-4 py-4 sm:px-8">
        <h1 className="text-2xl font-bold">{title}</h1>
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
          <SegmentedControl<string | null>
            label={t('machineLabel')}
            options={[
              { value: null, label: t('all') },
              ...machines.map(({ name }) => ({ value: name, label: name })),
            ]}
            value={filter.machine}
            onChange={(machine) => change({ machine })}
          />
          <SegmentedControl<string | null>
            label={t('mixerLabel')}
            options={[
              { value: null, label: t('both') },
              ...options.mixers.map((name) => ({ value: name, label: name })),
            ]}
            value={filter.mixer}
            onChange={(mixer) => change({ mixer })}
          />
          {showGranularity && (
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
