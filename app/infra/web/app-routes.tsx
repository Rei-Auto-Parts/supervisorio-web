import type { RouteObject } from 'react-router-dom';
import { AppLayout } from '../../adapters/presenters/layout/AppLayout';
import { BatchesPage } from '../../adapters/presenters/pages/BatchesPage';
import { DosingPage } from '../../adapters/presenters/pages/DosingPage';
import { HealthPage } from '../../adapters/presenters/pages/HealthPage';
import { ROUTES } from '../../core/domain/constants/routes.constants';

/** Rotas da aplicacao; os testes montam a mesma tabela num roteador em memoria. */
export const APP_ROUTES: RouteObject[] = [
  {
    path: ROUTES.dosing,
    element: <AppLayout />,
    children: [
      { index: true, element: <DosingPage /> },
      { path: ROUTES.batches, element: <BatchesPage /> },
      { path: ROUTES.health, element: <HealthPage /> },
      { path: '*', element: <DosingPage /> },
    ],
  },
];
