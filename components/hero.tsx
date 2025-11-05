"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24 md:flex-row md:items-center">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-brand-500">
              Spring / Summer 2024
            </span>
            <h1 className="mt-6 text-4xl font-semibold text-brand-900 sm:text-5xl md:text-6xl">
              Conscious clothing designed for luminous everyday living.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-brand-500">
              Discover elevated silhouettes crafted with regenerative materials and mindful
              production. From boardroom to barefoot, this is luxury you can live in.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/#collections"
                className="inline-flex items-center justify-center rounded-full bg-brand-700 px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
              >
                Shop New Arrivals
              </Link>
              <Link
                href="/#story"
                className="inline-flex items-center justify-center rounded-full border border-brand-200 px-8 py-3 text-sm font-semibold text-brand-700 transition hover:border-brand-300 hover:text-brand-900"
              >
                Explore The Process
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-8 text-sm text-brand-400">
              <div>
                <p className="font-semibold text-brand-600">Carbon Neutral</p>
                <p>Certified low-impact supply chain</p>
              </div>
              <div>
                <p className="font-semibold text-brand-600">Lifetime Care</p>
                <p>Complimentary repairs & rewear</p>
              </div>
            </div>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative flex-1"
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200"
              alt="Aura Threads collection"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute -left-16 bottom-12 hidden w-36 rounded-2xl border border-brand-100 bg-white/90 p-4 text-xs text-brand-500 shadow-card md:block">
            <p className="font-semibold text-brand-600">Signature Capsule</p>
            <p className="mt-2">
              Modular layering pieces that mix, match, and travel effortlessly.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
