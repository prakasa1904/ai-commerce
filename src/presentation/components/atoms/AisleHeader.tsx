import React from 'react';
const AisleHeader: React.FC<{ title: string; copy?: string; children?: React.ReactNode }> = ({ title, copy, children }) => (
  <div className="flex flex-wrap items-center justify-between gap-6">
    <div className="flex items-center gap-5">
      {children && <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E8F6E9] text-green" aria-hidden="true">{children}</span>}
      <div>
        <h1 className="text-2xl font-black tracking-tight text-[#31353B]">{title}</h1>
        {copy && <p className="mt-1 max-w-xl text-sm text-[#9CA3AF]">{copy}</p>}
      </div>
    </div>
  </div>
);
export default AisleHeader;
