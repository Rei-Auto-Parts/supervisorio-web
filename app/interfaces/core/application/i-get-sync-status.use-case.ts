import type { SyncStatusDto } from '../../../core/domain/dtos/system-status.dto';

export interface IGetSyncStatusUseCase {
  execute(): Promise<SyncStatusDto>;
}
