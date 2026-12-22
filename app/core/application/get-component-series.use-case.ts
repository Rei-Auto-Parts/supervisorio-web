import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetComponentSeriesUseCase } from '../../interfaces/core/application/i-get-component-series.use-case';
import type { ComponentSeriesDto } from '../domain/dtos/insights.dto';
import type { PanelQueryDto } from '../domain/dtos/panel-query.dto';

export class GetComponentSeriesUseCase implements IGetComponentSeriesUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(query: PanelQueryDto): Promise<ComponentSeriesDto> {
    return this.panelClient.getComponentSeries(query);
  }
}
