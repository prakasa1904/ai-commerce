import React from 'react';
import { Plus } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import type { Product } from '../../../domain/types/product';
import { categoryLabels } from '../../../domain/types/product';
import { Badge } from '../ui/badge';
import { formatPrice } from '../../../infrastructure/format/price';
import { useCart } from '../../../application/hooks/useCart';
import { useToast } from '../../../application/providers/ToastProvider';
const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const cart = useCart();
  const { toast } = useToast();
  const imageUrl = product.imageUrl ?? '/img/product-placeholder.svg';
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#E4E7EB] bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <Link to="/det/$categoryID/$productID" params={{ categoryID: product.category, productID: product.id.toString() }} aria-label={`View ${product.title}`} className="block aspect-square w-full bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-green focus-visible:outline-offset-2">
        <img src={imageUrl} alt={product.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <Link to="/det/$categoryID/$productID" params={{ categoryID: product.category, productID: product.id.toString() }} className="line-clamp-2 text-sm font-semibold text-[#31353B] leading-snug hover:text-green transition-colors focus-visible:outline-2 focus-visible:outline-green focus-visible:outline-offset-2">
          {product.title}
        </Link>
        <div className="mt-1 flex min-w-0 items-center justify-between gap-2">
          <span className="min-w-0 truncate text-xs text-[#9CA3AF] tabular-heads">{categoryLabels[product.category]}</span>
          {product.wholesale && (
            <Badge className="shrink-0 rounded-full border px-1.5 py-0.5 text-[10px] font-semibold normal-case tracking-normal bg-[#E8F6E9] text-green">
              Wholesale
            </Badge>
          )}
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <span className="text-base font-black tabular-nums text-[#31353B]">{formatPrice(product.price)}</span>
          <button
            type="button"
            aria-label={`Add ${product.title} to cart`}
            onClick={() => { cart.add(product, 1); toast({ title: `${product.title} added to your cart!`, variant: 'success' }); }}
            className="flex h-7 shrink-0 items-center gap-1 rounded-md border border-[#E4E7EB] bg-white px-2 text-xs font-semibold text-[#6B7280] hover:border-green hover:text-green hover:bg-[#E8F6E9] transition-colors"
          >
            <Plus className="h-3 w-3" aria-hidden="true" />
            Cart
          </button>
        </div>
      </div>
    </div>
  );
};
export default ProductCard;
