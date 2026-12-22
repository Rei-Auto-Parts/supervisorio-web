import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IListBatchesUseCase } from '../../interfaces/core/application/i-list-batches.use-case';
import { BATCHES_PAGE_SIZE } from '../domain/constants/panel.constants';
import type { BatchesPageDto } from '../domain/dtos/batch.dto';
import type { PanelQueryDto } from '../domain/dtos/panel-query.dto';

export class ListBatchesUseCase implements IListBatchesUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(query: PanelQueryDto, page: number): Promise<BatchesPageDto> {
    return this.panelClient.listBatches(query, page, BATCHES_PAGE_SIZE);
  }
}
