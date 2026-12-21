import { useReducer } from 'react';
import type { Product } from '../../domain/types/product';
import { useProducts } from '../../application/hooks/useProducts';
import { useCart } from '../../application/hooks/useCart';
import { useToast } from '../../application/providers/ToastProvider';
import ProductBreadcrumb from './ProductBreadcrumb';
import ProductGallery from './ProductGallery';
import ProductMobileHeader from './ProductMobileHeader';
import ProductMeta from './ProductMeta';
import ProductInfo from './ProductInfo';
import PurchaseCard from './PurchaseCard';
import MobilePurchaseBar from './MobilePurchaseBar';
import FarmGuaranteeSection from './FarmGuaranteeSection';
import RelatedProductsSection from './RelatedProductsSection';
import { FALLBACK_IMAGE_URL } from './productUtils';
interface ProductDetailProps {
  product: Product;
}
const RELATED_LIMIT = 4;
const quantityReducer = (state: number, delta: 1 | -1): number => Math.max(1, state + delta);
const ProductDetail = ({ product }: ProductDetailProps) => {
  const { add } = useCart();
  const { toast } = useToast();
  const [quantity, dispatchQuantity] = useReducer(quantityReducer, 1);
  const { data: products } = useProducts();
  const imageUrl = product.imageUrl ?? FALLBACK_IMAGE_URL;
  const total = quantity * product.price;
  const relatedProducts = products
    ?.filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, RELATED_LIMIT) ?? [];
  const handleDecrement = () => dispatchQuantity(-1);
  const handleIncrement = () => dispatchQuantity(1);
  const handleAddToCart = () => {
    add(product, quantity);
    toast({ variant: 'success', title: 'Added to cart', description: `${quantity} × ${product.title}` });
  };
  return (
    <div className="px-4 pb-24 motion-reduce:transition-none">
      <div className="mx-auto max-w-7xl">
        <ProductBreadcrumb product={product} />
        <main className="grid items-start gap-8 lg:gap-10 lg:grid-cols-[15rem_1fr] animate-in fade-in duration-500">
          <ProductGallery imageUrl={imageUrl} title={product.title} category={product.category} />
          <section className="flex min-w-0 flex-col gap-6 lg:gap-10">
            <ProductMobileHeader product={product} />
            <ProductMeta product={product} />
            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-6">
              <ProductInfo product={product} />
              <PurchaseCard
                product={product} quantity={quantity} total={total} onDecrement={handleDecrement} onIncrement={handleIncrement} onAddToCart={handleAddToCart}
              />
            </div>
            <FarmGuaranteeSection />
          </section>
        </main>
        <RelatedProductsSection products={relatedProducts} category={product.category} />
        <MobilePurchaseBar
          quantity={quantity} total={total} onDecrement={handleDecrement} onIncrement={handleIncrement} onAddToCart={handleAddToCart}
        />
      </div>
    </div>
  );
};
export default ProductDetail;
