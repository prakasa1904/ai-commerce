import React from 'react';
import { Link } from '@tanstack/react-router';
import type { ProductCategory } from '../../domain/types/product';
import { ALL_CATEGORIES, categoryLabels } from '../../domain/types/product';
import categoryMarks from '../../presentation/components/atoms/CategoryMark';
const CategoryTiles: React.FC = () => {
  const Mark = categoryMarks;
  return (
    <section aria-label="Categories" className="overflow-hidden px-4 py-4 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-sm font-black uppercase tracking-[0.22em] text-[#9CA3AF]">Shop by category</h2>
        </div>
        <ul className="mt-4 flex items-stretch gap-3 overflow-x-auto pb-2 scrollbar-hide px-2">
          {ALL_CATEGORIES.map((category: ProductCategory) => {
            const Icon = Mark[category];
            return (
              <li key={category} className="shrink-0">
                <Link
                  to="/cat/$categoryID"
                  params={{ categoryID: category }}
                  className="flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-full border border-[#E4E7EB] bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-green hover:shadow-md focus-visible:outline-2 focus-visible:outline-green focus-visible:outline-offset-2"
                >
                  <Icon className="h-6 w-6 text-green" />
                  <span className="text-[11px] font-semibold text-[#6B7280]">{categoryLabels[category]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
export default CategoryTiles;
