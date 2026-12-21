import React from 'react';
import { Skeleton, SkeletonImage, SkeletonText } from '../ui/skeleton';
export const ProductSkeletonCard: React.FC = () => (
  <div className="flex h-full flex-col overflow-hidden rounded-lg border border-[#E4E7EB] bg-white">
    <SkeletonImage className="aspect-square w-full bg-[#F9FAFB]" />
    <div className="flex flex-1 flex-col gap-1 p-3">
      <SkeletonText className="h-4 w-3/4" />
      <SkeletonText className="h-3 w-1/2" />
      <div className="mt-auto flex items-end justify-between pt-2">
        <SkeletonText className="h-5 w-16" />
        <Skeleton className="h-7 w-12 rounded-md" />
      </div>
    </div>
  </div>
);
export const ProductSkeletonRow: React.FC = () => (
  <li className="flex flex-col gap-4 rounded-lg border border-[#E4E7EB] bg-white p-4 sm:flex-row sm:items-center">
    <SkeletonImage className="h-40 w-40 shrink-0 rounded-lg bg-[#F9FAFB]" />
    <div className="flex flex-1 flex-col gap-2">
      <SkeletonText className="h-5 w-1/2" />
      <SkeletonText className="h-3.5 w-full" />
      <SkeletonText className="h-3.5 w-2/3" />
    </div>
    <Skeleton className="h-10 w-36 shrink-0 rounded-lg" />
  </li>
);
