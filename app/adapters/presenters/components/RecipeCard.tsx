import type { RecipeDto } from '../../../core/domain/dtos/insights.dto';
import { formatMoment, formatNumber } from '../../../core/domain/models/format.model';
import {
  RECIPE_PARAMETERS,
  type RecipeGroup,
  type RecipeParameter,
} from '../../../core/domain/models/recipe.model';
import { cn } from '../../../infra/tools/cn';
import { t, type TextKey } from '../../../infra/tools/i18n.tool';

export const PARAMETER_LABELS: Readonly<Record<RecipeParameter, TextKey>> = {
  sand: 'paramSand',
  bentonite: 'paramBentonite',
  importedBentonite: 'paramImported',
  coal: 'paramCoal',
  dextrin: 'paramDextrin',
  water: 'paramWater',
  dryMixS: 'paramDryMix',
  wetMixS: 'paramWetMix',
  dischargeS: 'paramDischarge',
};

/** Tempo em segundos, agua sem unidade (a origem nao diz qual e), o resto em kg. */
export function formatParameter(key: RecipeParameter, value: number | null): string {
  const text = formatNumber(value, key === 'sand' || key.endsWith('S') ? 0 : 1);
  if (value === null || key === 'water') return text;
  return `${text} ${t(key.endsWith('S') ? 'unitSecond' : 'unitKg')}`;
}

export function RecipeCard({ group }: { readonly group: RecipeGroup }) {
  const cycle = (item: RecipeDto): string =>
    item.typicalCycleS === null
      ? formatNumber(null)
      : `${formatNumber(item.typicalCycleS)} ${t('unitSecond')}`;
  return (
    <article aria-label={group.recipe} className="bg-card flex flex-col rounded-xl">
      <div className="border-brand border-b-4 px-5 pt-5 pb-4">
        <h2 className="text-lg font-bold">{group.recipe}</h2>
        <p className="mt-1 flex items-baseline gap-2">
          <strong className="text-4xl font-bold tracking-tight">
            {formatNumber(group.share)}%
          </strong>
          <span className="text-sm">
            {t('recipeShare')} ({formatNumber(group.batches)})
          </span>
        </p>
        <p className="text-muted-foreground mt-1 text-[13px]">
          {t('lastUsed')}: {formatMoment(group.lastUsedAt)}
        </p>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-muted-foreground">
            <th className="px-5 py-2 text-left font-medium" />
            {group.mixers.map((item) => (
              <th key={item.mixer} scope="col" className="px-5 py-2 text-right font-semibold">
                {item.mixer}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {RECIPE_PARAMETERS.map((key) => (
            <tr key={key} className="border-t">
              <th scope="row" className="px-5 py-2 text-left font-medium">
                {t(PARAMETER_LABELS[key])}
              </th>
              {group.mixers.map((item) => (
                <td key={item.mixer} className="px-5 py-2 text-right font-semibold tabular-nums">
                  <span
                    className={cn(
                      group.different.has(key) &&
                        'bg-brand-light rounded-sm px-1.5 py-0.5 text-[#002c83]',
                    )}
                  >
                    {formatParameter(key, item[key])}
                  </span>
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t">
            <th scope="row" className="px-5 py-2 text-left font-medium">
              {t('cycle')}
            </th>
            {group.mixers.map((item) => (
              <td key={item.mixer} className="px-5 py-2 text-right font-semibold tabular-nums">
                {cycle(item)}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </article>
  );
}
