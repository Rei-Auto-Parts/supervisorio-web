import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetConsumptionSeriesUseCase } from '../../interfaces/core/application/i-get-consumption-series.use-case';
import type { ConsumptionSeriesDto } from '../domain/dtos/consumption.dto';
import type { PanelQueryDto } from '../domain/dtos/panel-query.dto';

export class GetConsumptionSeriesUseCase implements IGetConsumptionSeriesUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(query: PanelQueryDto): Promise<ConsumptionSeriesDto> {
    return this.panelClient.getConsumptionSeries(query);
  }
}
