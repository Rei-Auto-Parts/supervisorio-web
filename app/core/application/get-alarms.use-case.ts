import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetAlarmsUseCase } from '../../interfaces/core/application/i-get-alarms.use-case';
import type { AlarmsDto } from '../domain/dtos/insights.dto';
import type { PanelQueryDto } from '../domain/dtos/panel-query.dto';

export class GetAlarmsUseCase implements IGetAlarmsUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(query: PanelQueryDto, area: string | null): Promise<AlarmsDto> {
    return this.panelClient.getAlarms(query, area);
  }
}
