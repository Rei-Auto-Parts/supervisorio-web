import type { ProductionPaceDto } from '../../../core/domain/dtos/insights.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';

export interface IGetProductionPaceUseCase {
  execute(query: PanelQueryDto): Promise<ProductionPaceDto>;
}
