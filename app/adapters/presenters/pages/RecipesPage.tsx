import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import { formatDay } from '../../../core/domain/models/format.model';
import {
  CHANGE_PARAMETERS,
  groupChangesByDay,
  groupRecipes,
} from '../../../core/domain/models/recipe.model';
import { t } from '../../../infra/tools/i18n.tool';
import { Panel } from '../components/Panel';
import { formatParameter, PARAMETER_LABELS, RecipeCard } from '../components/RecipeCard';
import { StateMessage } from '../components/StateMessage';
import { useRecipes } from '../hooks/usePanelQueries';
import { PanelPage } from '../layout/PanelPage';

function RecipesContent({ query }: { readonly query: PanelQueryDto }) {
  const recipes = useRecipes(query);
  if (recipes.data === undefined) return <StateMessage query={recipes} />;
  const groups = groupRecipes(recipes.data.recipes);
  const days = groupChangesByDay(recipes.data.changes);
  if (groups.length === 0) return <p>{t('noRecipes')}</p>;
  return (
    <>
      {groups.some((group) => group.different.size > 0) && (
        <p className="text-muted-foreground -mb-1 text-sm">{t('differentBetween')}</p>
      )}
      <div className="grid items-start gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {groups.map((group) => (
          <RecipeCard key={group.recipe} group={group} />
        ))}
      </div>
      <Panel title={t('changesTitle')} hint={t('changesHint')} stale={recipes.isPlaceholderData}>
        {days.length === 0 ? (
          <p className="text-sm">{t('noChanges')}</p>
        ) : (
          <ol className="border-brand ml-1.5 border-l-2">
            {days.map(({ day, changes }) => (
              <li key={day} className="relative pb-5 pl-6 last:pb-0">
                <span
                  aria-hidden="true"
                  className="bg-brand ring-card absolute top-1.5 -left-[7px] size-3 rounded-full ring-3"
                />
                <h3 className="font-bold">{formatDay(day)}</h3>
                <ul className="mt-1 flex flex-col">
                  {changes.map((change) => {
                    const key = CHANGE_PARAMETERS[change.parameter];
                    if (key === undefined) return null;
                    return (
                      <li
                        key={`${change.changedAt}-${change.mixer}-${change.recipe}-${change.parameter}`}
                        className="grid gap-x-6 border-t py-2 text-sm sm:grid-cols-[52px_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.4fr)]"
                      >
                        <span className="tabular-nums">{change.changedAt.slice(11, 16)}</span>
                        <span>
                          {change.recipe}, {change.mixer}
                        </span>
                        <span className="font-semibold">{t(PARAMETER_LABELS[key])}</span>
                        <span className="tabular-nums">
                          {t('changedFrom')} {formatParameter(key, change.before)} {t('changedTo')}{' '}
                          <strong className="text-base">
                            {formatParameter(key, change.after)}
                          </strong>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
        )}
      </Panel>
    </>
  );
}

export function RecipesPage() {
  return (
    <PanelPage title={t('navRecipes')} shows={['machine', 'mixer']}>
      {(query) => <RecipesContent query={query} />}
    </PanelPage>
  );
}
