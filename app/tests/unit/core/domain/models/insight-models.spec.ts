import { describe, expect, it } from 'vitest';
import { changeOf, totalsByBucket } from '../../../../../core/domain/models/consumption.model';
import { rulerPosition, toRulerRows } from '../../../../../core/domain/models/deviation.model';
import { layoutFlow } from '../../../../../core/domain/models/flow.model';
import { toHeatRows } from '../../../../../core/domain/models/heat.model';

const BOX = {
  top: 0,
  height: 220,
  columns: [0, 100, 200] as const,
  nodeWidth: 10,
  gap: 20,
};
const link = (mixer: string, machine: string, sandKg: number) => ({
  mixer,
  machine,
  batches: 1,
  sandKg,
});

describe('flow.model', () => {
  it('deve manter a mesma escala nas tres colunas', () => {
    const flow = layoutFlow(
      [link('MT-1', 'A', 50), link('MT-1', 'B', 50), link('MT-2', 'B', 100)],
      BOX,
    );
    expect(flow?.source).toMatchObject({ value: 200, height: 200, y: 10 });
    expect(flow?.mixers.map((node) => [node.name, node.y, node.height])).toEqual([
      ['MT-1', 0, 100],
      ['MT-2', 120, 100],
    ]);
    expect(flow?.machines.map((node) => [node.name, node.value])).toEqual([
      ['A', 50],
      ['B', 150],
    ]);
    expect(flow?.ribbons.map((ribbon) => [ribbon.id, ribbon.thickness])).toEqual([
      ['source-MT-1', 100],
      ['MT-1-A', 50],
      ['MT-1-B', 50],
      ['source-MT-2', 100],
      ['MT-2-B', 100],
    ]);
  });

  it('nao deve desenhar sem areia nem faixa zerada', () => {
    expect(layoutFlow([], BOX)).toBeNull();
    expect(layoutFlow([link('MT-1', 'A', 0)], BOX)).toBeNull();
    expect(layoutFlow([link('MT-1', 'A', 10), link('MT-1', 'B', 0)], BOX)?.ribbons).toHaveLength(2);
  });
});

describe('heat.model', () => {
  it('deve montar sete dias de 24 horas com a forca sobre o maior valor', () => {
    const rows = toHeatRows([
      { weekday: 1, hour: 0, value: 10 },
      { weekday: 7, hour: 23, value: 5 },
    ]);
    expect(rows).toHaveLength(7);
    expect(rows.every((row) => row.cells.length === 24)).toBe(true);
    expect(rows[0]?.cells[0]).toEqual({ value: 10, strength: 1 });
    expect(rows[6]?.cells[23]).toEqual({ value: 5, strength: 0.5 });
    expect(rows[1]?.cells[0]).toBeNull();
    expect(toHeatRows([])[0]?.cells[0]).toBeNull();
  });
});

describe('deviation.model', () => {
  it('deve por a receita no centro e encostar na ponta o que passa', () => {
    expect([-40, -15, 0, 15, 40].map(rulerPosition)).toEqual([0, 0, 50, 100, 100]);
  });

  it('deve usar o proprio desvio quando falta a faixa e pular quem nao tem receita', () => {
    const base = {
      component: 'coal',
      name: 'Carvão',
      unit: 'kg',
      total: 1,
      batches: 1,
      ignoredReadings: 0,
      comparedBatches: 1,
      averageTarget: 1,
      averageActual: 1,
      deviationPct: 3,
      lowDeviationPct: null,
      highDeviationPct: null,
      excess: 0,
    };
    const rows = toRulerRows([base, { ...base, deviationPct: null }]);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ low: 3, high: 3, marker: 60 });
  });
});

describe('totais', () => {
  it('deve somar por data e nao comparar com zero', () => {
    const points = [
      { bucket: 'a', value: 1 },
      { bucket: 'b', value: 5 },
      { bucket: 'a', value: 2 },
    ];
    expect(totalsByBucket(points, (point) => point.value)).toEqual([3, 5]);
    expect(changeOf(12, 10)).toBeCloseTo(20);
    expect(changeOf(12, 0)).toBeNull();
  });
});
