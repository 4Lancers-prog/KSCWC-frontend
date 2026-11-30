// AdminLayout.tsx — admin console shell + nav (server enforces every permission).
// Sidebar: shared blue SideNav. Nav badges are live (polled) so new sign-ups, UPI top-ups and applications from users
// show up without reloading.
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { PageTransition } from './PageTransition';
import { PageSuspense } from '@/components/PageSuspense';
import { ServerVersionBanner } from '@/components/ServerVersionBanner';
import { Emblem } from '@/components/Emblem';
import { Button } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { useAdminOverview } from '@/features/admin/admin.api';
import { SideNav, type SideNavGroup } from './SideNav';

export function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const o = useAdminOverview().data;
  const groups: SideNavGroup[] = [
    {
      title: 'ಕಾರ್ಯ ಸರತಿ · Work queues',
      items: [
        { to: '/admin', kn: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', en: 'Dashboard', end: true },
        { to: '/admin/approvals', kn: 'ಅನುಮೋದನೆಗಳು', en: 'User approvals', badge: o?.pendingUsers },
        { to: '/admin/manual-topups', kn: 'UPI ಟಾಪ್-ಅಪ್', en: 'UPI top-ups', badge: o?.pendingManualTopups },
        { to: '/admin/applications', kn: 'ಅರ್ಜಿಗಳು', en: 'Applications & grievances', badge: o ? o.newApplications + o.openGrievances : 0 },
      ],
    },
    {
      title: 'ದಾಖಲೆಗಳು · Records',
      items: [
        { to: '/admin/customers', kn: 'ಗ್ರಾಹಕರು / ವರದಿ', en: 'Customers & reports' },
        { to: '/admin/wallets', kn: 'ವಾಲೆಟ್‌ಗಳು', en: 'Wallets' },
        { to: '/admin/audit', kn: 'ಆಡಿಟ್', en: 'Audit logs' },
      ],
    },
    {
      title: 'ವಿಷಯ · Content',
      items: [
        { to: '/admin/services', kn: 'ಸೇವೆಗಳು', en: 'Service catalogue' },
        { to: '/admin/announcements', kn: 'ಪ್ರಕಟಣೆಗಳು', en: 'Announcements' },
        { to: '/admin/committees', kn: 'ಸಮಿತಿಗಳು', en: 'Committees' },
        { to: '/admin/links', kn: 'ಕೊಂಡಿಗಳು', en: 'Government links' },
        { to: '/admin/documents', kn: 'ನಮೂನೆ / ಕರಡು', en: 'Application forms & drafts' },
        { to: '/admin/categories', kn: 'ವರ್ಗಗಳು', en: 'Categories' },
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

  return (
    <div className="min-h-screen bg-mist">
      <header className="masthead-flow text-white">
        <div className="flag-stripe" />
        <div className="container-content flex items-center gap-3 py-3">
          <Emblem size={34} />
          <span className="font-display font-semibold">ನಿರ್ವಾಹಕ ಕನ್ಸೋಲ್</span>
          <Link to="/admin/profile" className="ml-auto hidden text-sm text-navy-100 underline decoration-navy-400 underline-offset-4 hover:text-white sm:block" title="ನನ್ನ ಖಾತೆ · My account">{user?.fullName} · {user?.role}</Link>
          <Button variant="outlineLight" size="sm" className="ml-2"
            onClick={async () => { await logout(); navigate('/admin/login', { replace: true }); }}>ನಿರ್ಗಮನ</Button>
        </div>
        <div className="h-[3px] w-full bg-gold-500" />
      </header>
      <ServerVersionBanner />
      <div className="container-content grid grid-cols-[minmax(0,1fr)] gap-6 py-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          <SideNav groups={groups} label="Admin" />
        </aside>
        <main className="min-w-0"><PageTransition><PageSuspense><Outlet /></PageSuspense></PageTransition></main>
      </div>
    </div>
  );
}
