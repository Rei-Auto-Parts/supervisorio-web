import { describe, expect, it } from 'vitest';
import {
  isFilterValid,
  readFilter,
  toQuery,
  writeFilter,
} from '../../../../../core/domain/models/panel-filter.model';
import { OPTIONS } from '../../../../support/fake-panel-client';

const NOW = '2026-12-22';
const read = (url: string, options = OPTIONS) => readFilter(new URLSearchParams(url), options, NOW);

describe('panel-filter.model', () => {
  it('deve abrir no mes do ultimo dado quando a URL esta vazia', () => {
    expect(toQuery(read(''), NOW)).toEqual({
      period: { start: '2026-11-01', end: '2026-11-30' },
      machine: null,
      mixer: null,
      granularity: null,
    });
  });

  it('deve abrir no mes atual quando ainda nao ha dado', () => {
    const options = { ...OPTIONS, firstDate: null, lastDate: null };
    expect(toQuery(read('', options), NOW).period).toEqual({ start: '2026-12-01', end: NOW });
  });

  it('deve ler ano e periodo da URL', () => {
    expect(toQuery(read('ver=ano&ano=2025'), NOW).period.end).toBe('2025-12-31');
    const range = read(
      'ver=periodo&de=2026-08-01&ate=2026-09-10&moldadora=VICK&misturador=MT-2&agrupar=week',
    );
    expect(toQuery(range, NOW)).toEqual({
      period: { start: '2026-08-01', end: '2026-09-10' },
      machine: 'VICK',
      mixer: 'MT-2',
      granularity: 'week',
    });
  });

  it('deve ignorar valor invalido na URL', () => {
    const filter = read(
      'ver=x&mes=2026-99&ano=abc&de=ontem&ate=&moldadora=X&misturador=Y&agrupar=Z',
    );
    expect(filter).toEqual({
      mode: 'mes',
      month: '2026-11',
      year: '2026',
      start: '2026-10-29',
      end: '2026-11-27',
      machine: null,
      mixer: null,
      granularity: null,
    });
  });

  it('deve acusar periodo invertido so no modo periodo', () => {
    const inverted = 'de=2026-11-02&ate=2026-11-01';
    expect(isFilterValid(read(`ver=periodo&${inverted}`))).toBe(false);
    expect(isFilterValid(read(inverted))).toBe(true);
  });

  it('deve gravar na URL, limpar o que virou nulo e voltar para a primeira pagina', () => {
    const next = writeFilter(new URLSearchParams('moldadora=VICK&pagina=7&componente=coal'), {
      machine: null,
      month: '2027-01',
    });
    expect(next.toString()).toBe('componente=coal&mes=2027-01');
  });
});
