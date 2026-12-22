import type { HealthDto } from '../../../core/domain/dtos/system-status.dto';

export interface IGetHealthUseCase {
  execute(): Promise<HealthDto>;
}
