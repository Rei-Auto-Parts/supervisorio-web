import type { ReactNode } from 'react';
import type { OptionsDto } from '../../../core/domain/dtos/options.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import { FilterBar, type PanelFilterName } from '../components/FilterBar';
import { StateMessage } from '../components/StateMessage';
import { usePanelFilter } from '../hooks/usePanelFilter';
import { useOptions } from '../hooks/usePanelQueries';

interface PanelPageProps {
  readonly title: string;
  readonly shows?: readonly PanelFilterName[];
  readonly children: (query: PanelQueryDto) => ReactNode;
}

const ALL: readonly PanelFilterName[] = ['machine', 'mixer', 'granularity'];
const MAIN = 'flex flex-col gap-5 px-4 py-5 sm:px-8 sm:py-6';

function Filtered({
  title,
  shows = ALL,
  children,
  options,
}: PanelPageProps & {
  readonly options: OptionsDto;
}) {
  const state = usePanelFilter(options);
  // Filtro que a tela nao mostra tambem nao pode recortar os numeros dela as escondidas.
  const query: PanelQueryDto = {
    period: state.query.period,
    machine: shows.includes('machine') ? state.query.machine : null,
    mixer: shows.includes('mixer') ? state.query.mixer : null,
    granularity: shows.includes('granularity') ? state.query.granularity : null,
  };
  return (
    <>
      <FilterBar title={title} options={options} state={state} shows={shows} />
      <main className={MAIN}>{state.valid && children(query)}</main>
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
