import type { ProductCategory } from '../../domain/types/product';
import categoryMarks from '../../presentation/components/atoms/CategoryMark';
interface ProductGalleryProps {
  imageUrl: string;
  title: string;
  category: ProductCategory;
}
const ProductGallery = ({ imageUrl, title, category }: ProductGalleryProps) => {
  const Mark = categoryMarks[category];
  return (
    <figure className="hidden lg:block">
      <div className="sticky top-6">
        <div className="overflow-hidden rounded-xl border border-[#E4E7EB] bg-white shadow-sm">
          <img src={imageUrl} alt={title} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
          <div className="flex items-center justify-between border-t border-[#E4E7EB] bg-[#F9FAFB] px-3 py-2">
            <span className="flex items-center gap-1.5 text-xs font-medium text-[#6B7280]">
              <Mark className="h-3.5 w-3.5" />
              {title}
            </span>
            <span className="rounded-full bg-[#E8F6E9] px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.12em] text-green">Fresh</span>
          </div>
        </div>
      </div>
    </figure>
  );
};
export default ProductGallery;
