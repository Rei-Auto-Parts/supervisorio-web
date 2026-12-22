import { describe, expect, it } from 'vitest';
import {
  isValley,
  layoutBars,
  layoutLine,
  lineTicks,
} from '../../../../../core/domain/models/chart-layout.model';
import {
  formatBucket,
  formatMinutes,
  formatMoment,
  formatNumber,
  formatPeriod,
  formatSigned,
} from '../../../../../core/domain/models/format.model';

describe('format.model', () => {
  it('deve escrever numeros em portugues', () => {
    expect(formatNumber(1035)).toBe('1.035');
    expect(formatNumber(112.84, 1)).toBe('112,8');
    expect(formatNumber(null)).toBe('—');
  });

  it('deve por sinal so quando sobra algo depois de arredondar', () => {
    expect(formatSigned(4.21)).toBe('+4,2%');
    expect(formatSigned(-0.31)).toBe('−0,3%');
    expect(formatSigned(-0.04)).toBe('0,0%');
    expect(formatSigned(null)).toBe('—');
  });

  it('deve escrever duracoes curtas de ler', () => {
    expect([null, 0, 0.75, 12.4, 60, 200, 7759].map(formatMinutes)).toEqual([
      '—',
      '0 min',
      '45 s',
      '12 min',
      '1 h',
      '3 h 20 min',
      '129 h',
    ]);
  });

  it('deve escrever datas sem passar por fuso', () => {
    expect(formatMoment('2026-11-27T00:42:58')).toBe('27/11/2026 00:42');
    expect(formatMoment('2026-11-27T00:42:58', true)).toBe('27/11/2026 00:42:58');
    expect(formatMoment(null)).toBe('—');
    expect(formatPeriod({ start: '2026-11-27', end: '2026-11-27' })).toBe('27/11/2026');
    expect(formatPeriod({ start: '2026-11-01', end: '2026-11-30' })).toBe(
      '01/11/2026 a 30/11/2026',
    );
  });

  it('deve rotular o eixo conforme o agrupamento', () => {
    expect(formatBucket('2026-11-27', 'day')).toBe('27/11');
    expect(formatBucket('2026-11-23', 'week')).toBe('23/11');
    expect(formatBucket('2026-11-01', 'month')).toBe('nov/26');
    expect(formatBucket('2026-01-01', 'year')).toBe('2026');
  });
});

describe('chart-layout.model', () => {
  it('deve deitar o rotulo quando cabe e virar quando nao cabe', () => {
    expect(layoutBars(1200, 12, 2, ['23.608'])).toEqual({ width: 1200, vertical: false });
    expect(layoutBars(1300, 30, 2, ['1.035'])).toEqual({ width: 1300, vertical: true });
  });

  it('deve alargar o grafico em vez de esconder rotulo', () => {
    expect(layoutBars(320, 31, 2, ['1.035']).width).toBeGreaterThan(1000);
    expect(layoutLine(320, 31, ['+2,5%'])).toBeGreaterThan(1000);
    expect(layoutLine(1200, 2, [])).toBe(1200);
  });

  it('deve usar marcas redondas com folga em volta dos valores', () => {
    expect(lineTicks([109.3, 152.6, null])).toEqual([80, 100, 120, 140, 160, 180]);
    expect(lineTicks([null])).toEqual([0, 1]);
    const flat = lineTicks([5, 5]);
    expect(flat[0]).toBeLessThan(5);
    expect(flat.at(-1)).toBeGreaterThan(5);
  });

  it('deve reconhecer o vale para o rotulo ir para baixo', () => {
    expect([0, 1, 2, 3].map((index) => isValley([5, 1, 4, null], index, 5))).toEqual([
      false,
      true,
      false,
      false,
    ]);
    expect(isValley([5], 0, 5)).toBe(false);
    expect(isValley([2.6, 2.5, 2.6], 1, 5)).toBe(false);
  });
});
