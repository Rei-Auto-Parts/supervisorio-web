import type { BatchesPageDto } from '../../core/domain/dtos/batch.dto';
import type {
  ConsumptionSeriesDto,
  ConsumptionSummaryDto,
} from '../../core/domain/dtos/consumption.dto';
import type { DosingSeriesDto, DosingSummaryDto } from '../../core/domain/dtos/dosing.dto';
import type {
  AlarmsDto,
  AlarmSeriesDto,
  ComponentSeriesDto,
  FlowLinkDto,
  ProductionPaceDto,
  RecipesDto,
} from '../../core/domain/dtos/insights.dto';
import type { OptionsDto } from '../../core/domain/dtos/options.dto';
import type { PanelQueryDto } from '../../core/domain/dtos/panel-query.dto';
import type { HealthDto, SyncStatusDto } from '../../core/domain/dtos/system-status.dto';
import { PanelUnavailableError } from '../../core/domain/errors/panel-unavailable.error';
import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { components } from './api-schema';
import { type Camelize, camelize } from './camelize';

type Schemas = components['schemas'];

/** Toda chamada de rede do projeto mora em `adapters/clients/`, nunca dentro de componente. */
export class PanelClient implements IPanelClient {
  constructor(
    private readonly baseUrl: string = '/api',
    private readonly fetcher: typeof fetch = (...args) => fetch(...args),
  ) {}

  getHealth(): Promise<HealthDto> {
    return this.get<Schemas['HealthResponse']>('/health');
  }

  getSyncStatus(): Promise<SyncStatusDto> {
    return this.get<Schemas['SyncStatusResponse']>('/sync-status');
  }

  getOptions(): Promise<OptionsDto> {
    return this.get<Schemas['OptionsResponse']>('/options');
  }

  getConsumptionSummary(query: PanelQueryDto): Promise<ConsumptionSummaryDto> {
    return this.get<Schemas['ConsumptionSummaryResponse']>(
      '/consumption/summary',
      this.params(query),
    );
  }

  getConsumptionSeries(query: PanelQueryDto): Promise<ConsumptionSeriesDto> {
    return this.get<Schemas['ConsumptionSeriesResponse']>(
      '/consumption/series',
      this.params(query, this.granularity(query)),
    );
  }

  getDosingSummary(query: PanelQueryDto): Promise<DosingSummaryDto> {
    return this.get<Schemas['DosingSummaryResponse']>('/dosing/summary', this.params(query));
  }

  getDosingSeries(query: PanelQueryDto, component: string): Promise<DosingSeriesDto> {
    return this.get<Schemas['DosingSeriesResponse']>(
      '/dosing/series',
      this.params(query, { component, ...this.granularity(query) }),
    );
  }

  getFlow(query: PanelQueryDto): Promise<readonly FlowLinkDto[]> {
    return this.get<Schemas['FlowLinkDto'][]>('/flow', this.params(query));
  }

  getComponentSeries(query: PanelQueryDto): Promise<ComponentSeriesDto> {
    return this.get<Schemas['ComponentSeriesDto']>(
      '/consumption/components',
      this.params(query, this.granularity(query)),
    );
  }

  getProductionPace(query: PanelQueryDto): Promise<ProductionPaceDto> {
    return this.get<Schemas['ProductionPaceDto']>('/production/pace', this.params(query));
  }

  getRecipes(query: PanelQueryDto): Promise<RecipesDto> {
    return this.get<Schemas['RecipesDto']>('/recipes', this.params(query));
  }

  getAlarms({ period }: PanelQueryDto, area: string | null): Promise<AlarmsDto> {
    return this.get<Schemas['AlarmsDto']>(
      '/alarms',
      new URLSearchParams({ ...period, ...(area === null ? {} : { area }) }),
    );
  }

  getAlarmSeries(
    query: PanelQueryDto,
    area: string | null,
    tag: string | null,
  ): Promise<AlarmSeriesDto> {
    return this.get<Schemas['AlarmSeriesDto']>(
      '/alarms/series',
      new URLSearchParams({
        ...query.period,
        ...this.granularity(query),
        ...(area === null ? {} : { area }),
        ...(tag === null ? {} : { tag }),
      }),
    );
  }

  listBatches(query: PanelQueryDto, page: number, pageSize: number): Promise<BatchesPageDto> {
    return this.get<Schemas['BatchesPageResponse']>(
      '/batches',
      this.params(query, { page: String(page), page_size: String(pageSize) }),
    );
  }

  private granularity({ granularity }: PanelQueryDto): Record<string, string> {
    return granularity === null ? {} : { granularity };
  }

  private params(query: PanelQueryDto, extra: Record<string, string> = {}): URLSearchParams {
    const params = new URLSearchParams({ ...query.period, ...extra });
    if (query.machine !== null) params.set('machine', query.machine);
    if (query.mixer !== null) params.set('mixer', query.mixer);
    return params;
  }

  private async get<T>(path: string, params?: URLSearchParams): Promise<Camelize<T>> {
    const url = `${this.baseUrl}${path}${params === undefined ? '' : `?${params.toString()}`}`;
    const response = await this.fetcher(url).catch((error: unknown) => {
      throw new PanelUnavailableError(`falha de rede: ${String(error)}`);
    });
    if (!response.ok) throw new PanelUnavailableError(`status HTTP ${response.status}`);
    return camelize((await response.json()) as T);
  }
}
