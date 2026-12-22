import type { RecipeChangeDto, RecipeDto } from '../dtos/insights.dto';

export type RecipeParameter = Exclude<
  keyof RecipeDto,
  'recipe' | 'mixer' | 'batches' | 'lastUsedAt' | 'typicalCycleS'
>;

export const RECIPE_PARAMETERS: readonly RecipeParameter[] = [
  'sand',
  'bentonite',
  'importedBentonite',
  'coal',
  'dextrin',
  'water',
  'dryMixS',
  'wetMixS',
  'dischargeS',
];

/** Nome do parametro como a API manda nas mudancas. */
export const CHANGE_PARAMETERS: Readonly<Record<string, RecipeParameter>> = {
  sand: 'sand',
  bentonite: 'bentonite',
  imported_bentonite: 'importedBentonite',
  coal: 'coal',
  dextrin: 'dextrin',
  water: 'water',
  dry_mix: 'dryMixS',
  wet_mix: 'wetMixS',
  discharge: 'dischargeS',
};

export interface RecipeGroup {
  readonly recipe: string;
  readonly batches: number;
  /** Parte das bateladas do periodo, em %. */
  readonly share: number;
  readonly lastUsedAt: string;
  readonly mixers: readonly RecipeDto[];
  readonly different: ReadonlySet<RecipeParameter>;
}

export function groupRecipes(recipes: readonly RecipeDto[]): RecipeGroup[] {
  const total = recipes.reduce((sum, item) => sum + item.batches, 0);
  const names = [...new Set(recipes.map((item) => item.recipe))];
  return names.map((recipe) => {
    const mixers = recipes.filter((item) => item.recipe === recipe);
    const batches = mixers.reduce((sum, item) => sum + item.batches, 0);
    return {
      recipe,
      batches,
      share: (batches / total) * 100,
      lastUsedAt:
        mixers
          .map((item) => item.lastUsedAt)
          .sort()
          .at(-1) ?? '',
      mixers,
      different: new Set(
        RECIPE_PARAMETERS.filter((key) => new Set(mixers.map((item) => item[key])).size > 1),
      ),
    };
  });
}

export interface ChangeDay {
  readonly day: string;
  readonly changes: readonly RecipeChangeDto[];
}

export function groupChangesByDay(changes: readonly RecipeChangeDto[]): ChangeDay[] {
  const days = [...new Set(changes.map((change) => change.changedAt.slice(0, 10)))];
  return days.map((day) => ({
    day,
    changes: changes.filter((change) => change.changedAt.startsWith(day)),
  }));
}
