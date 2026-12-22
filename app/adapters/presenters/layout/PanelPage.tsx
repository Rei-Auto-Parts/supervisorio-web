import type { ReactNode } from 'react';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import type { OptionsDto } from '../../../core/domain/dtos/options.dto';
import { FilterBar } from '../components/FilterBar';
import { StateMessage } from '../components/StateMessage';
import { usePanelFilter } from '../hooks/usePanelFilter';
import { useOptions } from '../hooks/usePanelQueries';

interface PanelPageProps {
  readonly title: string;
  readonly showGranularity?: boolean;
  readonly children: (query: PanelQueryDto) => ReactNode;
}

const MAIN = 'mx-auto flex max-w-[1500px] flex-col gap-4 px-4 py-4 sm:px-8 sm:py-6';

function Filtered({
  title,
  showGranularity,
  children,
  options,
}: PanelPageProps & {
  readonly options: OptionsDto;
}) {
  const state = usePanelFilter(options);
  return (
    <>
      <FilterBar title={title} options={options} state={state} showGranularity={showGranularity} />
      <main className={MAIN}>{state.valid && children(state.query)}</main>
    </>
  );
}

/** Tela com a barra de filtros. As opcoes vem dos dados, entao ela espera por elas. */
export function PanelPage(props: PanelPageProps) {
  const options = useOptions();
  if (options.data === undefined) {
    return (
      <main className={MAIN}>
        <StateMessage query={options} />
      </main>
    );
  }
  return <Filtered {...props} options={options.data} />;
}
