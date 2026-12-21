import React, { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useRouter } from '@tanstack/react-router';
import { Search, ShoppingBasket } from 'lucide-react';
import BrandWordmark from './BrandWordmark';
import CategoryNav from '../molecules/CategoryNav';
import HeaderMobileMenu from '../molecules/HeaderMobileMenu';
import CartDrawer from '../molecules/CartDrawer';
import { Input } from '../ui/input';
import { useCart } from '../../../application/hooks/useCart';
import { useAuthContext } from '../../../application/providers/AuthProvider';
const Header: React.FC = () => {
  const router = useRouter();
  const { user, logout } = useAuthContext();
  const { count } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState('');
  const search = (value: string) => {
    void router.navigate({ to: '/cat', search: { q: value.trim() } });
  };
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm shadow-black/5 border-b border-[#E4E7EB]">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-4 py-2.5 md:gap-6">
        <div className="shrink-0">
          <BrandWordmark />
        </div>
        <div className="hidden flex-1 max-w-3xl md:block">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              search(query);
            }}
            className="relative"
          >
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Escape') setQuery(''); }}
              placeholder="Search fresh farm products…"
              className="h-11 w-full text-base pl-10 pr-10 border-secondary bg-muted/60"
            />
            <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6B7280] pointer-events-none" aria-hidden="true" />
            <button type="submit" aria-label="Search products" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#31353B]">
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>
          </form>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {user && (
            <button type="button" onClick={logout} className="hidden h-11 items-center justify-center rounded-md border border-secondary bg-white px-3 text-sm font-semibold text-[#31353B] shadow-sm hover:bg-secondary/50 md:inline-flex">
              Sign out
            </button>
          )}
          {!user && (
            <Link to="/login" className="hidden h-11 items-center justify-center rounded-md border border-secondary bg-white px-3 text-sm font-semibold text-[#31353B] shadow-sm hover:bg-secondary/50 md:inline-flex">
              Sign in
            </Link>
          )}
          <button
            type="button"
            aria-label={count === 0 ? 'Cart' : `Cart with ${count} items`}
            onClick={() => setCartOpen(true)}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#31353B] hover:bg-[#F3F4F5] transition-colors"
          >
            <ShoppingBasket className="h-5 w-5" aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 rounded-full bg-green px-1.5 py-0.5 text-[0.62rem] font-black text-white">
                {count}
              </span>
            )}
          </button>
        </div>
        <div className="ml-2 flex items-center md:hidden">
          <HeaderMobileMenu onCartOpenChange={setCartOpen} />
        </div>
      </div>
      <div className="mx-auto block w-full max-w-7xl px-4 md:hidden">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            search(query);
          }}
          className="relative"
        >
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Escape') setQuery(''); }}
            placeholder="Search fresh farm products…"
            className="h-11 w-full text-base pl-10 pr-10 border-secondary bg-muted/60"
          />
          <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6B7280] pointer-events-none" aria-hidden="true" />
          <button type="submit" aria-label="Search products" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#31353B]">
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>
        </form>
      </div>
      <CategoryNav />
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  );
};
export default Header;
