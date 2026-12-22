import type { ConsumptionSeriesDto } from '../../core/domain/dtos/consumption.dto';
import type { ComponentDosingDto } from '../../core/domain/dtos/dosing.dto';
import type { OptionsDto } from '../../core/domain/dtos/options.dto';
import type { PanelQueryDto } from '../../core/domain/dtos/panel-query.dto';
import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';

export const OPTIONS: OptionsDto = {
  firstDate: '2024-10-20',
  lastDate: '2026-11-27',
  machines: [
    { name: 'FBO-XII', active: true },
    { name: 'VICK', active: true },
    { name: 'FBO', active: false },
  ],
  mixers: ['MT-1', 'MT-2'],
};

const SAND: ComponentDosingDto = {
  component: 'sand',
  name: 'Areia de retorno',
  unit: 'kg',
  total: 5_183_044,
  batches: 100,
  ignoredReadings: 3,
  comparedBatches: 97,
  averageTarget: 485,
  averageActual: 505.3,
  deviationPct: 4.2,
  lowDeviationPct: 1.6,
  highDeviationPct: 6.7,
  excess: 1969,
};
const WATER: ComponentDosingDto = {
  ...SAND,
  component: 'water',
  name: 'Água',
  unit: '',
  ignoredReadings: 0,
  averageTarget: null,
  averageActual: null,
  deviationPct: null,
  lowDeviationPct: null,
  highDeviationPct: null,
  excess: null,
};

const SERIES: ConsumptionSeriesDto = {
  granularity: 'day',
  points: [
    { bucket: '2026-11-26', machine: 'FBO-XII', molds: 1035, batches: 230, sandKg: 113_000 },
    { bucket: '2026-11-26', machine: 'VICK', molds: 306, batches: 220, sandKg: 125_000 },
    { bucket: '2026-11-27', machine: 'FBO-XII', molds: 0, batches: 0, sandKg: 0 },
    { bucket: '2026-11-27', machine: 'VICK', molds: 222, batches: 110, sandKg: 400 },
  ],
};

/** API falsa com um dia de producao. `queries` guarda o que a tela pediu, por metodo. */
export class FakePanelClient implements IPanelClient {
  readonly queries: Array<readonly [string, ...unknown[]]> = [];
  options: OptionsDto = OPTIONS;
  empty = false;
  comparable = true;
  sync: 'ok' | 'delayed' | 'unknown' = 'ok';
  failing = false;

  private answer<T>(name: string, value: T, ...args: unknown[]): Promise<T> {
    this.queries.push([name, ...args]);
    return this.failing ? Promise.reject(new Error('fora')) : Promise.resolve(value);
  }

  last(name: string): readonly unknown[] {
    return (
      this.queries
        .filter(([method]) => method === name)
        .at(-1)
        ?.slice(1) ?? []
    );
  }

  getHealth() {
    return this.answer('health', { api: 'up', database: 'down' } as const);
  }

  getSyncStatus() {
    const lastSuccessAt = '2026-12-22T09:48:41';
    const tables = [
      { table: 'producao_mt1_db', lastSuccessAt, minutesSinceSuccess: 5, hasError: false },
      { table: 'producao_mt2_db', lastSuccessAt, minutesSinceSuccess: 90, hasError: false },
      { table: 'alarmhistory', lastSuccessAt: null, minutesSinceSuccess: null, hasError: true },
    ];
    const known = this.sync !== 'unknown';
    return this.answer('sync', {
      state: this.sync,
      lastSuccessAt: known ? lastSuccessAt : null,
      tables: known ? tables : [],
    });
  }

  getOptions() {
    return this.answer('options', this.options);
  }

  getConsumptionSummary(query: PanelQueryDto) {
    const totals = (molds: number) => ({
      period: query.period,
      activeDays: 1,
      machines: [
        { machine: 'FBO-XII', molds, batches: 230, sandKg: 113_000 },
        { machine: 'VICK', molds: molds / 2, batches: 220, sandKg: 125_000 },
      ],
    });
    return this.answer(
      'summary',
      { current: totals(1000), previous: totals(800), comparable: this.comparable },
      query,
    );
  }

  getConsumptionSeries(query: PanelQueryDto) {
    return this.answer('series', this.empty ? { ...SERIES, points: [] } : SERIES, query);
  }

  getDosingSummary(query: PanelQueryDto) {
    return this.answer(
      'dosing',
      {
        period: query.period,
        previousPeriod: query.period,
        current: [SAND, WATER],
        previous: [{ ...SAND, deviationPct: 4 }],
      },
      query,
    );
  }

  getDosingSeries(query: PanelQueryDto, component: string) {
    const points = [
      { bucket: '2026-11-26', mixer: 'MT-1', comparedBatches: 9, deviationPct: 2.5 },
      { bucket: '2026-11-27', mixer: 'MT-1', comparedBatches: 9, deviationPct: -0.4 },
      { bucket: '2026-11-26', mixer: 'MT-2', comparedBatches: 0, deviationPct: null },
    ];
    return this.answer(
      'dosingSeries',
      { granularity: 'day' as const, points: this.empty ? [] : points },
      query,
      component,
    );
  }

  listBatches(query: PanelQueryDto, page: number, pageSize: number) {
    const batch = {
      sourceId: 243815,
      mixer: 'MT-1',
      machine: null,
      recipe: null,
      startedAt: '2026-11-27T00:42:58',
      sandActual: 533,
      sandTarget: 485,
      bentoniteActual: 4.1,
      bentoniteTarget: 4,
      importedBentoniteActual: 0,
      importedBentoniteTarget: 0,
      coalActual: 1.5,
      coalTarget: 1.5,
      dextrinActual: 0.3,
      dextrinTarget: null,
      waterActual: 12.6,
      waterTarget: 12.5,
    };
    const items = this.empty ? [] : [batch];
    return this.answer(
      'batches',
      { items, total: this.empty ? 0 : 120, page, pageSize },
      query,
      page,
    );
  }
}
