import React from 'react';
import { Link } from '@tanstack/react-router';
import LeafMark from './LeafMark';
const BrandWordmark: React.FC = () => (
  <Link to="/" className="flex items-center gap-2.5" aria-label="Farm Marketplace home">
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green text-white">
      <LeafMark />
    </span>
    <span className="text-xl font-black tracking-tight text-[#31353B]">
      Farm Marketplace
    </span>
  </Link>
);
export default BrandWordmark;
