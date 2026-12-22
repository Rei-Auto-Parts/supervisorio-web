import type { ComponentSeriesDto } from '../../../core/domain/dtos/insights.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';

export interface IGetComponentSeriesUseCase {
  execute(query: PanelQueryDto): Promise<ComponentSeriesDto>;
}
