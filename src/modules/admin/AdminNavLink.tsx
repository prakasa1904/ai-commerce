import React from 'react';
import { Link } from '@tanstack/react-router';
import { LayoutGrid, Users, Store, Boxes } from 'lucide-react';

export type NavIconName = 'LayoutGrid' | 'Users' | 'Store' | 'Boxes';

export const NAV_ICONS: Record<NavIconName, React.ComponentType<{ className?: string }>> = {
  LayoutGrid,
  Users,
  Store,
  Boxes,
};

export type AdminNavGroup = 'overview' | 'manage';

export const GROUP_ORDER: AdminNavGroup[] = ['overview', 'manage'];

export const ADMIN_PAGES: { to: string; label: string; icon: NavIconName; group: AdminNavGroup }[] = [
  { to: '/admin', label: 'Dashboard', icon: 'LayoutGrid', group: 'overview' },
  { to: '/admin/users', label: 'Users', icon: 'Users', group: 'manage' },
  { to: '/admin/shops', label: 'Shops', icon: 'Store', group: 'manage' },
  { to: '/admin/products', label: 'Products', icon: 'Boxes', group: 'manage' },
];

export function isActive(to: string, pathname: string): boolean {
  if (to === '/admin') return pathname === '/admin';
  return pathname === to || pathname.startsWith(to + '/');
}

interface AdminNavLinkProps {
  to: string;
  label: string;
  icon: NavIconName;
  active: boolean;
  compact?: boolean;
}

function NavIcon({ name }: { name: NavIconName }) {
  const Lucide = NAV_ICONS[name];
  return <Lucide className="h-4 w-4" />;
}

export function AdminNavLink({ to, label, icon, active, compact = false }: AdminNavLinkProps) {
  if (compact) {
    return (
      <Link
        to={to}
        title={label}
        aria-label={label}
        className={`h-10 w-10 flex items-center justify-center rounded-xl transition-colors ${
          active ? 'bg-green/10 text-green' : 'text-[#6B7280] hover:bg-muted hover:text-[#31353B]'
        }`}
      >
        <NavIcon name={icon} />
      </Link>
    );
  }

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors border-l-3 shrink-0 ${
        active
          ? 'border-green bg-green/10 font-semibold text-green'
          : 'border-transparent text-[#31353B] hover:bg-muted'
      }`}
    >
      <span aria-hidden className="shrink-0">
        <NavIcon name={icon} />
      </span>
      <span>{label}</span>
    </Link>
  );
}
