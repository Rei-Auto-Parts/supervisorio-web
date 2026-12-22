import type { Granularity } from '../constants/filters.constants';
import type { PeriodDto } from './period.dto';

export interface FlowLinkDto {
  readonly mixer: string;
  readonly machine: string;
  readonly batches: number;
  readonly sandKg: number;
}

export interface ComponentPointDto {
  readonly bucket: string;
  readonly machine: string;
  readonly component: string;
  readonly total: number;
}

export interface ComponentSeriesDto {
  readonly granularity: Granularity;
  readonly points: readonly ComponentPointDto[];
}

export interface MachinePaceDto {
  readonly machine: string;
  readonly typicalIntervalS: number | null;
  readonly slowIntervalS: number | null;
  readonly pauses: number;
  readonly pauseMinutes: number;
}

export interface PauseClassDto {
  readonly machine: string;
  readonly fromMinutes: number;
  readonly toMinutes: number | null;
  readonly pauses: number;
  readonly minutes: number;
}

export interface PauseDto {
  readonly machine: string;
  readonly startedAt: string;
  readonly endedAt: string;
  readonly minutes: number;
  readonly alarm: string | null;
}

export interface ProductionPaceDto {
  readonly machines: readonly MachinePaceDto[];
  readonly cells: ReadonlyArray<{
    readonly machine: string;
    readonly weekday: number;
    readonly hour: number;
    readonly moldsPerHour: number;
  }>;
  readonly classes: readonly PauseClassDto[];
  readonly longest: readonly PauseDto[];
}

export interface RecipeDto {
  readonly recipe: string;
  readonly mixer: string;
  readonly batches: number;
  readonly lastUsedAt: string;
  readonly typicalCycleS: number | null;
  readonly sand: number | null;
  readonly bentonite: number | null;
  readonly importedBentonite: number | null;
  readonly coal: number | null;
  readonly dextrin: number | null;
  readonly water: number | null;
  readonly dryMixS: number | null;
  readonly wetMixS: number | null;
  readonly dischargeS: number | null;
}

export interface RecipeChangeDto {
  readonly changedAt: string;
  readonly recipe: string;
  readonly mixer: string;
  readonly parameter: string;
  readonly before: number;
  readonly after: number;
}

export interface RecipesDto {
  readonly recipes: readonly RecipeDto[];
  readonly changes: readonly RecipeChangeDto[];
}

export type AlarmKind = 'fault' | 'warning';

export interface AlarmTotalsDto {
  readonly period: PeriodDto;
  readonly faults: number;
  readonly warnings: number;
  readonly flickers: number;
  readonly faultMinutes: number;
}

export interface AlarmAreaDto {
  readonly area: string;
  readonly faults: number;
  readonly warnings: number;
  readonly faultMinutes: number;
}

export interface AlarmRankDto {
  readonly tag: string;
  readonly message: string;
  readonly kind: AlarmKind;
  readonly area: string;
  readonly occurrences: number;
  readonly minutes: number;
  readonly typicalS: number | null;
  readonly lastAt: string;
}

export interface OpenAlarmDto {
  readonly tag: string;
  readonly message: string;
  readonly kind: AlarmKind;
  readonly area: string;
  readonly startedAt: string;
}

export interface AlarmsDto {
  readonly current: AlarmTotalsDto;
  readonly previous: AlarmTotalsDto;
  readonly areas: readonly AlarmAreaDto[];
  readonly ranking: readonly AlarmRankDto[];
  readonly cells: ReadonlyArray<{
    readonly weekday: number;
    readonly hour: number;
    readonly faults: number;
  }>;
  readonly open: readonly OpenAlarmDto[];
}

export interface AlarmSeriesDto {
  readonly granularity: Granularity;
  readonly points: ReadonlyArray<{
    readonly bucket: string;
    readonly faults: number;
    readonly warnings: number;
    readonly faultMinutes: number;
  }>;
}
