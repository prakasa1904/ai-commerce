import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { ProductCategory } from '../../../domain/types/product';
import { ALL_CATEGORIES, categoryLabels } from '../../../domain/types/product';
import categoryMarks from '../atoms/CategoryMark';
export type CategoryLink = ProductCategory | 'all';
interface CategoryCardProps {
  category: ProductCategory;
  active: boolean;
  onClick: (link: ProductCategory) => void;
}
const CategoryCard: React.FC<CategoryCardProps> = ({ category, active, onClick }) => {
  const Mark = categoryMarks[category];
  return (
    <button
      type="button"
      onClick={() => onClick(category)}
      aria-label={active ? `Browse ${categoryLabels[category]}, current aisle` : `Browse ${categoryLabels[category]}`}
      aria-pressed={active}
      className="group flex flex-col items-center gap-2 rounded-2xl border border-[#E4E7EB] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-green hover:shadow-md focus-visible:outline-2 focus-visible:outline-green focus-visible:outline-offset-2"
    >
      <span aria-hidden="true" className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${active ? 'bg-green text-white' : 'bg-[#F3F4F5] text-[#6B7280] group-hover:bg-[#ECFEF6] group-hover:text-green'}`}>
        <Mark />
      </span>
      <span className="text-sm font-semibold text-[#31353B] group-hover:text-green transition-colors">{categoryLabels[category]}</span>
      {active && <ArrowRight className="h-4 w-4 text-green" aria-hidden="true" />}
    </button>
  );
};
interface CategoryGridProps {
  onSelect: (link: CategoryLink) => void;
  active?: CategoryLink;
  showHeading?: boolean;
}
const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelect, active, showHeading = true }) => {
  const content = (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {ALL_CATEGORIES.map((category: ProductCategory) => (
        <CategoryCard key={category} category={category} active={active === category} onClick={(link: ProductCategory) => onSelect(link)} />
      ))}
    </div>
  );
  if (!showHeading) return content;
  return (
    <section id="categories" className="px-4 py-8 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-2xl font-black tracking-tight text-[#31353B]">What&apos;s in season today</h2>
        <p className="mt-1 text-sm text-[#9CA3AF]">Fresh stock from every aisle of the market.</p>
        <div className="mt-6">{content}</div>
      </div>
    </section>
  );
};
export default CategoryGrid;
