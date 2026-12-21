import { ShoppingBasket } from 'lucide-react';
import { formatPrice } from './productUtils';
import QuantityStepper from './QuantityStepper';
import { useCart } from '../../application/hooks/useCart';
interface MobilePurchaseBarProps {
  quantity: number;
  total: number;
  onDecrement: () => void;
  onIncrement: () => void;
  onAddToCart: () => void;
}
const MobilePurchaseBar = ({
  quantity,
  total,
  onDecrement,
  onIncrement,
  onAddToCart,
}: MobilePurchaseBarProps) => {
  const { count } = useCart();
  return (
    <aside
      className="lg:hidden fixed inset-x-0 bottom-0 bg-white/95 border-t border-[#E4E7EB] backdrop-blur z-[45] px-4 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]"
      aria-label="Purchase actions"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-4">
          <span
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F4F5] text-[#31353B]"
            aria-label="Cart summary"
          >
            <ShoppingBasket className="h-4.5 w-4.5" aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 rounded-full bg-green px-1.5 py-0.5 text-[0.62rem] font-black text-white">
                {count}
              </span>
            )}
          </span>
          <button
            type="button"
            onClick={onAddToCart}
            className="h-11 min-w-[9rem] px-5 bg-green text-white text-sm font-semibold tracking-wide transition-colors rounded-lg hover:bg-green/90"
          >
            Add to cart
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between gap-4">
          <QuantityStepper quantity={quantity} onDecrement={onDecrement} onIncrement={onIncrement} />
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-semibold text-[#9CA3AF]">Total</span>
            <span className="text-xl font-black tabular-nums text-[#31353B]">{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
export default MobilePurchaseBar;
