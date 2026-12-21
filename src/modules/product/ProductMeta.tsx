import { Badge } from '../../presentation/components/ui/badge';
import type { Product } from '../../domain/types/product';
interface ProductMetaProps {
  product: Product;
}
const ProductMeta = ({ product }: ProductMetaProps) => (
  <div className="hidden lg:flex flex-col gap-5">
    <div className="flex flex-wrap items-center gap-2">
      {product.wholesale && <Badge className="bg-[#E8F6E9] text-green border-green">Wholesale</Badge>}
      <span className="inline-flex items-center gap-1 text-[0.75rem] font-medium uppercase tracking-[0.12em] text-[#9CA3AF]">
        Harvested today · local farm
      </span>
    </div>
    <h1 className="text-3xl font-black leading-[1.1] tracking-tight text-[#31353B]">
      {product.title}
    </h1>
  </div>
);
export default ProductMeta;
