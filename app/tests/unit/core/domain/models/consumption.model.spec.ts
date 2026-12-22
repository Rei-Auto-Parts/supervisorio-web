import { describe, expect, it } from 'vitest';
import type {
  ConsumptionSummaryDto,
  PeriodTotalsDto,
} from '../../../../../core/domain/dtos/consumption.dto';
import {
  changePct,
  sandPerMold,
  sumBy,
  toRows,
} from '../../../../../core/domain/models/consumption.model';

const totals = (molds: number) => ({
  period: { start: '2026-11-01', end: '2026-11-30' },
  activeDays: 1,
  machines: [{ machine: 'VICK', molds, batches: 1, sandKg: 400 }],
});
const summary = (now: number, before: number, comparable = true): ConsumptionSummaryDto => ({
  current: totals(now),
  previous: totals(before),
  comparable,
});
const molds = (value: PeriodTotalsDto) => sumBy(value, (item) => item.molds);

describe('consumption.model', () => {
  it('deve calcular a variacao so com base justa', () => {
    expect(changePct(summary(110, 100), molds)).toBeCloseTo(10);
    expect(changePct(summary(110, 100, false), molds)).toBeNull();
    expect(changePct(summary(110, 0), molds)).toBeNull();
    expect(changePct(summary(110, 100), () => null)).toBeNull();
  });

  it('deve deixar sem valor a areia por molde quando falta um dos lados', () => {
    const machine = { machine: 'VICK', molds: 2, batches: 1, sandKg: 800 };
    expect(sandPerMold(machine)).toBe(400);
    expect(sandPerMold({ ...machine, molds: 0 })).toBeNull();
    expect(sandPerMold({ ...machine, sandKg: 0 })).toBeNull();
    expect(sandPerMold(undefined)).toBeNull();
  });

  it('deve juntar as series da mesma data numa linha', () => {
    const points = [
      { bucket: 'a', name: 'x', value: 1 },
      { bucket: 'b', name: 'x', value: null },
      { bucket: 'a', name: 'y', value: 2 },
    ];
    expect(
      toRows(
        points,
        (point) => point.name,
        (point) => point.value,
      ),
    ).toEqual([
      { bucket: 'a', values: { x: 1, y: 2 } },
      { bucket: 'b', values: { x: null } },
    ]);
  });
});
