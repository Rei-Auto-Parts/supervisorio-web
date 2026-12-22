import type { Granularity } from '../constants/filters.constants';
import type { PeriodDto } from './period.dto';

export interface MachineTotalsDto {
  readonly machine: string;
  readonly molds: number;
  readonly batches: number;
  readonly sandKg: number;
}

export interface PeriodTotalsDto {
  readonly period: PeriodDto;
  readonly activeDays: number;
  readonly machines: readonly MachineTotalsDto[];
}

export interface ConsumptionSummaryDto {
  readonly current: PeriodTotalsDto;
  readonly previous: PeriodTotalsDto;
  readonly comparable: boolean;
}

export interface ConsumptionPointDto extends MachineTotalsDto {
  readonly bucket: string;
}

export interface ConsumptionSeriesDto {
  readonly granularity: Granularity;
  readonly points: readonly ConsumptionPointDto[];
}
