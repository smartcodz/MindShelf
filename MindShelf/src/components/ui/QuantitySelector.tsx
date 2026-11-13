import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  value: number;
  max: number;
  min?: number;
  onChange: (value: number) => void;
  label?: string; // read aloud by screen readers
}

// A "- 1 +" control. It never lets the number leave the min..max range.
export function QuantitySelector({
  value,
  max,
  min = 1,
  onChange,
  label = "Quantity",
}: QuantitySelectorProps) {
  const canDecrease = value > min;
  const canIncrease = value < max;

  const buttonClasses =
    "flex h-11 w-11 items-center justify-center text-gray-700 transition-colors duration-150 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:text-gray-300 disabled:hover:bg-transparent";

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-lg border border-gray-300 bg-white"
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={!canDecrease}
        aria-label="Decrease quantity"
        className={`${buttonClasses} rounded-l-lg`}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>

      {/* <output> is announced politely when the number changes */}
      <output
        aria-live="polite"
        className="min-w-12 px-2 text-center text-base font-semibold text-gray-900"
      >
        {value}
      </output>

      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={!canIncrease}
        aria-label="Increase quantity"
        className={`${buttonClasses} rounded-r-lg`}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
