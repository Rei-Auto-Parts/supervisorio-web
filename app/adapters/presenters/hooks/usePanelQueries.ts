import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { REFRESH_INTERVAL_MS } from '../../../core/domain/constants/panel.constants';
import { QUERY_KEYS } from '../../../core/domain/constants/query-keys.constants';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import { useDependencies } from '../dependencies/AppDependencies';

/** Atualiza sozinho e segura o dado anterior na tela enquanto o novo recorte carrega. */
const LIVE = { refetchInterval: REFRESH_INTERVAL_MS, placeholderData: keepPreviousData } as const;

export function useOptions() {
  const { getOptionsUseCase } = useDependencies();
  return useQuery({
    ...LIVE,
    queryKey: [QUERY_KEYS.options],
    queryFn: () => getOptionsUseCase.execute(),
  });
}

export function useSyncStatus() {
  const { getSyncStatusUseCase } = useDependencies();
  return useQuery({
    ...LIVE,
    queryKey: [QUERY_KEYS.sync],
    queryFn: () => getSyncStatusUseCase.execute(),
  });
}

export function useHealth() {
  const { getHealthUseCase } = useDependencies();
  return useQuery({
    ...LIVE,
    queryKey: [QUERY_KEYS.health],
    queryFn: () => getHealthUseCase.execute(),
  });
}

export function useConsumptionSummary(query: PanelQueryDto) {
  const { getConsumptionSummaryUseCase } = useDependencies();
  return useQuery({
    ...LIVE,
    queryKey: [QUERY_KEYS.consumptionSummary, query],
    queryFn: () => getConsumptionSummaryUseCase.execute(query),
  });
}

export function useConsumptionSeries(query: PanelQueryDto) {
  const { getConsumptionSeriesUseCase } = useDependencies();
  return useQuery({
    ...LIVE,
    queryKey: [QUERY_KEYS.consumptionSeries, query],
    queryFn: () => getConsumptionSeriesUseCase.execute(query),
  });
}

export function useDosingSummary(query: PanelQueryDto) {
  const { getDosingSummaryUseCase } = useDependencies();
  return useQuery({
    ...LIVE,
    queryKey: [QUERY_KEYS.dosingSummary, query],
    queryFn: () => getDosingSummaryUseCase.execute(query),
  });
}

export function useDosingSeries(query: PanelQueryDto, component: string) {
  const { getDosingSeriesUseCase } = useDependencies();
  return useQuery({
    ...LIVE,
    queryKey: [QUERY_KEYS.dosingSeries, query, component],
    queryFn: () => getDosingSeriesUseCase.execute(query, component),
  });
}

export function useBatches(query: PanelQueryDto, page: number) {
  const { listBatchesUseCase } = useDependencies();
  return useQuery({
    ...LIVE,
    queryKey: [QUERY_KEYS.batches, query, page],
    queryFn: () => listBatchesUseCase.execute(query, page),
  });
}
