import type { BatchesPageDto } from '../../../core/domain/dtos/batch.dto';
import type {
  ConsumptionSeriesDto,
  ConsumptionSummaryDto,
} from '../../../core/domain/dtos/consumption.dto';
import type { DosingSeriesDto, DosingSummaryDto } from '../../../core/domain/dtos/dosing.dto';
import type { OptionsDto } from '../../../core/domain/dtos/options.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';
import type { HealthDto, SyncStatusDto } from '../../../core/domain/dtos/system-status.dto';

/** Tudo o que o painel le da supervisorio-api. Falha vira `PanelUnavailableError`. */
export interface IPanelClient {
  getHealth(): Promise<HealthDto>;
  getSyncStatus(): Promise<SyncStatusDto>;
  getOptions(): Promise<OptionsDto>;
  getConsumptionSummary(query: PanelQueryDto): Promise<ConsumptionSummaryDto>;
  getConsumptionSeries(query: PanelQueryDto): Promise<ConsumptionSeriesDto>;
  getDosingSummary(query: PanelQueryDto): Promise<DosingSummaryDto>;
  getDosingSeries(query: PanelQueryDto, component: string): Promise<DosingSeriesDto>;
  listBatches(query: PanelQueryDto, page: number, pageSize: number): Promise<BatchesPageDto>;
}
