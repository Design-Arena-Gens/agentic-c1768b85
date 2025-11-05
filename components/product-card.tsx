"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-sm transition hover:shadow-card"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        {product.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-600">
            Featured
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-brand-900">{product.name}</h3>
            <p className="text-sm uppercase tracking-widest text-brand-400">{product.category}</p>
          </div>
          <p className="text-sm font-semibold text-brand-700">${product.price}</p>
        </div>
        <p className="text-sm text-brand-500 line-clamp-3">{product.description}</p>
        <div className="mt-auto">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition group-hover:text-brand-900"
          >
            View Details →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
