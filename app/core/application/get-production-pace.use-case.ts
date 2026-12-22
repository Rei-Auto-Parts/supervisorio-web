import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetProductionPaceUseCase } from '../../interfaces/core/application/i-get-production-pace.use-case';
import type { ProductionPaceDto } from '../domain/dtos/insights.dto';
import type { PanelQueryDto } from '../domain/dtos/panel-query.dto';

export class GetProductionPaceUseCase implements IGetProductionPaceUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(query: PanelQueryDto): Promise<ProductionPaceDto> {
    return this.panelClient.getProductionPace(query);
  }
}
