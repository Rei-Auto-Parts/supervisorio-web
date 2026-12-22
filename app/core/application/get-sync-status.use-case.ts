import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetSyncStatusUseCase } from '../../interfaces/core/application/i-get-sync-status.use-case';
import type { SyncStatusDto } from '../domain/dtos/system-status.dto';

export class GetSyncStatusUseCase implements IGetSyncStatusUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(): Promise<SyncStatusDto> {
    return this.panelClient.getSyncStatus();
  }
}
