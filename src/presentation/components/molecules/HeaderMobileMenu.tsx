import React, { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Menu, ShoppingBasket, X } from 'lucide-react';
import { Drawer } from '../ui/drawer';
import { useAuthContext } from '../../../application/providers/AuthProvider';
import type { ProductCategory } from '../../../domain/types/product';
import { ALL_CATEGORIES, categoryLabels } from '../../../domain/types/product';
import { useCart } from '../../../application/hooks/useCart';
interface HeaderMobileMenuProps {
  onCartOpenChange: (open: boolean) => void;
}
const HeaderMobileMenu: React.FC<HeaderMobileMenuProps> = ({ onCartOpenChange }) => {
  const { user, logout } = useAuthContext();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 w-9 items-center justify-center rounded-md text-[#6B7280] hover:bg-[#F3F4F5] transition-colors"
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>
      <Drawer open={open} onOpenChange={setOpen} title="Menu" side="right">
        <nav id="mobile-menu" aria-label="Mobile" className="flex flex-col text-sm">
          <Link to="/cat" search={{ q: '' }} onClick={close} className="py-2.5 text-[#31353B] hover:text-green transition-colors font-medium">
            All products
          </Link>
          {ALL_CATEGORIES.map((category: ProductCategory) => (
            <Link key={category} to="/cat/$categoryID" params={{ categoryID: category }} onClick={close} className="py-2 text-[#6B7280] hover:text-[#31353B] transition-colors">
              {categoryLabels[category]}
            </Link>
          ))}
          {user && (
            <button type="button" onClick={() => { logout(); close(); }} className="mt-1 justify-self-start py-2 text-left text-[#6B7280] hover:text-[#31353B] transition-colors">
              Sign out
            </button>
          )}
          {!user && (
            <Link to="/login" onClick={close} className="mt-1 py-2 text-[#6B7280] hover:text-[#31353B] transition-colors">
              Sign in
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onCartOpenChange(true);
            }}
            aria-label={count === 0 ? 'Your cart' : `Your cart with ${count} items`}
            className="mt-3 flex items-center justify-between rounded-lg border border-[#E4E7EB] bg-[#F9FAFB] px-3 py-2.5 shadow-sm hover:bg-[#F3F4F5]"
          >
            <span className="flex items-center gap-2 text-[#31353B]">
              <ShoppingBasket className="h-4 w-4" aria-hidden="true" />
              Your cart
            </span>
            {count > 0 && (
              <span className="rounded-full bg-green px-1.5 py-0.5 text-[0.62rem] font-black text-white tabular-nums">
                {count}
              </span>
            )}
          </button>
        </nav>
      </Drawer>
    </>
  );
};
export default HeaderMobileMenu;
