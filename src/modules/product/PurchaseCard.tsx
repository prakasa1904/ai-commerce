import type { Product } from '../../domain/types/product';
import { formatPrice, unitOf } from './productUtils';
import QuantityStepper from './QuantityStepper';
interface PurchaseCardProps {
  product: Product;
  quantity: number;
  total: number;
  onDecrement: () => void;
  onIncrement: () => void;
  onAddToCart: () => void;
}
const PurchaseCard = ({ product, quantity, total, onDecrement, onIncrement, onAddToCart }: PurchaseCardProps) => (
  <div className="lg:sticky lg:top-6 w-full lg:w-[20rem]">
    <div className="rounded-xl border border-[#E4E7EB] bg-white p-5 shadow-sm lg:p-6">
      <p className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-[#9CA3AF]">Summary</p>
      <p className="mt-1 text-3xl font-black tabular-nums text-[#31353B] leading-none">{formatPrice(product.price)}</p>
      <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
        per {unitOf(product.description)} · harvested today
      </p>
      {product.wholesale && (
        <p className="mt-3 inline-flex items-center rounded-full bg-[#E8F6E9] px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.1em] text-green">Wholesale lot</p>
      )}
      <div className="mt-5 flex w-full flex-col gap-4">
        <QuantityStepper
          quantity={quantity}
          label="Quantity"
          onDecrement={onDecrement}
          onIncrement={onIncrement}
        />
        <div className="flex w-full items-center justify-between border-t border-[#E4E7EB] pt-3">
          <p className="text-[0.65rem] font-black uppercase tracking-[0.18em] text-[#9CA3AF]">Total (Rp)</p>
          <p className="shrink-0 text-2xl font-black tabular-nums text-[#31353B]">{formatPrice(total)}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onAddToCart}
        className="mt-5 w-full rounded-lg bg-green px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green/90 transition-colors"
      >
        Add to cart
      </button>
      <p className="mt-4 text-center text-[11px] leading-5 text-[#9CA3AF]">
        Free delivery · picked to order · farm-fresh guarantee
      </p>
    </div>
  </div>
);
export default PurchaseCard;
