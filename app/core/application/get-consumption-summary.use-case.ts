import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetConsumptionSummaryUseCase } from '../../interfaces/core/application/i-get-consumption-summary.use-case';
import type { ConsumptionSummaryDto } from '../domain/dtos/consumption.dto';
import type { PanelQueryDto } from '../domain/dtos/panel-query.dto';

export class GetConsumptionSummaryUseCase implements IGetConsumptionSummaryUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(query: PanelQueryDto): Promise<ConsumptionSummaryDto> {
    return this.panelClient.getConsumptionSummary(query);
  }
}
