import type { ConsumptionSeriesDto } from '../../core/domain/dtos/consumption.dto';
import type { ComponentDosingDto } from '../../core/domain/dtos/dosing.dto';
import type { AlarmsDto, ProductionPaceDto, RecipeDto } from '../../core/domain/dtos/insights.dto';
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

const PACE: ProductionPaceDto = {
  machines: [
    {
      machine: 'FBO-XII',
      typicalIntervalS: 40,
      slowIntervalS: 73,
      pauses: 3,
      pauseMinutes: 130,
    },
    { machine: 'VICK', typicalIntervalS: null, slowIntervalS: null, pauses: 0, pauseMinutes: 0 },
  ],
  cells: [
    { machine: 'FBO-XII', weekday: 5, hour: 8, moldsPerHour: 88 },
    { machine: 'FBO-XII', weekday: 5, hour: 9, moldsPerHour: 11 },
  ],
  classes: [
    { machine: 'FBO-XII', fromMinutes: 5, toMinutes: 15, pauses: 2, minutes: 20 },
    { machine: 'FBO-XII', fromMinutes: 240, toMinutes: null, pauses: 1, minutes: 300 },
  ],
  longest: [
    {
      machine: 'FBO-XII',
      startedAt: '2026-11-26T08:00:00',
      endedAt: '2026-11-26T09:50:00',
      minutes: 110,
      alarm: 'FALHA ESTEIRA DO JATO DA FBO-XII',
    },
    {
      machine: 'VICK',
      startedAt: '2026-11-26T10:00:00',
      endedAt: '2026-11-26T10:20:00',
      minutes: 20,
      alarm: null,
    },
  ],
};

const RECIPE: RecipeDto = {
  recipe: 'RECEITA VICK',
  mixer: 'MT-1',
  batches: 60,
  lastUsedAt: '2026-11-27T16:00:00',
  typicalCycleS: 130,
  sand: 485,
  bentonite: 5,
  importedBentonite: 0,
  coal: 1.5,
  dextrin: 0.4,
  water: 13,
  dryMixS: 0,
  wetMixS: 60,
  dischargeS: 17,
};

const TOTALS = { faults: 12, warnings: 30, flickers: 500, faultMinutes: 95 };
const ALARMS: Omit<AlarmsDto, 'current' | 'previous'> = {
  areas: [
    { area: 'VICK', faults: 8, warnings: 0, faultMinutes: 60 },
    { area: 'Areia de retorno', faults: 0, warnings: 30, faultMinutes: 0 },
  ],
  ranking: [
    {
      tag: 'SILO_2',
      message: 'NÍVEL ALTO SILO 2',
      kind: 'warning',
      area: 'Areia de retorno',
      occurrences: 30,
      minutes: 31,
      typicalS: 61,
      lastAt: '2026-11-27T08:00:00',
    },
    {
      tag: 'Q60',
      message: 'DISJUNTOR MOTOR Q60',
      kind: 'fault',
      area: 'VICK',
      occurrences: 8,
      minutes: 60,
      typicalS: null,
      lastAt: '2026-11-27T08:00:00',
    },
  ],
  cells: [{ weekday: 5, hour: 8, faults: 12 }],
  open: [
    {
      tag: 'UPS2',
      message: 'UPS2 BATERIA DESCONECTADA',
      kind: 'warning',
      area: 'Misturador MT-2',
      startedAt: '2026-11-26T13:03:34',
    },
    {
      tag: 'B8',
      message: 'BOTÃO DE EMERGÊNCIA',
      kind: 'fault',
      area: 'FBO-XII',
      startedAt: '2026-11-26T13:03:34',
    },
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

  getFlow(query: PanelQueryDto) {
    const link = (mixer: string, machine: string, sandKg: number) => ({
      mixer,
      machine,
      batches: 1,
      sandKg,
    });
    return this.answer(
      'flow',
      this.empty
        ? []
        : [
            link('MT-1', 'FBO-XII', 1_300_000),
            link('MT-1', 'VICK', 1_200_000),
            link('MT-2', 'VICK', 1_400_000),
            link('MT-2', 'FBO-XII', 0),
          ],
      query,
    );
  }

  getComponentSeries(query: PanelQueryDto) {
    const point = (bucket: string, component: string, total: number) => ({
      bucket,
      machine: 'VICK',
      component,
      total,
    });
    return this.answer(
      'componentSeries',
      {
        granularity: 'day' as const,
        points: this.empty
          ? []
          : [
              point('2026-11-26', 'sand', 113_000),
              point('2026-11-27', 'sand', 99_000),
              point('2026-11-26', 'water', 640),
              point('2026-11-27', 'water', 615),
            ],
      },
      query,
    );
  }

  getProductionPace(query: PanelQueryDto) {
    const nothing: ProductionPaceDto = { machines: [], cells: [], classes: [], longest: [] };
    return this.answer('pace', this.empty ? nothing : PACE, query);
  }

  getRecipes(query: PanelQueryDto) {
    const change = {
      changedAt: '2026-11-20T10:12:00',
      recipe: 'RECEITA VICK',
      mixer: 'MT-1',
      parameter: 'sand',
      before: 500,
      after: 485,
    };
    return this.answer(
      'recipes',
      this.empty
        ? { recipes: [], changes: [] }
        : {
            recipes: [
              RECIPE,
              { ...RECIPE, mixer: 'MT-2', batches: 20, water: 14, typicalCycleS: null },
              { ...RECIPE, recipe: 'RECEITA FBO-XII', batches: 20 },
            ],
            changes: [
              change,
              { ...change, parameter: 'wet_mix', before: 60, after: 80 },
              { ...change, parameter: 'desconhecido' },
            ],
          },
      query,
    );
  }

  getAlarms(query: PanelQueryDto, area: string | null) {
    const { period } = query;
    const nothing = { areas: [], ranking: [], cells: [], open: [] };
    return this.answer(
      'alarms',
      {
        current: { period, ...TOTALS },
        previous: { period, ...TOTALS, faults: 10 },
        ...(this.empty ? nothing : ALARMS),
      },
      query,
      area,
    );
  }

  getAlarmSeries(query: PanelQueryDto, area: string | null, tag: string | null) {
    const point = { faults: 7, warnings: 21, faultMinutes: 60 };
    return this.answer(
      'alarmSeries',
      {
        granularity: 'day' as const,
        points: [
          { bucket: '2026-11-26', ...point },
          { bucket: '2026-11-27', ...point, faults: 5 },
        ],
      },
      query,
      area,
      tag,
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
