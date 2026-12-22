import { useSearchParams } from 'react-router-dom';
import { FILTER_PARAMS } from '../../../core/domain/constants/filters.constants';

/** Uma escolha guardada na URL. Escolher de novo o mesmo valor desliga. */
export function useUrlChoice(
  name: keyof typeof FILTER_PARAMS,
): [string | null, (value: string | null) => void] {
  const [params, setParams] = useSearchParams();
  const key = FILTER_PARAMS[name];
  const value = params.get(key);
  const choose = (next: string | null): void =>
    setParams((current) => {
      const target = new URLSearchParams(current);
      if (next === null || next === current.get(key)) target.delete(key);
      else target.set(key, next);
      return target;
    });
  return [value, choose];
}
