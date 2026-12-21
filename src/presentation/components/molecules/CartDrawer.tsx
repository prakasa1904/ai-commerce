import React from 'react';
import { Dialog } from '../ui/dialog';
import { Button } from '../ui/button';
import { useToast } from '../../../application/providers/ToastProvider';
import { useRouter } from '@tanstack/react-router';
import { useCart } from '../../../application/hooks/useCart';
import { formatPrice } from '../../../modules/product/productUtils';
import CartLineItem from '../atoms/CartLineItem';
const CartDrawer: React.FC<{ open: boolean; onOpenChange: (open: boolean) => void }> = ({ open, onOpenChange }) => {
  const { items, total, setQuantity, remove, clear } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const handleCheckout = () => {
    toast({ title: 'Coming to the market shortly', variant: 'default' });
    onOpenChange(false);
    void router.navigate({ to: '/cat', search: { q: '' }, hash: 'products' });
  };
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Your cart"
      className="sm:max-w-md mx-4 w-full top-20 rounded-2xl border border-[#E4E7EB] bg-white shadow-lg max-h-[80vh]"
    >
      {items.length === 0 ? (
        <p className="py-10 text-center text-sm text-[#9CA3AF]">Your cart is empty — go fill it from the market.</p>
      ) : (
        <>
          <div className="max-h-60 overflow-y-auto">
            <ol className="divide-y divide-[#F3F4F5]">
              {items.map((item) => (
                <li key={item.product.id}>
                  <CartLineItem
                    item={item}
                    onIncrement={() => setQuantity(item.product.id, item.quantity + 1)}
                    onDecrement={() => setQuantity(item.product.id, item.quantity - 1)}
                    onRemove={() => remove(item.product.id)}
                  />
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-[#F3F4F5] pt-3">
            <span className="text-sm font-semibold text-[#9CA3AF]">Total</span>
            <span className="text-xl font-black tabular-nums text-[#31353B]">{formatPrice(total)}</span>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <Button type="button" variant="outline" size="sm" onClick={clear}>
              Clear all
            </Button>
            <Button
              type="button"
              className="flex-1 bg-green text-white font-semibold hover:bg-green/90 shadow-sm"
              onClick={handleCheckout}
            >
              Continue to checkout
            </Button>
          </div>
        </>
      )}
    </Dialog>
  );
};
export default CartDrawer;
