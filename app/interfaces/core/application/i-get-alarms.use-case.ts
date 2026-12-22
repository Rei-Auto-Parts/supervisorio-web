import type { AlarmsDto } from '../../../core/domain/dtos/insights.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';

export interface IGetAlarmsUseCase {
  execute(query: PanelQueryDto, area: string | null): Promise<AlarmsDto>;
}
