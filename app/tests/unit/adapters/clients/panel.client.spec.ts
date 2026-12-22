import { describe, expect, it, vi } from 'vitest';
import { PanelClient } from '../../../../adapters/clients/panel.client';
import type { PanelQueryDto } from '../../../../core/domain/dtos/panel-query.dto';
import { PanelUnavailableError } from '../../../../core/domain/errors/panel-unavailable.error';

const QUERY: PanelQueryDto = {
  period: { start: '2026-11-01', end: '2026-11-30' },
  machine: 'VICK',
  mixer: 'MT-1',
  granularity: 'week',
};
const ALL: PanelQueryDto = { ...QUERY, machine: null, mixer: null, granularity: null };
const PERIOD = 'start=2026-11-01&end=2026-11-30';

function build(body: unknown = {}, status = 200) {
  const fetcher = vi.fn<typeof fetch>(() =>
    Promise.resolve(new Response(JSON.stringify(body), { status })),
  );
  return { fetcher, client: new PanelClient('/api', fetcher) };
}

describe('PanelClient', () => {
  it('deve montar cada endereco com os filtros escolhidos', async () => {
    const { client, fetcher } = build();
    await client.getHealth();
    await client.getSyncStatus();
    await client.getOptions();
    await client.getConsumptionSummary(QUERY);
    await client.getConsumptionSeries(QUERY);
    await client.getDosingSummary(ALL);
    await client.getDosingSeries(ALL, 'coal');
    await client.listBatches(QUERY, 3, 50);
    await client.getFlow(ALL);
    await client.getComponentSeries(QUERY);
    await client.getProductionPace(ALL);
    await client.getRecipes(ALL);
    await client.getAlarms(QUERY, null);
    await client.getAlarms(QUERY, 'Areia de retorno');
    await client.getAlarmSeries(QUERY, 'VICK', 'Q60');
    await client.getAlarmSeries(ALL, null, null);
    expect(fetcher.mock.calls.map(([url]) => url)).toEqual([
      '/api/health',
      '/api/sync-status',
      '/api/options',
      `/api/consumption/summary?${PERIOD}&machine=VICK&mixer=MT-1`,
      `/api/consumption/series?${PERIOD}&granularity=week&machine=VICK&mixer=MT-1`,
      `/api/dosing/summary?${PERIOD}`,
      `/api/dosing/series?${PERIOD}&component=coal`,
      `/api/batches?${PERIOD}&page=3&page_size=50&machine=VICK&mixer=MT-1`,
      `/api/flow?${PERIOD}`,
      `/api/consumption/components?${PERIOD}&granularity=week&machine=VICK&mixer=MT-1`,
      `/api/production/pace?${PERIOD}`,
      `/api/recipes?${PERIOD}`,
      `/api/alarms?${PERIOD}`,
      `/api/alarms?${PERIOD}&area=Areia+de+retorno`,
      `/api/alarms/series?${PERIOD}&granularity=week&area=VICK&tag=Q60`,
      `/api/alarms/series?${PERIOD}`,
    ]);
  });

  it('deve trocar snake_case por camelCase em todos os niveis', async () => {
    const { client } = build({ first_date: null, machines: [{ name: 'VICK', is_on: true }] });
    expect(await client.getOptions()).toEqual({
      firstDate: null,
      machines: [{ name: 'VICK', isOn: true }],
    });
  });

  it('deve avisar indisponibilidade quando a API responde erro ou a rede cai', async () => {
    await expect(build({}, 503).client.getOptions()).rejects.toBeInstanceOf(PanelUnavailableError);
    const offline = new PanelClient('/api', () => Promise.reject(new TypeError('rede')));
    await expect(offline.getOptions()).rejects.toBeInstanceOf(PanelUnavailableError);
  });
});
