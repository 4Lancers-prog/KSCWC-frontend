// DashboardLayout.tsx — authenticated operator shell with a simple responsive sidebar.
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { PageTransition } from './PageTransition';
import { PageSuspense } from '@/components/PageSuspense';
import { SideNav, type SideNavGroup } from './SideNav';
import { BottomNav } from './BottomNav';
import { L, H } from '@/i18n';
import { Emblem } from '@/components/Emblem';
import { Button } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';

const GROUPS: SideNavGroup[] = [
  {
    title: 'ಮುಖ್ಯ · Main',
    items: [
      { to: '/app', kn: L.dashboard, en: 'Dashboard', end: true },
      { to: '/app/portals', kn: 'ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು', en: 'Govt service portals' },
      { to: '/app/templates', kn: 'ನಮೂನೆ / ಕರಡು', en: 'Application forms & drafts' },
      { to: '/app/customers', kn: 'ಗ್ರಾಹಕರು', en: 'Customers' },
      { to: '/app/reports', kn: 'ವರದಿಗಳು', en: 'Reports' },
      { to: '/app/wallet', kn: 'ವಾಲೆಟ್', en: 'Wallet & top-up' },
      { to: '/app/applications', kn: 'ನನ್ನ ಅರ್ಜಿಗಳು', en: 'My applications' },
      { to: '/app/profile', kn: 'ನನ್ನ ಖಾತೆ', en: 'My account & password' },
    ],
  },
  {
    title: 'ಸಾಧನಗಳು · Tools',
    items: [
      { to: '/app/tools/b2-photo', kn: 'B2 ಫೋಟೋ', en: 'B2 photo converter' },
      { to: '/app/tools/passport-photo', kn: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಫೋಟೋ', en: 'Passport photo' },
    ],
  },
  {
    title: 'ವೆಬ್‌ಸೈಟ್ · Website',
    items: [
      { to: '/', kn: 'ಮುಖಪುಟ', en: 'Website home', end: true },
      { to: '/services', kn: 'ಸೇವೆಗಳು', en: 'Services information' },
      { to: '/announcements', kn: 'ಪ್ರಕಟಣೆಗಳು', en: 'Announcements & videos' },
      { to: '/committees', kn: 'ಸಮಿತಿಗಳು', en: 'Leadership & committees' },
      { to: '/about', kn: 'ನಮ್ಮ ಬಗ್ಗೆ', en: 'About the council' },
      { to: '/contact', kn: 'ಸಂಪರ್ಕ', en: 'Contact & forms' },
    ],
  },
];

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-mist">
      <header className="masthead-flow text-white">
        <div className="flag-stripe" />
        <div className="container-content flex items-center gap-3 py-3">
          <Emblem size={36} />
          <span className="hidden font-display text-base font-semibold sm:inline">{L.org_short}</span>
          {user?.logoUrl && <img src={user.logoUrl} alt="" className="ml-auto h-9 w-9 shrink-0 rounded-lg border border-white/30 bg-white object-contain" />}
          <NavLink to="/app/profile" className={`${user?.logoUrl ? '' : 'ml-auto '}max-w-[8rem] truncate text-sm text-navy-100 underline decoration-navy-400 underline-offset-4 hover:text-white sm:max-w-none`} title="ನನ್ನ ಖಾತೆ · My account">{user?.fullName}</NavLink>
          {user && user.role !== 'USER' && (
            <NavLink to="/admin" className="rounded-lg bg-gold-500 px-3 py-1.5 text-sm font-semibold text-navy-950 hover:bg-gold-400">
              ನಿರ್ವಾಹಕ
            </NavLink>
          )}
          <Button
            variant="outlineLight"
            size="sm"
            className="ml-2"
            onClick={async () => {
              await logout();
              navigate('/login', { replace: true });
            }}
          >
            {L.logout}
          </Button>
        </div>
        <div className="h-[3px] w-full bg-gold-500" />
      </header>

      <div className="container-content grid grid-cols-[minmax(0,1fr)] gap-6 py-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          <SideNav groups={GROUPS} label="Operator" />
        </aside>
        <main className="min-w-0">
          <PageTransition><PageSuspense><Outlet /></PageSuspense></PageTransition>
        </main>
      </div>
      {/* room for the bottom bar on phones */}
      <p className="container-content pb-28 text-xs text-slate2 lg:pb-8">{H.footer_disclaimer}</p>
      <BottomNav />
    </div>
  );
}
