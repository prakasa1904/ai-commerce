import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useRouter } from '@tanstack/react-router';
import type { ProductCategory } from '../../domain/types/product';
import GridViewProduct from '../../presentation/components/molecules/GridViewProduct';
import AisleHeader from '../../presentation/components/atoms/AisleHeader';
import categoryMarks from '../../presentation/components/atoms/CategoryMark';
import { categoryCopy, categoryLabels } from '../product/productUtils';
interface CategoryDetailPageProps {
  categoryId: ProductCategory;
}
const CategoryDetailPage: React.FC<CategoryDetailPageProps> = ({ categoryId }) => {
  const router = useRouter();
  const Mark = categoryMarks[categoryId];
  return (
    <main className="flex-1">
      <section className="px-4 py-8 scroll-mt-24">
        <div className="mx-auto max-w-7xl">
          <AisleHeader title={categoryLabels[categoryId]} copy={categoryCopy[categoryId]}>
            <Mark />
          </AisleHeader>
          <Link
            to="/cat"
            search={{ q: '' }}
            className="mt-4 inline-flex items-center gap-1 text-xs font-black uppercase tracking-[0.15em] text-[#6B7280] hover:text-green transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All aisles
          </Link>
        </div>
      </section>
      <GridViewProduct
        activeCategory={categoryId}
        onCategoryChange={(category) => {
          if (category === 'all') {
            void router.navigate({ to: '/cat', search: { q: '' } });
          } else if (category !== categoryId) {
            void router.navigate({ to: '/cat/$categoryID', params: { categoryID: category } });
          }
        }}
      />
    </main>
  );
};
export default CategoryDetailPage;
