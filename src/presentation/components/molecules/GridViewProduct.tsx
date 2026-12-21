import React, { useState } from 'react';
import type { ProductCategory } from '../../../domain/types/product';
import { useProducts } from '../../../application/hooks/useProducts';
import { Alert, AlertTitle, AlertDescription } from '../ui/alert';
import { Button } from '../ui/button';
import ProductCard from '../atoms/ProductCard';
import { ProductSkeletonCard, ProductSkeletonRow } from '../atoms/ProductSkeletons';
import ProductList from './ProductList';
import ProductToolbar from './ProductToolbar';
type ProdView = 'grid' | 'list';
interface GridViewProductProps {
  activeCategory?: ProductCategory | 'all';
  onCategoryChange?: (category: ProductCategory | 'all') => void;
}
const SKELETON_COUNT = 8;
const GridViewProduct: React.FC<GridViewProductProps> = ({
  activeCategory = 'all',
  onCategoryChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState<ProdView>('grid');
  const [localCategory, setLocalCategory] = useState<ProductCategory | 'all'>(activeCategory);
  const { data: products, isLoading, isError } = useProducts();
  const currentCategory = localCategory;
  const handleCategoryChange = (category: ProductCategory | 'all') => {
    setLocalCategory(category);
    onCategoryChange?.(category);
  };
  const filteredProducts = products?.filter((p) => {
    const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
    return matchesCategory && p.title.toLowerCase().includes(searchQuery.toLowerCase());
  });
  const emptyMessage = (
    <div className="col-span-full py-20 text-center">
      <p className="text-sm font-black uppercase tracking-[0.2em] text-[#9CA3AF]">The aisle is empty</p>
      <h3 className="mt-3 text-2xl font-black text-[#31353B]">Nothing matches that search</h3>
      <p className="mt-2 text-sm text-[#9CA3AF]">Try a different word, category, or clear the filter above.</p>
    </div>
  );
  const toolbar = (
    <ProductToolbar
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      view={view}
      onViewChange={setView}
      activeCategory={currentCategory}
      onCategoryChange={handleCategoryChange}
    />
  );
  if (isLoading) {
    return (
      <section id="products" aria-label="All products" className="px-4 py-8 scroll-mt-24">
        {toolbar}
        <div className="mx-auto max-w-7xl">
          {view === 'grid' ? (
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                <ProductSkeletonCard key={i} />
              ))}
            </div>
          ) : (
            <ul className="mt-6 grid gap-4">
              {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                <ProductSkeletonRow key={i} />
              ))}
            </ul>
          )}
        </div>
      </section>
    );
  }
  if (isError) {
    return (
      <section id="products" aria-label="All products" className="px-4 py-8 scroll-mt-24">
        <div className="mx-auto max-w-7xl text-center py-20">
          <h2 className="text-2xl font-black tracking-tight text-[#31353B]">Something went wrong</h2>
          <Alert variant="destructive" className="max-w-md mx-auto mt-8 text-left">
            <AlertTitle>We could not reach the market.</AlertTitle>
            <AlertDescription className="pt-1">
              Please check your connection and try again.
              <Button className="mt-4 block w-fit" onClick={() => window.location.reload()}>Reload</Button>
            </AlertDescription>
          </Alert>
        </div>
      </section>
    );
  }
  return (
    <section id="products" aria-label="All products" className="px-4 py-8 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-2xl font-black tracking-tight text-[#31353B]">All products</h2>
          <p className="mt-1 text-sm text-[#9CA3AF]">{filteredProducts?.length ?? 0} items fresh from the market</p>
        </div>
        {toolbar}
        {filteredProducts?.length ? (
          view === 'grid' ? (
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredProducts.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <ProductList products={filteredProducts} />
          )
        ) : (
          emptyMessage
        )}
      </div>
    </section>
  );
};
export default GridViewProduct;
