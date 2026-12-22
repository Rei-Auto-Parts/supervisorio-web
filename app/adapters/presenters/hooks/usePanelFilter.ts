import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { OptionsDto } from '../../../core/domain/dtos/options.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import { today } from '../../../core/domain/models/calendar.model';
import {
  isFilterValid,
  type PanelFilter,
  readFilter,
  toQuery,
  writeFilter,
} from '../../../core/domain/models/panel-filter.model';

export interface PanelFilterState {
  readonly filter: PanelFilter;
  readonly query: PanelQueryDto;
  readonly valid: boolean;
  readonly now: string;
  readonly change: (values: Partial<PanelFilter>) => void;
}

/** Os filtros moram na URL: F5, voltar e link enviado abrem a mesma tela. */
export function usePanelFilter(options: OptionsDto): PanelFilterState {
  const [params, setParams] = useSearchParams();
  const now = today();
  const filter = useMemo(() => readFilter(params, options, now), [params, options, now]);
  const query = useMemo(() => toQuery(filter, now), [filter, now]);
  const change = useCallback(
    (values: Partial<PanelFilter>) => setParams((current) => writeFilter(current, values)),
    [setParams],
  );
  return { filter, query, valid: isFilterValid(filter), now, change };
}
