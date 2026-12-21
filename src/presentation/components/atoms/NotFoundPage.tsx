import React from 'react';
import { Leaf } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '../ui/button';
const NotFoundPage: React.FC = () => (
  <div className="px-4 py-20 text-center">
    <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F6E9] mx-auto text-green">
      <Leaf className="h-7 w-7" />
    </span>
    <p className="mt-8 text-sm font-black uppercase tracking-[0.3em] text-[#9CA3AF]">404 · Not in today&apos;s haul</p>
    <h1 className="mt-3 text-4xl font-black text-[#31353B]">That harvest hasn&apos;t arrived yet.</h1>
    <p className="mt-3 text-sm text-[#9CA3AF] max-w-md mx-auto">It&apos;s likely out of season or sold out — browse what&apos;s fresh below.</p>
    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
      <Link to="/cat" search={{ q: '' }}><Button className="bg-green text-white font-semibold hover:bg-green/90 px-6 py-3">Browse the market</Button></Link>
      <Link to="/" className="text-xs font-black uppercase tracking-[0.18em] text-[#6B7280] hover:text-green transition-colors">Back to the square</Link>
    </div>
  </div>
);
export default NotFoundPage;
