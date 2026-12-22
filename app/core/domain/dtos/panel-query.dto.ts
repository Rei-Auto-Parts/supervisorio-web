import type { Granularity } from '../constants/filters.constants';
import type { PeriodDto } from './period.dto';

/** O recorte da tela. `null` = todas as moldadoras ativas, os dois misturadores, automatico. */
export interface PanelQueryDto {
  readonly period: PeriodDto;
  readonly machine: string | null;
  readonly mixer: string | null;
  readonly granularity: Granularity | null;
}
