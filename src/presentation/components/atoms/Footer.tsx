import React from 'react';
import { Link } from '@tanstack/react-router';
import type { ProductCategory } from '../../../domain/types/product';
import { ALL_CATEGORIES, categoryLabels } from '../../../domain/types/product';
import LeafMark from './LeafMark';
const footerLink = 'text-sm text-[#6B7280] hover:text-[#31353B] transition-colors';
const Footer: React.FC = () => (
  <footer className="bg-[#F3F4F5] border-t border-[#E4E7EB]">
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        <div className="sm:col-span-2">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Farm Marketplace home">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green text-white">
              <LeafMark />
            </span>
            <span className="text-base font-black tracking-tight text-[#31353B]">Farm Marketplace</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#9CA3AF]">
            Fresh local produce from the farmers who grow it, delivered the same day you order.
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-[#9CA3AF]">Shop</h3>
          <ul className="space-y-2">
            {ALL_CATEGORIES.map((category: ProductCategory) => (
              <li key={category}>
                <Link to="/cat/$categoryID" params={{ categoryID: category }} className={footerLink}>
                  {categoryLabels[category]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-[#9CA3AF]">Support</h3>
          <ul className="space-y-2">
            <li><span className={footerLink}>Help center</span></li>
            <li><span className={footerLink}>Delivery &amp; shipping</span></li>
            <li><span className={footerLink}>Returns &amp; refunds</span></li>
            <li><span className={footerLink}>Contact us</span></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-[#9CA3AF]">Company</h3>
          <ul className="space-y-2">
            <li><Link to="/" className={footerLink}>About us</Link></li>
            <li><Link to="/" className={footerLink}>Sustainability</Link></li>
            <li><Link to="/" className={footerLink}>Careers</Link></li>
            <li><Link to="/" className={footerLink}>Press</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-10 flex flex-col items-start gap-2 border-t border-[#E4E7EB] pt-6 text-xs text-[#9CA3AF] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Farm Marketplace. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <span>Terms</span>
          <span>Privacy</span>
          <span>Farm-fresh guarantee</span>
        </div>
      </div>
    </div>
  </footer>
);
export default Footer;
