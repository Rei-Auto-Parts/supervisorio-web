import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FakePanelClient } from '../../../../support/fake-panel-client';
import { renderPanel } from '../../../../support/render-panel';

const period = (client: FakePanelClient) =>
  (client.last('summary')[0] as { period: unknown }).period;
const select = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

describe('painel', () => {
  let client: FakePanelClient;

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 22, 10) });
    client = new FakePanelClient();
  });
  afterEach(() => vi.useRealTimers());

  it('deve abrir no mes do ultimo dado e mostrar os indicadores', async () => {
    renderPanel(client);
    const kpis = await screen.findByLabelText('Indicadores do período');
    expect(period(client)).toEqual({ start: '2026-11-01', end: '2026-11-30' });
    expect(within(kpis).getByText('1.500')).toBeInTheDocument();
    expect(within(kpis).getAllByText('+25,0% vs. anterior')).toHaveLength(1);
    expect(within(kpis).getByText('113,0 kg')).toBeInTheDocument();
    expect(await within(kpis).findByText('Anterior: +4,0%')).toBeInTheDocument();
  });

  it('deve escrever os valores nos graficos sem depender do mouse', async () => {
    renderPanel(client);
    const molds = await screen.findByRole('region', { name: 'Moldes' });
    expect(within(molds).getByText('1.035')).toBeInTheDocument();
    expect(within(molds).getByText('306')).toBeInTheDocument();
    const sand = screen.getByRole('region', { name: 'Areia de retorno, em toneladas' });
    expect(within(sand).getByText('0,4')).toBeInTheDocument();
    const perMold = screen.getByRole('region', { name: 'Areia por molde, em kg' });
    expect(within(perMold).getByText('109,2')).toBeInTheDocument();
    const deviation = await screen.findByRole('region', { name: /Desvio ao longo/ });
    expect(await within(deviation).findByText('+2,5%')).toBeInTheDocument();
    expect(within(deviation).getByText('−0,4%')).toBeInTheDocument();
    expect(within(deviation).getByText('Sem valores para mostrar neste período.')).toBeVisible();
  });

  it('deve trocar mes e ano e guardar a escolha na URL', async () => {
    const { router } = renderPanel(client);
    await screen.findByLabelText('Mês');
    select('Mês', '02');
    select('Ano', '2025');
    await waitFor(() => expect(period(client)).toEqual({ start: '2025-02-01', end: '2025-02-28' }));
    press('Anterior');
    await waitFor(() => expect(period(client)).toEqual({ start: '2025-01-01', end: '2025-01-31' }));
    press('Próximo');
    await waitFor(() => expect(router.state.location.search).toBe('?mes=2025-02'));
  });

  it('deve impedir de passar do mes atual e do primeiro dado', async () => {
    renderPanel(client, '/?mes=2026-12');
    expect(await screen.findByRole('button', { name: 'Próximo' })).toBeDisabled();
    select('Mês', '10');
    select('Ano', '2024');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Anterior' })).toBeDisabled());
  });

  it('deve ver por ano', async () => {
    renderPanel(client);
    await screen.findByLabelText('Mês');
    press('Ano');
    await waitFor(() => expect(period(client)).toEqual({ start: '2026-01-01', end: '2026-12-22' }));
    press('Anterior');
    await waitFor(() => expect(period(client)).toEqual({ start: '2025-01-01', end: '2025-12-31' }));
    select('Ano', '2024');
    await waitFor(() => expect(period(client)).toEqual({ start: '2024-01-01', end: '2024-12-31' }));
  });

  it('deve ver por periodo livre e pelos atalhos', async () => {
    renderPanel(client);
    await screen.findByLabelText('Mês');
    press('Período');
    select('De', '2026-08-01');
    await waitFor(() => expect(period(client)).toEqual({ start: '2026-08-01', end: '2026-11-27' }));
    press('12 meses');
    await waitFor(() => expect(period(client)).toEqual({ start: '2025-12-01', end: '2026-11-27' }));
    select('Até', '2020-01-01');
    expect(await screen.findByRole('alert')).toHaveTextContent('A data inicial deve vir antes');
  });

  it('deve filtrar moldadora, misturador e agrupamento', async () => {
    renderPanel(client);
    await screen.findByLabelText('Mês');
    expect(screen.queryByRole('button', { name: 'FBO' })).toBeNull();
    press('VICK');
    press('MT-1');
    select('Agrupar por', 'week');
    await waitFor(() =>
      expect(client.last('series')[0]).toMatchObject({
        machine: 'VICK',
        mixer: 'MT-1',
        granularity: 'week',
      }),
    );
    expect(await screen.findByText(/Escolha todos os misturadores/)).toBeInTheDocument();
    expect(screen.queryByText('Areia por molde, VICK')).toBeNull();
    select('Agrupar por', '');
    await waitFor(() => expect(client.last('series')[0]).toMatchObject({ granularity: null }));
  });

  it('deve trocar o componente do grafico de desvio', async () => {
    renderPanel(client);
    fireEvent.change(await screen.findByLabelText('Componente'), { target: { value: 'water' } });
    await waitFor(() => expect(client.last('dosingSeries')[1]).toBe('water'));
  });

  it('deve mostrar a dosagem e quantas leituras ficaram de fora', async () => {
    renderPanel(client);
    const table = await screen.findByRole('table');
    const sand = within(table).getByText('Areia de retorno').closest('tr');
    expect(sand).toHaveTextContent(
      '485,0 kg505,3 kg+4,2%+4,0%+1,6% a +6,7%+1.969 kg5.183.044 kg97',
    );
    expect(screen.getByText(/fora das contas: 3/)).toBeInTheDocument();
  });

  it('deve explicar o periodo vazio e a falta de base', async () => {
    client.empty = true;
    client.comparable = false;
    renderPanel(client);
    await waitFor(() =>
      expect(screen.getAllByText('Sem produção registrada neste período.')).toHaveLength(2),
    );
    expect(screen.getAllByText('sem base para comparar').length).toBeGreaterThan(0);
  });

  it('deve oferecer nova tentativa quando a API cai', async () => {
    client.failing = true;
    renderPanel(client);
    const retry = await screen.findByRole('button', { name: 'Tentar de novo' });
    client.failing = false;
    fireEvent.click(retry);
    expect(await screen.findByLabelText('Mês')).toBeInTheDocument();
  });

  it('deve paginar as bateladas e voltar ao inicio ao trocar o filtro', async () => {
    const { router } = renderPanel(client, '/bateladas');
    expect(await screen.findByText('27/11/2026 00:42:58')).toBeInTheDocument();
    expect(screen.getByText('120 bateladas')).toBeInTheDocument();
    expect(screen.queryByLabelText('Agrupar por')).toBeNull();
    press('Próxima página');
    await waitFor(() => expect(client.last('batches')[1]).toBe(2));
    press('Página anterior');
    await waitFor(() => expect(client.last('batches')[1]).toBe(1));
    press('MT-2');
    await waitFor(() => expect(router.state.location.search).toBe('?misturador=MT-2'));
  });

  it('deve levar os filtros de uma tela para outra', async () => {
    renderPanel(client, '/bateladas?mes=2026-05');
    await screen.findByText('27/11/2026 00:42:58');
    fireEvent.click(screen.getByRole('link', { name: 'Dosagem e consumo' }));
    await waitFor(() => expect(period(client)).toEqual({ start: '2026-05-01', end: '2026-05-31' }));
  });

  it.each([
    ['ok', 'Sincronizado em 22/12/2026 09:48'],
    ['delayed', 'Sem sincronizar desde 22/12/2026 09:48'],
    ['unknown', 'Sincronização sem informação'],
  ] as const)('deve informar a sincronizacao %s no topo', async (state, text) => {
    client.sync = state;
    renderPanel(client);
    expect(await screen.findByText(text)).toBeInTheDocument();
    expect(await screen.findByText('Dados até 27/11/2026')).toBeInTheDocument();
  });

  it('deve mostrar a saude de cada parte', async () => {
    renderPanel(client, '/saude');
    expect(await screen.findByText('Fora do ar')).toBeInTheDocument();
    expect(await screen.findByText('Em dia')).toBeInTheDocument();
    expect(screen.getByText('Atrasada')).toBeInTheDocument();
    expect(screen.getByText('Com erro')).toBeInTheDocument();
  });

  it('deve alternar o tema', async () => {
    renderPanel(client, '/saude');
    press('Tema escuro');
    expect(document.documentElement).toHaveClass('dark');
    press('Tema claro');
    expect(document.documentElement).not.toHaveClass('dark');
  });
});
