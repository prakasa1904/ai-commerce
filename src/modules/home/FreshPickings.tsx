import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import type { Product } from '../../domain/types/product';
import { useProducts } from '../../application/hooks/useProducts';
import { Alert, AlertTitle, AlertDescription } from '../../presentation/components/ui/alert';
import { Button } from '../../presentation/components/ui/button';
import ProductCard from '../../presentation/components/atoms/ProductCard';
import { ProductSkeletonCard } from '../../presentation/components/atoms/ProductSkeletons';
const PIKINGS_LIMIT = 8;
const shuffleProducts = (products: Product[]): Product[] => {
  const result = [...products];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};
const FreshPickings: React.FC = () => {
  const { data: products, isLoading, isError } = useProducts();
  const pickings = useMemo(
    () => (products ? shuffleProducts(products).slice(0, PIKINGS_LIMIT) : undefined),
    [products],
  );
  const grid = (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {pickings && pickings.length > 0
        ? pickings.map((product: Product) => <ProductCard key={product.id} product={product} />)
        : (
          <div className="col-span-full py-20 text-center">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#9CA3AF]">Fresh pickings</p>
            <h3 className="mt-3 text-2xl font-black text-[#31353B]">Nothing fresh right now</h3>
            <p className="mt-2 text-sm text-[#9CA3AF]">Check back tomorrow, or browse the full market below.</p>
          </div>
        )}
    </div>
  );
  const heading = (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-black tracking-tight text-[#31353B]">Fresh pickings</h2>
        <p className="mt-1 text-sm text-[#9CA3AF]">Rotates daily — a crate of in-season picks, restocked every morning.</p>
      </div>
      <Link to="/cat" search={{ q: '' }} className="shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-green hover:underline underline-offset-4">Browse all <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
    </div>
  );
  if (isLoading) {
    return (
      <section id="fresh-pickings" aria-label="Fresh pickings" className="px-4 py-8 scroll-mt-24">
        <div className="mx-auto max-w-7xl">
          {heading}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Array.from({ length: PIKINGS_LIMIT }).map((_: unknown, i: number) => (
              <ProductSkeletonCard key={i} />
            ))}
          </div>
        </div>
      </section>
    );
  }
  if (isError) {
    return (
      <section id="fresh-pickings" aria-label="Fresh pickings" className="px-4 py-8 scroll-mt-24">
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
    <section id="fresh-pickings" aria-label="Fresh pickings" className="px-4 py-8 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        {heading}
        <div className="mt-6">{grid}</div>
      </div>
    </section>
  );
};
export default FreshPickings;
