import type { AlarmSeriesDto } from '../../../core/domain/dtos/insights.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';

export interface IGetAlarmSeriesUseCase {
  execute(query: PanelQueryDto, area: string | null, tag: string | null): Promise<AlarmSeriesDto>;
}
