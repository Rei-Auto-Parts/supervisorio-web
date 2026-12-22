import type { ConsumptionSeriesDto } from '../../../core/domain/dtos/consumption.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';

export interface IGetConsumptionSeriesUseCase {
  execute(query: PanelQueryDto): Promise<ConsumptionSeriesDto>;
}
