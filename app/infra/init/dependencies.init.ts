import { GetConsumptionSeriesUseCase } from '../../core/application/get-consumption-series.use-case';
import { GetConsumptionSummaryUseCase } from '../../core/application/get-consumption-summary.use-case';
import { GetDosingSeriesUseCase } from '../../core/application/get-dosing-series.use-case';
import { GetDosingSummaryUseCase } from '../../core/application/get-dosing-summary.use-case';
import { GetHealthUseCase } from '../../core/application/get-health.use-case';
import { GetOptionsUseCase } from '../../core/application/get-options.use-case';
import { GetSyncStatusUseCase } from '../../core/application/get-sync-status.use-case';
import { ListBatchesUseCase } from '../../core/application/list-batches.use-case';
import type { AppDependencies } from '../../adapters/presenters/dependencies/AppDependencies';
import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';

export function buildDependencies(panelClient: IPanelClient): AppDependencies {
  return {
    getHealthUseCase: new GetHealthUseCase(panelClient),
    getSyncStatusUseCase: new GetSyncStatusUseCase(panelClient),
    getOptionsUseCase: new GetOptionsUseCase(panelClient),
    getConsumptionSummaryUseCase: new GetConsumptionSummaryUseCase(panelClient),
    getConsumptionSeriesUseCase: new GetConsumptionSeriesUseCase(panelClient),
    getDosingSummaryUseCase: new GetDosingSummaryUseCase(panelClient),
    getDosingSeriesUseCase: new GetDosingSeriesUseCase(panelClient),
    listBatchesUseCase: new ListBatchesUseCase(panelClient),
  };
}
