import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetDosingSummaryUseCase } from '../../interfaces/core/application/i-get-dosing-summary.use-case';
import type { DosingSummaryDto } from '../domain/dtos/dosing.dto';
import type { PanelQueryDto } from '../domain/dtos/panel-query.dto';

export class GetDosingSummaryUseCase implements IGetDosingSummaryUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(query: PanelQueryDto): Promise<DosingSummaryDto> {
    return this.panelClient.getDosingSummary(query);
  }
}
