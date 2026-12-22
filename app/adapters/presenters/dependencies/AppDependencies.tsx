import { createContext, type ReactNode, useContext } from 'react';
import type { IGetConsumptionSeriesUseCase } from '../../../interfaces/core/application/i-get-consumption-series.use-case';
import type { IGetConsumptionSummaryUseCase } from '../../../interfaces/core/application/i-get-consumption-summary.use-case';
import type { IGetDosingSeriesUseCase } from '../../../interfaces/core/application/i-get-dosing-series.use-case';
import type { IGetDosingSummaryUseCase } from '../../../interfaces/core/application/i-get-dosing-summary.use-case';
import type { IGetHealthUseCase } from '../../../interfaces/core/application/i-get-health.use-case';
import type { IGetOptionsUseCase } from '../../../interfaces/core/application/i-get-options.use-case';
import type { IGetSyncStatusUseCase } from '../../../interfaces/core/application/i-get-sync-status.use-case';
import type { IListBatchesUseCase } from '../../../interfaces/core/application/i-list-batches.use-case';

export interface AppDependencies {
  readonly getHealthUseCase: IGetHealthUseCase;
  readonly getSyncStatusUseCase: IGetSyncStatusUseCase;
  readonly getOptionsUseCase: IGetOptionsUseCase;
  readonly getConsumptionSummaryUseCase: IGetConsumptionSummaryUseCase;
  readonly getConsumptionSeriesUseCase: IGetConsumptionSeriesUseCase;
  readonly getDosingSummaryUseCase: IGetDosingSummaryUseCase;
  readonly getDosingSeriesUseCase: IGetDosingSeriesUseCase;
  readonly listBatchesUseCase: IListBatchesUseCase;
}

const AppDependenciesContext = createContext<AppDependencies | null>(null);

interface AppDependenciesProviderProps {
  readonly dependencies: AppDependencies;
  readonly children: ReactNode;
}

export function AppDependenciesProvider({ dependencies, children }: AppDependenciesProviderProps) {
  return (
    <AppDependenciesContext.Provider value={dependencies}>
      {children}
    </AppDependenciesContext.Provider>
  );
}

export function useDependencies(): AppDependencies {
  const dependencies = useContext(AppDependenciesContext);
  if (dependencies === null) {
    throw new Error('useDependencies fora do AppDependenciesProvider');
  }
  return dependencies;
}
