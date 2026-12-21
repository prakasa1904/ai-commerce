import { ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import type { Product, ProductCategory } from '../../domain/types/product';
import ProductCard from '../../presentation/components/atoms/ProductCard';
import { categoryLabels } from './productUtils';
interface RelatedProductsSectionProps {
  products: Product[];
  category: ProductCategory;
}
const RelatedProductsSection = ({ products, category }: RelatedProductsSectionProps) => {
  if (products.length === 0) {
    return null;
  }
  return (
    <section className="mt-16 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-[#31353B]">From the same field</h2>
            <p className="mt-1 text-sm text-[#9CA3AF]">
              More {categoryLabels[category].toLowerCase()} harvested today
            </p>
          </div>
          <Link
            to="/cat/$categoryID"
            params={{ categoryID: category }}
            className="shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-green hover:underline underline-offset-4"
          >
            Browse all {categoryLabels[category]} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
};
export default RelatedProductsSection;
