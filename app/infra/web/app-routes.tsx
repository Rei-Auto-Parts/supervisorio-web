import type { RouteObject } from 'react-router-dom';
import { AppLayout } from '../../adapters/presenters/layout/AppLayout';
import { AlarmsPage } from '../../adapters/presenters/pages/AlarmsPage';
import { BatchesPage } from '../../adapters/presenters/pages/BatchesPage';
import { ConsumptionPage } from '../../adapters/presenters/pages/ConsumptionPage';
import { DosingPage } from '../../adapters/presenters/pages/DosingPage';
import { HealthPage } from '../../adapters/presenters/pages/HealthPage';
import { OverviewPage } from '../../adapters/presenters/pages/OverviewPage';
import { ProductionPage } from '../../adapters/presenters/pages/ProductionPage';
import { RecipesPage } from '../../adapters/presenters/pages/RecipesPage';
import { ROUTES } from '../../core/domain/constants/routes.constants';

/** Rotas da aplicacao; os testes montam a mesma tabela num roteador em memoria. */
export const APP_ROUTES: RouteObject[] = [
  {
    path: ROUTES.overview,
    element: <AppLayout />,
    children: [
      { index: true, element: <OverviewPage /> },
      { path: ROUTES.production, element: <ProductionPage /> },
      { path: ROUTES.dosing, element: <DosingPage /> },
      { path: ROUTES.consumption, element: <ConsumptionPage /> },
      { path: ROUTES.recipes, element: <RecipesPage /> },
      { path: ROUTES.alarms, element: <AlarmsPage /> },
      { path: ROUTES.batches, element: <BatchesPage /> },
      { path: ROUTES.health, element: <HealthPage /> },
      { path: '*', element: <OverviewPage /> },
    ],
  },
];
