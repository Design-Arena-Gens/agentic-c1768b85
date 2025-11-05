"use client";

import clsx from "clsx";

type SizeSelectorProps = {
  sizes: string[];
  selected?: string;
  onSelect: (size: string) => void;
};

export function SizeSelector({ sizes, selected, onSelect }: SizeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {sizes.map((size) => (
        <button
          key={size}
          type="button"
          onClick={() => onSelect(size)}
          className={clsx(
            "min-w-[3rem] rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-widest transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2",
            selected === size
              ? "border-brand-700 bg-brand-700 text-white"
              : "border-brand-200 text-brand-500 hover:border-brand-300 hover:text-brand-900"
          )}
        >
          {size}
        </button>
      ))}
    </div>
  );
}
