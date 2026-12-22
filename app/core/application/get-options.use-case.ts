import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetOptionsUseCase } from '../../interfaces/core/application/i-get-options.use-case';
import type { OptionsDto } from '../domain/dtos/options.dto';

export class GetOptionsUseCase implements IGetOptionsUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(): Promise<OptionsDto> {
    return this.panelClient.getOptions();
  }
}
