import type { BatchesPageDto } from '../../../core/domain/dtos/batch.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';

export interface IListBatchesUseCase {
  execute(query: PanelQueryDto, page: number): Promise<BatchesPageDto>;
}
