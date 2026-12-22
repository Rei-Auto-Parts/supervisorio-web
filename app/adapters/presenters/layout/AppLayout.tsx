import { Moon, Sun } from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '../../../core/domain/constants/routes.constants';
import { cn } from '../../../infra/tools/cn';
import { t, type TextKey } from '../../../infra/tools/i18n.tool';
import { SyncBadge } from '../components/SyncBadge';
import { useTheme } from '../hooks/useTheme';

const SCREENS: ReadonlyArray<{ readonly to: string; readonly label: TextKey }> = [
  { to: ROUTES.dosing, label: 'navDosing' },
  { to: ROUTES.batches, label: 'navBatches' },
  { to: ROUTES.health, label: 'navHealth' },
];

export function AppLayout() {
  const { theme, toggle } = useTheme();
  // Trocar de tela leva os filtros junto.
  const { search } = useLocation();
  const Icon = theme === 'light' ? Moon : Sun;
  return (
    <div className="min-h-screen">
      <header>
        <div className="bg-graphite text-white">
          <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-x-6 gap-y-1 px-4 py-3 sm:px-8">
            <span className="mr-auto font-bold">{t('appName')}</span>
            <SyncBadge />
            <button
              type="button"
              onClick={toggle}
              className="flex cursor-pointer items-center gap-2 text-sm font-medium"
            >
              <Icon aria-hidden="true" className="size-4" />
              {t(theme === 'light' ? 'switchToDark' : 'switchToLight')}
            </button>
          </div>
        </div>
        <nav aria-label={t('navigationLabel')} className="bg-card overflow-x-auto">
          <ul className="mx-auto flex max-w-[1500px] px-1 sm:px-5">
            {SCREENS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={{ pathname: to, search }}
                  end
                  className={({ isActive }) =>
                    cn(
                      'text-muted-foreground block border-b-4 border-transparent px-3 pt-3 pb-2 text-sm font-medium whitespace-nowrap',
                      isActive && 'border-brand text-primary font-bold',
                    )
                  }
                >
                  {t(label)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
