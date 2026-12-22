import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { AppDependenciesProvider } from '../../adapters/presenters/dependencies/AppDependencies';
import { buildDependencies } from '../../infra/init/dependencies.init';
import { APP_ROUTES } from '../../infra/web/app-routes';
import type { FakePanelClient } from './fake-panel-client';

/** O painel inteiro, com as rotas reais e a API falsa, aberto no endereco pedido. */
export function renderPanel(client: FakePanelClient, url = '/') {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const router = createMemoryRouter(APP_ROUTES, { initialEntries: [url] });
  render(
    <AppDependenciesProvider dependencies={buildDependencies(client)}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </AppDependenciesProvider>,
  );
  return { router, queryClient };
}
