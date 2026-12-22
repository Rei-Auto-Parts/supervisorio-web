import { GetConsumptionSeriesUseCase } from '../../core/application/get-consumption-series.use-case';
import { GetConsumptionSummaryUseCase } from '../../core/application/get-consumption-summary.use-case';
import { GetDosingSeriesUseCase } from '../../core/application/get-dosing-series.use-case';
import { GetDosingSummaryUseCase } from '../../core/application/get-dosing-summary.use-case';
import { GetHealthUseCase } from '../../core/application/get-health.use-case';
import { GetOptionsUseCase } from '../../core/application/get-options.use-case';
import { GetSyncStatusUseCase } from '../../core/application/get-sync-status.use-case';
import { ListBatchesUseCase } from '../../core/application/list-batches.use-case';
import { GetFlowUseCase } from '../../core/application/get-flow.use-case';
import { GetComponentSeriesUseCase } from '../../core/application/get-component-series.use-case';
import { GetProductionPaceUseCase } from '../../core/application/get-production-pace.use-case';
import { GetRecipesUseCase } from '../../core/application/get-recipes.use-case';
import { GetAlarmsUseCase } from '../../core/application/get-alarms.use-case';
import { GetAlarmSeriesUseCase } from '../../core/application/get-alarm-series.use-case';
import type { AppDependencies } from '../../adapters/presenters/dependencies/AppDependencies';
import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';

export function buildDependencies(panelClient: IPanelClient): AppDependencies {
  return {
    getAlarmSeriesUseCase: new GetAlarmSeriesUseCase(panelClient),
    getAlarmsUseCase: new GetAlarmsUseCase(panelClient),
    getRecipesUseCase: new GetRecipesUseCase(panelClient),
    getProductionPaceUseCase: new GetProductionPaceUseCase(panelClient),
    getComponentSeriesUseCase: new GetComponentSeriesUseCase(panelClient),
    getFlowUseCase: new GetFlowUseCase(panelClient),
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
