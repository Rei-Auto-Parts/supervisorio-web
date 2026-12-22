import type { DosingSummaryDto } from '../../../core/domain/dtos/dosing.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';

export interface IGetDosingSummaryUseCase {
  execute(query: PanelQueryDto): Promise<DosingSummaryDto>;
}
