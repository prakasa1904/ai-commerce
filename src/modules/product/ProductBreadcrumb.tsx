import { Link } from '@tanstack/react-router';
import { Home } from 'lucide-react';
import type { Product } from '../../domain/types/product';
import { categoryLabels } from './productUtils';
const crumb = 'text-[#9CA3AF] hover:text-[#31353B] transition-colors';
interface ProductBreadcrumbProps {
  product: Product;
}
const ProductBreadcrumb = ({ product }: ProductBreadcrumbProps) => (
  <nav aria-label="Breadcrumb" className="py-6 scroll-mt-24">
    <ol className="flex flex-wrap items-center gap-1 max-w-5xl">
      <li>
        <Link to="/" className={`flex items-center gap-1.5 ${crumb}`}>
          <Home className="h-3.5 w-3.5" aria-hidden="true" />
          Home
        </Link>
      </li>
      <li aria-hidden="true" className="text-[#D1D5DB]">/</li>
      <li>
        <Link to="/cat/$categoryID" params={{ categoryID: product.category }} className={crumb}>
          {categoryLabels[product.category]}
        </Link>
      </li>
      <li aria-hidden="true" className="text-[#D1D5DB]">/</li>
      <li aria-current="page" className="font-semibold text-[#31353B]">
        {product.title}
      </li>
    </ol>
  </nav>
);
export default ProductBreadcrumb;
