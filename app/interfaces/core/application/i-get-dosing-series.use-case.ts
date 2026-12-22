import type { DosingSeriesDto } from '../../../core/domain/dtos/dosing.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';

export interface IGetDosingSeriesUseCase {
  execute(query: PanelQueryDto, component: string): Promise<DosingSeriesDto>;
}
