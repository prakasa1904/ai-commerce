import React, { useMemo } from 'react';
import { useRouter } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { useProducts } from '../../application/hooks/useProducts';
import GridViewCategory from '../../presentation/components/molecules/GridViewCategory';
import ProductCard from '../../presentation/components/atoms/ProductCard';
interface CategoryListPageProps {
  query: string;
}
const CategoryListPage: React.FC<CategoryListPageProps> = ({ query }) => {
  const router = useRouter();
  const { data: products } = useProducts();
  const featured = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? (products ?? []).filter((p) => p.title.toLowerCase().includes(q)) : (products ?? []);
    return list.slice(0, 8);
  }, [products, query]);
  return (
    <main className="flex-1">
      <section id="categories" className="px-4 py-8 scroll-mt-24">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-black tracking-tight text-[#31353B]">Shop by category</h1>
          <p className="mt-1 text-sm text-[#9CA3AF]">Everything fresh from the market, grouped by aisle.</p>
          <div className="mt-6">
            <GridViewCategory
              active="all"
              showHeading={false}
              onSelect={(link) => {
                if (link !== 'all') {
                  void router.navigate({ to: '/cat/$categoryID', params: { categoryID: link } });
                }
              }}
            />
          </div>
        </div>
      </section>
      <section id="featured" aria-label="Featured products" className="px-4 py-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-[#31353B]">
                {query.trim() ? `Search results for "${query.trim()}"` : 'Featured fresh'}
              </h2>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                {featured.length} items{query.trim() && products ? ` of ${products.length} in the market` : ''}
              </p>
            </div>
            {!query.trim() && (
              <Link to="/" className="shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-green hover:underline underline-offset-4">
                View the full market <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
          {featured.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="mt-6 py-16 text-center">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#9CA3AF]">No results</p>
              <h3 className="mt-3 text-2xl font-black text-[#31353B]">Nothing matches that search</h3>
              <p className="mt-2 text-sm text-[#9CA3AF]">Try a different word, or browse the categories above.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
export default CategoryListPage;
