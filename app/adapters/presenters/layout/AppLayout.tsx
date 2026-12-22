import {
  Activity,
  BookOpen,
  Factory,
  LayoutDashboard,
  ListOrdered,
  type LucideIcon,
  Moon,
  Package,
  Scale,
  Sun,
  TriangleAlert,
} from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '../../../core/domain/constants/routes.constants';
import { cn } from '../../../infra/tools/cn';
import { t, type TextKey } from '../../../infra/tools/i18n.tool';
import { SyncBadge } from '../components/SyncBadge';
import { useTheme } from '../hooks/useTheme';

interface Screen {
  readonly to: string;
  readonly label: TextKey;
  readonly icon: LucideIcon;
}

const SCREENS: readonly Screen[] = [
  { to: ROUTES.overview, label: 'navOverview', icon: LayoutDashboard },
  { to: ROUTES.production, label: 'navProduction', icon: Factory },
  { to: ROUTES.dosing, label: 'navDosing', icon: Scale },
  { to: ROUTES.consumption, label: 'navConsumption', icon: Package },
  { to: ROUTES.recipes, label: 'navRecipes', icon: BookOpen },
  { to: ROUTES.alarms, label: 'navAlarms', icon: TriangleAlert },
  { to: ROUTES.batches, label: 'navBatches', icon: ListOrdered },
  { to: ROUTES.health, label: 'navHealth', icon: Activity },
];

export function AppLayout() {
  const { theme, toggle } = useTheme();
  // Trocar de tela leva os filtros junto.
  const { search } = useLocation();
  const ThemeIcon = theme === 'light' ? Moon : Sun;
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[236px_minmax(0,1fr)]">
      <header className="bg-card border-b lg:border-r lg:border-b-0 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-3 lg:block lg:px-5 lg:pt-6 lg:pb-5">
          <p className="leading-tight">
            <span className="block text-lg font-bold">{t('brandName')}</span>
            <span className="text-muted-foreground text-sm font-medium">{t('productName')}</span>
          </p>
          <button
            type="button"
            onClick={toggle}
            className="flex cursor-pointer items-center gap-2 rounded-md py-1 text-sm font-medium lg:hidden"
          >
            <ThemeIcon aria-hidden="true" className="size-4" />
            {t(theme === 'light' ? 'switchToDark' : 'switchToLight')}
          </button>
        </div>
        <nav aria-label={t('navigationLabel')} className="overflow-x-auto lg:flex-1">
          <ul className="flex px-2 lg:flex-col lg:gap-1 lg:px-3">
            {SCREENS.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={{ pathname: to, search }}
                  end
                  className={({ isActive }) =>
                    cn(
                      'flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium whitespace-nowrap text-muted-foreground hover:bg-muted hover:text-foreground',
                      isActive &&
                        'bg-secondary text-primary hover:bg-secondary hover:text-primary font-bold',
                    )
                  }
                >
                  <Icon aria-hidden="true" className="size-[18px] shrink-0" />
                  {t(label)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3 px-4 py-3 lg:px-5 lg:pb-6">
          <SyncBadge />
          <button
            type="button"
            onClick={toggle}
            className="hidden cursor-pointer items-center gap-2 text-sm font-medium lg:flex"
          >
            <ThemeIcon aria-hidden="true" className="size-4" />
            {t(theme === 'light' ? 'switchToDark' : 'switchToLight')}
          </button>
        </div>
      </header>
      <div className="min-w-0">
        <Outlet />
      </div>
    </div>
  );
}
