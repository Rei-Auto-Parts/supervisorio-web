import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetHealthUseCase } from '../../interfaces/core/application/i-get-health.use-case';
import type { HealthDto } from '../domain/dtos/system-status.dto';

export class GetHealthUseCase implements IGetHealthUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(): Promise<HealthDto> {
    return this.panelClient.getHealth();
  }
}
