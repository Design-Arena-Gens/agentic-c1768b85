/* eslint-disable no-alert */
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ColorSwatch } from "@/components/ui/color-swatch";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { SizeSelector } from "@/components/ui/size-selector";
import { useCart } from "@/components/cart-context";
import type { Product } from "@/lib/products";

type AddToCartFormProps = {
  product: Product;
};

export function AddToCartForm({ product }: AddToCartFormProps) {
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [quantity, setQuantity] = useState<number>(1);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    addItem({
      product,
      chosenColor: selectedColor,
      chosenSize: selectedSize,
      quantity
    });
    window.alert(`${product.name} added to cart.`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-widest text-brand-400">Color</p>
        <ColorSwatch colors={product.colors} selected={selectedColor} onSelect={setSelectedColor} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-brand-400">Size</p>
        <SizeSelector sizes={product.sizes} selected={selectedSize} onSelect={setSelectedSize} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-brand-400">Quantity</p>
        <QuantitySelector
          quantity={quantity}
          onChange={setQuantity}
          max={Math.min(10, product.stock)}
        />
      </div>
      <motion.div whileTap={{ scale: 0.98 }}>
        <Button type="submit" className="w-full py-3 text-base">
          Add to Cart
        </Button>
      </motion.div>
      <div className="rounded-3xl border border-brand-100 bg-brand-50/60 p-4 text-xs text-brand-500">
        <p className="font-semibold uppercase tracking-[0.3em] text-brand-400">Shipping & Returns</p>
        <ul className="mt-3 grid gap-2">
          <li>Complimentary domestic shipping on orders over $250.</li>
          <li>Free exchanges and pre-paid returns within 30 days.</li>
          <li>Lifetime repairs on all tailoring & knitwear essentials.</li>
        </ul>
      </div>
    </form>
  );
}
