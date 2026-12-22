// @vitest-environment node
import { afterEach, describe, expect, it } from 'vitest';
import { PanelClient } from '../../../../adapters/clients/panel.client';
import { PanelUnavailableError } from '../../../../core/domain/errors/panel-unavailable.error';
import { createStub, removeStub, WIREMOCK } from '../../support/wiremock';

const stubs: string[] = [];

async function stub(request: object, response: object): Promise<void> {
  stubs.push(
    await createStub({
      request: { method: 'GET', ...request },
      response: { headers: { 'Content-Type': 'application/json' }, ...response },
    }),
  );
}

describe('PanelClient contra o WireMock', () => {
  afterEach(async () => {
    await Promise.all(stubs.splice(0).map(removeStub));
  });

  it('deve mandar os filtros e ler a resposta', async () => {
    await stub(
      {
        urlPath: '/api/consumption/series',
        queryParameters: {
          start: { equalTo: '2026-11-01' },
          end: { equalTo: '2026-11-30' },
          machine: { equalTo: 'VICK' },
          granularity: { equalTo: 'month' },
        },
      },
      {
        status: 200,
        jsonBody: {
          granularity: 'month',
          points: [{ bucket: '2026-11-01', machine: 'VICK', molds: 2, batches: 1, sand_kg: 800 }],
        },
      },
    );
    const result = await new PanelClient(`${WIREMOCK}/api`).getConsumptionSeries({
      period: { start: '2026-11-01', end: '2026-11-30' },
      machine: 'VICK',
      mixer: null,
      granularity: 'month',
    });
    expect(result.points[0]).toEqual({
      bucket: '2026-11-01',
      machine: 'VICK',
      molds: 2,
      batches: 1,
      sandKg: 800,
    });
  });

  it('deve avisar indisponibilidade quando a API responde 503', async () => {
    await stub({ urlPath: '/api/options' }, { status: 503 });
    await expect(new PanelClient(`${WIREMOCK}/api`).getOptions()).rejects.toBeInstanceOf(
      PanelUnavailableError,
    );
  });
});
