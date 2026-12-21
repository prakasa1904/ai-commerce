import type { Product } from '../../domain/types/product';
import { unitOf } from './productUtils';
interface ProductInfoProps {
  product: Product;
}
const ProductInfo = ({ product }: ProductInfoProps) => {
  const hasDescription = product.description.trim().length > 0;
  return (
  <div className="min-w-0 flex flex-col gap-5 pr-0 lg:pr-6">
    {hasDescription ? (
      <blockquote className="rounded-xl border-l-4 border-green bg-[#F9FAFB] p-4 lg:p-5">
        <p className="text-base leading-relaxed text-[#4B5563]">
          {product.description.split(/\n\s*\n/).map((para, i) => (
            <span key={i}>{i > 0 ? <br /> : undefined}{para}</span>
          ))}
        </p>
      </blockquote>
    ) : (
      <p className="text-sm text-[#9CA3AF]">No description is available for this product yet.</p>
    )}
    <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 space-y-4">
      <div>
        <dt className="text-[0.65rem] font-black uppercase tracking-[0.18em] text-[#9CA3AF]">
          Price
        </dt>
        <dd className="mt-1 text-2xl font-black leading-none tabular-nums text-[#31353B]">
          Rp{product.price.toLocaleString('id-ID')}
        </dd>
      </div>
      <div>
        <dt className="text-[0.65rem] font-black uppercase tracking-[0.18em] text-[#9CA3AF]">
          Unit
        </dt>
        <dd className="mt-1 font-medium text-sm text-[#6B7280] tracking-wide tabular-nums">
          per {unitOf(product.description)}
        </dd>
      </div>
      <div>
        <dt className="text-[0.65rem] font-black uppercase tracking-[0.18em] text-[#9CA3AF]">
          Source
        </dt>
        <dd className="mt-1 font-semibold text-sm text-[#31353B]">Local farm</dd>
      </div>
    </dl>
  </div>
  );
};
export default ProductInfo;
