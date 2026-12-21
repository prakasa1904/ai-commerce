import React from 'react';
interface PillProps {
  label: string;
  active: boolean;
  onClick: () => void;
  id?: string;
}
const Pill: React.FC<PillProps> = ({ label, active, onClick, id }) => (
  <button
    id={id}
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-green focus-visible:outline-offset-2 ${active ? 'bg-green text-white shadow-sm' : 'bg-[#F3F4F5] text-[#6B7280] hover:text-[#31353B] hover:border-[#E4E7EB] hover:border'}`}
  >
    {label}
  </button>
);
export default Pill;
