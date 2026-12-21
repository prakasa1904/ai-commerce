import React from 'react';
import type { ProductCategory } from '../../../domain/types/product';
import { ALL_CATEGORIES, categoryLabels } from '../../../domain/types/product';
import { Input } from '../ui/input';
import ViewToggle from '../atoms/ViewToggle';
import Pill from '../atoms/Pill';
type ProdView = 'grid' | 'list';
interface ProductToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  view: ProdView;
  onViewChange: (view: ProdView) => void;
  activeCategory: ProductCategory | 'all';
  onCategoryChange: (category: ProductCategory | 'all') => void;
}
const ProductToolbar: React.FC<ProductToolbarProps> = ({
  searchQuery, onSearchChange, view, onViewChange, activeCategory, onCategoryChange,
}) => (
  <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
      <Pill id="product-filter-all" label="All" active={activeCategory === 'all'} onClick={() => onCategoryChange('all')} />
      {ALL_CATEGORIES.map((cat: ProductCategory) => (
        <Pill key={cat} id={`product-filter-${cat}`} label={categoryLabels[cat]}
          active={activeCategory === cat} onClick={() => onCategoryChange(cat)} />
      ))}
    </div>
    <div className="flex w-full items-center gap-2 sm:w-auto">
      <label htmlFor="product-search" className="sr-only">Search products</label>
      <Input id="product-search" type="text" placeholder="Search tomatoes, rice, eggs…" value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full rounded-lg border-secondary bg-[#F9FAFB] text-sm focus-visible:ring-green" />
      <ViewToggle view={view} onChange={onViewChange} />
    </div>
  </div>
);
export default ProductToolbar;
