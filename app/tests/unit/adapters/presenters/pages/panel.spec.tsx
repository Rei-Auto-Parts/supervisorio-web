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

  it('deve abrir a visao geral no mes do ultimo dado', async () => {
    renderPanel(client);
    const kpis = await screen.findByLabelText('Indicadores do período');
    expect(period(client)).toEqual({ start: '2026-11-01', end: '2026-11-30' });
    expect(within(kpis).getByText('1.500')).toBeInTheDocument();
    expect(await within(kpis).findByText('+20,0% vs. anterior')).toBeInTheDocument();
    expect(await within(kpis).findByText('2 h 10 min')).toBeInTheDocument();
  });

  it('deve desenhar o caminho da areia com os pesos escritos', async () => {
    renderPanel(client);
    const flow = await screen.findByRole('region', { name: 'Caminho da areia' });
    expect(within(flow).getByText('3.900 t')).toBeInTheDocument();
    expect(within(flow).getByText('2.500 t')).toBeInTheDocument();
    expect(within(flow).getByText('1.300 t')).toBeInTheDocument();
    expect(within(flow).getByText(/2.600 t, 250 kg por molde/)).toBeInTheDocument();
  });

  it('deve alinhar moldes, desvio e falhas nas mesmas datas', async () => {
    renderPanel(client);
    const lanes = await screen.findByRole('region', { name: 'Linha do tempo' });
    expect(within(lanes).getByText('1.341')).toBeInTheDocument();
    expect(await within(lanes).findByText('−0,4%')).toBeInTheDocument();
    expect(await within(lanes).findByText('7')).toBeInTheDocument();
  });

  it('deve mostrar ritmo, horarios e intervalos da producao', async () => {
    renderPanel(client, '/producao?misturador=MT-1');
    const molds = await screen.findByRole('region', { name: 'Moldes' });
    expect(within(molds).getByText('1.035')).toBeInTheDocument();
    const heat = await screen.findByRole('group', { name: 'Moldes por hora, FBO-XII' });
    expect(within(heat).getByText('88')).toBeInTheDocument();
    expect(screen.getByText('5 min a 15 min')).toBeInTheDocument();
    expect(screen.getByText('acima de 4 h (fora do total)')).toBeInTheDocument();
    expect(screen.getByText('FALHA ESTEIRA DO JATO DA FBO-XII')).toBeInTheDocument();
    expect(screen.getByText('sem falha registrada no intervalo')).toBeInTheDocument();
    expect(screen.getByText('40 s')).toBeInTheDocument();
  });

  it('nao deve recortar a tela por um filtro que ela nao mostra', async () => {
    renderPanel(client, '/producao?misturador=MT-1&moldadora=VICK');
    await screen.findByRole('region', { name: 'Moldes' });
    expect(screen.queryByRole('button', { name: 'MT-1' })).toBeNull();
    expect(client.last('summary')[0]).toMatchObject({ machine: 'VICK', mixer: null });
  });

  it('deve comparar os misturadores na regua de desvio', async () => {
    renderPanel(client, '/dosagem');
    const first = await screen.findByRole('group', { name: 'MT-1' });
    expect(within(first).getByText('+4,2%')).toBeInTheDocument();
    expect(within(first).getByText('+1,6% a +6,7%')).toBeInTheDocument();
    expect(within(first).queryByText('Água')).toBeNull();
    press('MT-2');
    await waitFor(() => expect(screen.queryByRole('heading', { name: 'MT-1' })).toBeNull());
  });

  it('deve trocar o componente do grafico de desvio', async () => {
    renderPanel(client, '/dosagem');
    const deviation = await screen.findByRole('region', { name: /Desvio ao longo/ });
    expect(await within(deviation).findByText('+2,5%')).toBeInTheDocument();
    expect(within(deviation).getByText('Sem valores para mostrar neste período.')).toBeVisible();
    fireEvent.change(screen.getByLabelText('Componente'), { target: { value: 'water' } });
    await waitFor(() => expect(client.last('dosingSeries')[1]).toBe('water'));
  });

  it('deve mostrar a dosagem e quantas leituras ficaram de fora', async () => {
    renderPanel(client, '/dosagem');
    const table = await screen.findByRole('table');
    const sand = within(table).getByText('Areia de retorno').closest('tr');
    expect(sand).toHaveTextContent(
      '485,0 kg505,3 kg+4,2%+4,0%+1,6% a +6,7%+1.969 kg5.183.044 kg97',
    );
    expect(screen.getByText(/fora das contas: 3/)).toBeInTheDocument();
  });

  it('deve mostrar o consumo por molde so com uma moldadora e todos os misturadores', async () => {
    renderPanel(client, '/consumo');
    const materials = await screen.findByLabelText('Materiais usados');
    expect(within(materials).getByText('5.183 t')).toBeInTheDocument();
    expect(within(materials).queryByText(/por molde/)).toBeNull();
    press('VICK');
    expect(await within(materials).findByText(/3.455,4 kg por molde/)).toBeInTheDocument();
    press('MT-1');
    expect(await screen.findByText(/Escolha todos os misturadores/)).toBeInTheDocument();
  });

  it('deve trocar o material do grafico de consumo', async () => {
    renderPanel(client, '/consumo');
    const chart = await screen.findByRole('region', { name: 'Consumo ao longo do tempo' });
    expect(await within(chart).findByText('113')).toBeInTheDocument();
    select('Componente', 'water');
    expect(await within(chart).findByText('640')).toBeInTheDocument();
    select('Agrupar por', 'week');
    await waitFor(() =>
      expect(client.last('componentSeries')[0]).toMatchObject({ granularity: 'week' }),
    );
  });

  it('deve mostrar as receitas, a diferenca entre misturadores e os ajustes', async () => {
    renderPanel(client, '/receitas');
    const card = await screen.findByRole('article', { name: 'RECEITA VICK' });
    expect(within(card).getByText('80%')).toBeInTheDocument();
    expect(within(card).getByText('14,0')).toHaveClass('bg-brand-light');
    expect(within(card).getAllByText('485 kg')[0]).not.toHaveClass('bg-brand-light');
    const changes = screen.getByRole('region', { name: 'Ajustes feitos nas receitas' });
    expect(within(changes).getByText('20/11/2026')).toBeInTheDocument();
    expect(within(changes).getAllByText(/^de /)).toHaveLength(2);
    expect(within(changes).getByText('80 s')).toBeInTheDocument();
  });

  it('deve filtrar os alarmes por area e por alarme, e desligar no segundo clique', async () => {
    const { router } = renderPanel(client, '/alarmes');
    const area = await screen.findByRole('button', { name: /^VICK/ });
    fireEvent.click(area);
    await waitFor(() => expect(client.last('alarms')[1]).toBe('VICK'));
    fireEvent.click(screen.getByRole('button', { name: /^VICK/ }));
    await waitFor(() => expect(client.last('alarmSeries')[1]).toBeNull());
    fireEvent.click(screen.getByRole('button', { name: /^DISJUNTOR MOTOR Q60/ }));
    expect(await screen.findByText('Mostrando só: DISJUNTOR MOTOR Q60')).toBeInTheDocument();
    await waitFor(() => expect(client.last('alarmSeries')[2]).toBe('Q60'));
    press('Ver todos');
    await waitFor(() => expect(router.state.location.search).toBe(''));
    expect(screen.getByText('UPS2 BATERIA DESCONECTADA')).toBeInTheDocument();
  });

  it.each([
    ['/', 1],
    ['/producao', 1],
    ['/dosagem', 1],
  ])('deve explicar o periodo vazio em %s', async (url, times) => {
    client.empty = true;
    client.comparable = false;
    renderPanel(client, url);
    await waitFor(() =>
      expect(screen.getAllByText('Sem produção registrada neste período.')).toHaveLength(times),
    );
  });

  it.each([
    ['/receitas', 'Nenhuma receita gravada neste período.'],
    ['/alarmes', 'Nenhum alarme registrado neste período.'],
    ['/consumo', 'Sem valores para mostrar neste período.'],
  ])('deve explicar o periodo vazio em %s', async (url, text) => {
    client.empty = true;
    renderPanel(client, url);
    expect(await screen.findByText(text)).toBeInTheDocument();
  });

  it('deve levar os filtros de uma tela para todas as outras', async () => {
    const { router } = renderPanel(client, '/?mes=2026-05');
    await screen.findByLabelText('Mês');
    for (const name of ['Produção', 'Dosagem', 'Consumo', 'Receitas', 'Alarmes']) {
      fireEvent.click(screen.getByRole('link', { name }));
      expect(router.state.location.search).toBe('?mes=2026-05');
      expect(await screen.findByRole('heading', { level: 1, name })).toBeInTheDocument();
    }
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
    fireEvent.click(screen.getAllByRole('button', { name: 'Tema escuro' })[0] as HTMLElement);
    expect(document.documentElement).toHaveClass('dark');
    fireEvent.click(screen.getAllByRole('button', { name: 'Tema claro' })[0] as HTMLElement);
    expect(document.documentElement).not.toHaveClass('dark');
  });
});
