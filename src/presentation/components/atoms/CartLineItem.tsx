import React from 'react';
import { CircleX, Minus, Plus } from 'lucide-react';
import type { CartItem } from '../../../application/hooks/useCart';
import { formatPrice, unitOf } from '../../../modules/product/productUtils';
const CartLineItem: React.FC<{
  item: CartItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
}> = ({ item, onIncrement, onDecrement, onRemove }) => (
  <div className="flex items-center gap-3 py-3">
    <img src={item.product.imageUrl ?? '/img/product-placeholder.svg'}
      alt={item.product.title} loading="lazy"
      className="h-16 w-16 shrink-0 rounded-lg border border-[#E4E7EB] bg-[#F9FAFB] object-cover" />
    <div className="min-w-0 flex-1">
      <p className="line-clamp-1 font-semibold text-sm text-[#31353B]">{item.product.title}</p>
      <p className="mt-0.5 text-[0.65rem] font-black uppercase tracking-[0.14em] text-[#9CA3AF]">
        {formatPrice(item.product.price)} / {unitOf(item.product.description)}
      </p>
      <div className="mt-1.5 flex items-center gap-1">
        <button type="button" aria-label="Decrease quantity" disabled={item.quantity <= 1} onClick={onDecrement}
          className="grid h-8 w-8 place-items-center rounded border border-[#E4E7EB] text-[#9CA3AF] transition-colors hover:bg-[#F3F4F5] disabled:pointer-events-none disabled:opacity-40">
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-[1.5rem] shrink-0 tabular-nums text-center font-black text-base text-[#31353B]">{item.quantity}</span>
        <button type="button" aria-label="Increase quantity" onClick={onIncrement}
          className="grid h-8 w-8 place-items-center rounded border border-[#E4E7EB] text-[#9CA3AF] transition-colors hover:bg-[#F3F4F5]">
          <Plus className="h-3.5 w-3.5" />
        </button>
        <button type="button" aria-label="Remove item" onClick={onRemove}
          className="grid h-7 w-7 shrink-0 place-items-center text-[#9CA3AF] transition-colors hover:text-rose">
          <CircleX className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  </div>
);
export default CartLineItem;
