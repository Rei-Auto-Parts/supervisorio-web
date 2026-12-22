import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetFlowUseCase } from '../../interfaces/core/application/i-get-flow.use-case';
import type { FlowLinkDto } from '../domain/dtos/insights.dto';
import type { PanelQueryDto } from '../domain/dtos/panel-query.dto';

export class GetFlowUseCase implements IGetFlowUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(query: PanelQueryDto): Promise<readonly FlowLinkDto[]> {
    return this.panelClient.getFlow(query);
  }
}
