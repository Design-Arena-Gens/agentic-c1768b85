"use client";

import { Tab } from "@headlessui/react";
import clsx from "clsx";
import { categories } from "@/lib/products";

type CategoryTabsProps = {
  selected: string;
  onSelect: (category: string) => void;
};

export function CategoryTabs({ selected, onSelect }: CategoryTabsProps) {
  return (
    <Tab.Group selectedIndex={categories.findIndex((c) => c.id === selected)}>
      <Tab.List className="flex flex-wrap gap-3 rounded-full border border-brand-100 bg-white p-2">
        {categories.map((category) => (
          <Tab key={category.id} onClick={() => onSelect(category.id as string)}>
            {({ selected: isSelected }) => (
              <button
                type="button"
                className={clsx(
                  "rounded-full px-5 py-2 text-sm font-medium transition",
                  isSelected
                    ? "bg-brand-700 text-white shadow-card"
                    : "text-brand-500 hover:text-brand-900"
                )}
              >
                {category.label}
              </button>
            )}
          </Tab>
        ))}
      </Tab.List>
    </Tab.Group>
  );
}
