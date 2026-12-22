import '../support/chart-env';
import { Given, Then, When } from '@cucumber/cucumber';
import type { QueryClient } from '@tanstack/react-query';
import { fireEvent, screen, within } from '@testing-library/react';
import { FakePanelClient, OPTIONS } from '../../support/fake-panel-client';
import { renderPanel } from '../../support/render-panel';

interface PanelWorld {
  client: FakePanelClient;
  queryClient?: QueryClient;
}

Given('que o último dado é de {string}', function (this: PanelWorld, lastDate: string) {
  this.client = new FakePanelClient();
  this.client.options = { ...OPTIONS, lastDate };
});

When('abro o painel', async function (this: PanelWorld) {
  this.queryClient = renderPanel(this.client).queryClient;
  await screen.findByLabelText('Mês');
});

When('escolho o mês {string} de {string}', function (month: string, year: string) {
  fireEvent.change(screen.getByLabelText('Mês'), { target: { value: month } });
  fireEvent.change(screen.getByLabelText('Ano'), { target: { value: year } });
});

Then('o período mostrado é {string}', async function (period: string) {
  await screen.findByText(new RegExp(`^${period}\\.`));
});

Then('o caminho da areia mostra {string}', async function (value: string) {
  within(await screen.findByRole('region', { name: 'Caminho da areia' })).getByText(value);
});
