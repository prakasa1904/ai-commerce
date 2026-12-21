import { Minus, Plus } from 'lucide-react';
interface QuantityStepperProps {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
  label?: string;
}
const QuantityStepper = ({ quantity, onDecrement, onIncrement, label }: QuantityStepperProps) => {
  const hiddenInputId = `qty-${label ?? ''}`;
  return (
    <div className="grid min-w-0 flex-1">
      {label && (
        <label htmlFor={hiddenInputId} className="text-[0.65rem] font-black uppercase tracking-[0.18em] text-[#9CA3AF]">
          {label}
        </label>
      )}
      <div className="mt-1.5 flex items-center rounded-lg border border-[#E4E7EB] bg-[#F9FAFB] px-1">
        <button
          type="button"
          aria-label="Decrease quantity"
          disabled={quantity <= 1}
          onClick={onDecrement}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-l-lg text-[#6B7280] transition-colors hover:bg-[#F3F4F5] disabled:pointer-events-none disabled:opacity-40"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span
          id={hiddenInputId}
          className="w-9 shrink-0 tabular-nums font-black text-lg text-[#31353B]"
          aria-live="polite"
        >
          {quantity}
        </span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={onIncrement}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-r-lg text-[#6B7280] transition-colors hover:bg-[#F3F4F5]"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
export default QuantityStepper;
