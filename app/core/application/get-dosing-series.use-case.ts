import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetDosingSeriesUseCase } from '../../interfaces/core/application/i-get-dosing-series.use-case';
import type { DosingSeriesDto } from '../domain/dtos/dosing.dto';
import type { PanelQueryDto } from '../domain/dtos/panel-query.dto';

export class GetDosingSeriesUseCase implements IGetDosingSeriesUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(query: PanelQueryDto, component: string): Promise<DosingSeriesDto> {
    return this.panelClient.getDosingSeries(query, component);
  }
}
