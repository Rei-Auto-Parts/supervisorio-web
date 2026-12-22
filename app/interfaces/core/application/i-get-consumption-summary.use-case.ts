import type { ConsumptionSummaryDto } from '../../../core/domain/dtos/consumption.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';

export interface IGetConsumptionSummaryUseCase {
  execute(query: PanelQueryDto): Promise<ConsumptionSummaryDto>;
}
