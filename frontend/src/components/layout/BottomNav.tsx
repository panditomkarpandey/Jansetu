import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Map, BookOpen, Trophy, FileText } from 'lucide-react';

const ITEMS = [
  { path: '/dashboard',   icon: Home,     labelKey: 'nav.home' },
  { path: '/map',         icon: Map,      labelKey: 'nav.complaints' },
  { path: '/schemes',     icon: BookOpen, labelKey: 'nav.schemes' },
  { path: '/leaderboard', icon: Trophy,   labelKey: 'Rank' },
  { path: '/rti',         icon: FileText, labelKey: 'nav.rti' },
];

export const BottomNav = () => {
  const { t } = useTranslation();
  const location = useLocation();

  return (
    <nav
      className="bottom-nav glass"
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        height: 'var(--bottom-nav-height)',
        borderTop: '1px solid rgba(227,232,240,0.8)',
        display: 'none',
        alignItems: 'center',
        justifyContent: 'space-around',
        zIndex: 100,
        padding: '0 4px',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {ITEMS.map(({ path, icon: Icon, labelKey }) => {
        const active = location.pathname === path || (path === '/map' && location.pathname.startsWith('/complaints'));
        return (
          <Link
            key={path}
            to={path}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              textDecoration: 'none', padding: '6px 10px',
              borderRadius: 'var(--radius)', flex: 1, minWidth: 0,
              color: active ? 'var(--accent)' : 'var(--muted)',
              background: active ? 'var(--accent-soft)' : 'transparent',
              transition: 'all 0.15s',
            }}
          >
            <Icon size={21} strokeWidth={active ? 2.5 : 1.8} />
            <span style={{
              fontSize: 9.5,
              fontWeight: 700,
              fontFamily: 'Sora, sans-serif',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '100%',
              letterSpacing: 0.2,
            }}>
              {/* Short labels for small screens */}
              {labelKey === 'nav.home'        ? 'Home'
               : labelKey === 'nav.complaints' ? 'Map'
               : labelKey === 'nav.schemes'    ? 'Schemes'
               : labelKey === 'nav.rti'        ? 'RTI'
               : labelKey === 'Rank'           ? 'Rankings'
               : t(labelKey)}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};
