import type { IPanelClient } from '../../interfaces/adapters/clients/i-panel.client';
import type { IGetRecipesUseCase } from '../../interfaces/core/application/i-get-recipes.use-case';
import type { RecipesDto } from '../domain/dtos/insights.dto';
import type { PanelQueryDto } from '../domain/dtos/panel-query.dto';

export class GetRecipesUseCase implements IGetRecipesUseCase {
  constructor(private readonly panelClient: IPanelClient) {}

  execute(query: PanelQueryDto): Promise<RecipesDto> {
    return this.panelClient.getRecipes(query);
  }
}
