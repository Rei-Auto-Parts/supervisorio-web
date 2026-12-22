import type { RecipesDto } from '../../../core/domain/dtos/insights.dto';
import type { PanelQueryDto } from '../../../core/domain/dtos/panel-query.dto';

export interface IGetRecipesUseCase {
  execute(query: PanelQueryDto): Promise<RecipesDto>;
}
