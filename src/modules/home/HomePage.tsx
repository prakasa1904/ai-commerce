import React from 'react';
import PromoCarousel from './PromoCarousel';
import CategoryTiles from './CategoryTiles';
import FreshPickings from './FreshPickings';
import GridViewProduct from '../../presentation/components/molecules/GridViewProduct';
import SubscriptionBand from './SubscriptionBand';
const HomePage: React.FC = () => (
  <main className="flex-1">
    <PromoCarousel />
    <CategoryTiles />
    <FreshPickings />
    <GridViewProduct />
    <SubscriptionBand />
  </main>
);
export default HomePage;
