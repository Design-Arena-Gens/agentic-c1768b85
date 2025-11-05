"use client";

import clsx from "clsx";

type ColorSwatchProps = {
  colors: string[];
  selected?: string;
  onSelect: (color: string) => void;
};

const fallbackHex = [
  { name: "Soft Sand", hex: "#e9dcc7" },
  { name: "Luminous Ochre", hex: "#d7a24e" },
  { name: "Night Slate", hex: "#2f2f3a" },
  { name: "Storm Blue", hex: "#3f5876" },
  { name: "Cedar Green", hex: "#3f6240" },
  { name: "Midnight", hex: "#10121a" },
  { name: "Cloud", hex: "#f3f4f8" },
  { name: "Deep Olive", hex: "#4b5d3c" },
  { name: "Charcoal", hex: "#2d2d2d" },
  { name: "Graphite", hex: "#3b3b4f" },
  { name: "Cognac", hex: "#9c5a2e" },
  { name: "Stone", hex: "#d1c4b7" },
  { name: "Optic White", hex: "#fdfdfd" },
  { name: "Silver Sage", hex: "#c8d2bf" },
  { name: "Ink", hex: "#171b2f" },
  { name: "Glacier Blue", hex: "#8ea9c1" },
  { name: "Basalt Black", hex: "#141720" },
  { name: "Moonstone", hex: "#f5ecea" },
  { name: "Noir", hex: "#0f0f15" },
  { name: "Rose Dust", hex: "#dcb5af" },
  { name: "Indigo Rinse", hex: "#1f2b55" },
  { name: "Stone Wash", hex: "#8b9ab8" },
  { name: "Glacial Grey", hex: "#d6dce4" },
  { name: "Oat", hex: "#e4d6c5" },
  { name: "Olive Branch", hex: "#58613b" },
  { name: "Desert Clay", hex: "#c7a07b" }
];

function getColorHex(colorName: string) {
  const match = fallbackHex.find(
    (color) => color.name.toLowerCase() === colorName.toLowerCase()
  );
  return match?.hex ?? "#c7c7c7";
}

export function ColorSwatch({ colors, selected, onSelect }: ColorSwatchProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {colors.map((color) => (
        <button
          key={color}
          type="button"
          onClick={() => onSelect(color)}
          className={clsx(
            "flex h-12 w-12 items-center justify-center rounded-full border-2 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2",
            selected === color ? "border-brand-600" : "border-transparent"
          )}
          title={color}
        >
          <span
            className="block h-9 w-9 rounded-full border border-white shadow-inner"
            style={{ backgroundColor: getColorHex(color) }}
          />
        </button>
      ))}
    </div>
  );
}
