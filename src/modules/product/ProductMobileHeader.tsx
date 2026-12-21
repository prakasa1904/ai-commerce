import type { Product } from '../../domain/types/product';
import { categoryLabels } from './productUtils';
interface ProductMobileHeaderProps {
  product: Product;
}
const ProductMobileHeader = ({ product }: ProductMobileHeaderProps) => {
  const imageUrl = product.imageUrl ?? '/img/product-placeholder.svg';
  return (
    <header className="lg:hidden grid grid-cols-[1fr_4.5rem] items-center gap-4">
      <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#F9FAFB] border border-[#E4E7EB]">
        <img src={imageUrl} alt={product.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500" />
      </div>
      <div className="min-w-0 flex flex-1 flex-col gap-3">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9CA3AF]">{categoryLabels[product.category]}</p>
        <h1 className="text-xl font-black leading-tight text-[#31353B]">
          {product.title}
        </h1>
        <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#E8F6E9] px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.1em] text-green">
          Fresh today
        </span>
      </div>
    </header>
  );
};
export default ProductMobileHeader;
