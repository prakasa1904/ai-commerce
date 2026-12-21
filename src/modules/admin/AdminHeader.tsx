import React from 'react';
import { useLocation, useRouter } from '@tanstack/react-router';
import { useAuthContext } from '../../application/providers/AuthProvider';
import { Button } from '../../presentation/components/ui/button';
import { Menu, X } from 'lucide-react';
import BrandWordmark from '../../presentation/components/atoms/BrandWordmark';

const PAGE_TITLES: Record<string, string> = {
  '/admin': 'Overview',
  '/admin/users': 'Users',
  '/admin/shops': 'Shops',
  '/admin/products': 'Products',
};

function pageTitle(pathname: string): string {
  if (pathname.startsWith('/admin/shops/')) return 'Shop';
  return PAGE_TITLES[pathname] ?? 'Overview';
}

interface AdminHeaderProps {
  mobileOpen: boolean;
  onToggleMobile: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ mobileOpen, onToggleMobile }) => {
  const { user, isAdmin, logout } = useAuthContext();
  const router = useRouter();
  const { pathname } = useLocation();

  const signOut = () => {
    logout();
    void router.navigate({ to: '/' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E4E7EB]">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4">
        <div className="flex shrink-0 items-center gap-3 min-w-0">
          <BrandWordmark />
          <span className="shrink-0 text-[0.62rem] font-black uppercase tracking-[0.25em] text-[#9CA3AF]">Admin</span>
        </div>

        <h1 className="hidden md:block flex-1 text-center text-sm font-bold text-[#31353B]">{pageTitle(pathname)}</h1>

        <div className="hidden md:flex items-center gap-3">
          {isAdmin && (
            <span className="rounded-md bg-muted text-[0.62rem] font-black uppercase tracking-[0.2em] text-[#6B7280] px-2 py-0.5">
              Platform admin
            </span>
          )}
          {user && (
            <span className="text-xs text-[#6B7280]">{user.username} · {user.role}</span>
          )}
          <Button variant="secondary" size="sm" className="text-sm" onClick={signOut}>
            Sign out
          </Button>
        </div>

        <Button
         variant="ghost"
         size="icon"
          className="md:hidden text-[#6B7280] hover:bg-muted hover:text-[#31353B]"
         aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
         onClick={onToggleMobile}
       >
         {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
       </Button>
      </div>
    </header>
  );
};
