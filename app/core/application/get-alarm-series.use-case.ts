import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetAlarmSeriesUseCase } from '../../interfaces/core/application/i-get-alarm-series.use-case';
import type { AlarmSeriesDto } from '../domain/dtos/insights.dto';
import type { PanelQueryDto } from '../domain/dtos/panel-query.dto';

export class GetAlarmSeriesUseCase implements IGetAlarmSeriesUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(query: PanelQueryDto, area: string | null, tag: string | null): Promise<AlarmSeriesDto> {
    return this.panelClient.getAlarmSeries(query, area, tag);
  }
}
