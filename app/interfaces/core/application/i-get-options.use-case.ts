import type { OptionsDto } from '../../../core/domain/dtos/options.dto';

export interface IGetOptionsUseCase {
  execute(): Promise<OptionsDto>;
}
