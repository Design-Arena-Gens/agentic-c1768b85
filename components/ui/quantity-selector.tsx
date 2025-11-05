"use client";

type QuantitySelectorProps = {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
};

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 10
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center rounded-full border border-brand-200 bg-white px-3 py-1 text-sm">
      <button
        type="button"
        className="px-3 py-2 text-lg font-semibold text-brand-500 transition hover:text-brand-900"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="w-8 text-center text-sm font-semibold text-brand-800">{quantity}</span>
      <button
        type="button"
        className="px-3 py-2 text-lg font-semibold text-brand-500 transition hover:text-brand-900"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
