import { createContext, type ReactNode, useContext } from 'react';
import type { IGetConsumptionSeriesUseCase } from '../../../interfaces/core/application/i-get-consumption-series.use-case';
import type { IGetConsumptionSummaryUseCase } from '../../../interfaces/core/application/i-get-consumption-summary.use-case';
import type { IGetDosingSeriesUseCase } from '../../../interfaces/core/application/i-get-dosing-series.use-case';
import type { IGetDosingSummaryUseCase } from '../../../interfaces/core/application/i-get-dosing-summary.use-case';
import type { IGetHealthUseCase } from '../../../interfaces/core/application/i-get-health.use-case';
import type { IGetOptionsUseCase } from '../../../interfaces/core/application/i-get-options.use-case';
import type { IGetSyncStatusUseCase } from '../../../interfaces/core/application/i-get-sync-status.use-case';
import type { IListBatchesUseCase } from '../../../interfaces/core/application/i-list-batches.use-case';
import type { IGetFlowUseCase } from '../../../interfaces/core/application/i-get-flow.use-case';
import type { IGetComponentSeriesUseCase } from '../../../interfaces/core/application/i-get-component-series.use-case';
import type { IGetProductionPaceUseCase } from '../../../interfaces/core/application/i-get-production-pace.use-case';
import type { IGetRecipesUseCase } from '../../../interfaces/core/application/i-get-recipes.use-case';
import type { IGetAlarmsUseCase } from '../../../interfaces/core/application/i-get-alarms.use-case';
import type { IGetAlarmSeriesUseCase } from '../../../interfaces/core/application/i-get-alarm-series.use-case';

export interface AppDependencies {
  readonly getAlarmSeriesUseCase: IGetAlarmSeriesUseCase;
  readonly getAlarmsUseCase: IGetAlarmsUseCase;
  readonly getRecipesUseCase: IGetRecipesUseCase;
  readonly getProductionPaceUseCase: IGetProductionPaceUseCase;
  readonly getComponentSeriesUseCase: IGetComponentSeriesUseCase;
  readonly getFlowUseCase: IGetFlowUseCase;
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
