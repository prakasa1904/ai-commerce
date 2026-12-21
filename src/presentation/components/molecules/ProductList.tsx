import React from 'react';
import { Plus } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import type { Product } from '../../../domain/types/product';
import { formatPrice } from '../../../infrastructure/format/price';
import { useCart } from '../../../application/hooks/useCart';
import { useToast } from '../../../application/providers/ToastProvider';
const ProductRow: React.FC<{ product: Product }> = ({ product }) => {
  const cart = useCart();
  const { toast } = useToast();
  const imageUrl = product.imageUrl ?? '/img/product-placeholder.svg';
  return (
    <li className="group flex flex-col gap-4 rounded-lg border border-[#E4E7EB] bg-white p-4 sm:flex-row sm:items-center">
      <Link to="/det/$categoryID/$productID" params={{ categoryID: product.category, productID: product.id.toString() }} aria-label={`View ${product.title}`} className="shrink-0 h-40 w-40 overflow-hidden rounded-lg bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-green focus-visible:outline-offset-2">
        <img src={imageUrl} alt={product.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </Link>
      <div className="min-w-0 flex-1">
        <Link to="/det/$categoryID/$productID" params={{ categoryID: product.category, productID: product.id.toString() }} className="text-base font-semibold text-[#31353B] hover:text-green transition-colors leading-snug focus-visible:outline-2 focus-visible:outline-green focus-visible:outline-offset-2">
          {product.title}
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-[#9CA3AF]">{product.description}</p>
      </div>
      <div className="shrink-0">
        <span className="block text-base font-black tabular-nums text-[#31353B]">{formatPrice(product.price)}</span>
        <button
          type="button"
          aria-label={`Add ${product.title} to cart`}
          onClick={() => { cart.add(product, 1); toast({ title: `${product.title} added to your cart!`, variant: 'success' }); }}
          className="mt-3 flex h-9 items-center gap-1 rounded-md border border-[#E4E7EB] bg-white px-3 text-sm font-semibold text-[#6B7280] hover:border-green hover:text-green hover:bg-[#E8F6E9] transition-colors"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Cart
        </button>
      </div>
    </li>
  );
};
const ProductList: React.FC<{ products: Product[] }> = ({ products }) => (
  <ul className="grid gap-4">
    {products.map((p) => (
      <ProductRow key={p.id} product={p} />
    ))}
  </ul>
);
export default ProductList;
