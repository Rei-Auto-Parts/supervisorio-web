import type { Granularity } from '../constants/filters.constants';
import type { PeriodDto } from './period.dto';

export interface ComponentDosingDto {
  readonly component: string;
  readonly name: string;
  readonly unit: string;
  readonly total: number;
  readonly batches: number;
  readonly ignoredReadings: number;
  readonly comparedBatches: number;
  readonly averageTarget: number | null;
  readonly averageActual: number | null;
  readonly deviationPct: number | null;
  readonly lowDeviationPct: number | null;
  readonly highDeviationPct: number | null;
  readonly excess: number | null;
}

export interface DosingSummaryDto {
  readonly period: PeriodDto;
  readonly previousPeriod: PeriodDto;
  readonly current: readonly ComponentDosingDto[];
  readonly previous: readonly ComponentDosingDto[];
}

export interface DosingPointDto {
  readonly bucket: string;
  readonly mixer: string;
  readonly comparedBatches: number;
  readonly deviationPct: number | null;
}

export interface DosingSeriesDto {
  readonly granularity: Granularity;
  readonly points: readonly DosingPointDto[];
}
