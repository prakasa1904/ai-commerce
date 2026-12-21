import React from 'react';
import { Link } from '@tanstack/react-router';
import type { ProductCategory } from '../../../domain/types/product';
import { ALL_CATEGORIES, categoryLabels } from '../../../domain/types/product';
const CategoryNav: React.FC = () => (
  <nav aria-label="Categories" className="overflow-x-auto scrollbar-hide border-b border-[#F3F4F5] bg-white text-sm">
    <ul className="mx-auto flex min-w-max max-w-7xl items-center gap-2 px-4 py-2.5">
      <li>
        <Link to="/cat" search={{ q: '' }} className="inline-flex items-center gap-1 px-3 py-1 rounded-md font-medium text-[#31353B] hover:bg-[#F3F4F5] transition-colors">
          All
        </Link>
      </li>
      {ALL_CATEGORIES.map((category: ProductCategory) => (
        <li key={category}>
          <Link to="/cat/$categoryID" params={{ categoryID: category }} className="inline-flex items-center gap-1 px-3 py-1 rounded-md text-[#6B7280] hover:text-[#31353B] transition-colors">
            {categoryLabels[category]}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);
export default CategoryNav;
