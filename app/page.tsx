"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { CategoryTabs } from "@/components/category-tabs";
import { FeatureBanner } from "@/components/feature-banner";

const highlightedStories = [
  {
    title: "The Capsule Edit",
    description:
      "A streamlined wardrobe built around three silhouettes and six intentional accessories.",
    image: "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1200"
  },
  {
    title: "Weaving With Light",
    description:
      "Meet the Barcelona artisans experimenting with plant dyes for radiant color spectrums.",
    image: "https://images.unsplash.com/photo-1530023367847-a683933f4177?q=80&w=1200"
  },
  {
    title: "Designing For Movement",
    description:
      "How we approach technical tailoring that supports fluid motion from transit to terrace.",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200"
  }
];

const clientCollection = [
  {
    quote:
      "“The quality is beyond anything I've worn—structured yet breathable. The blazer is my go-to for every meeting.”",
    author: "Priya Desai, Product Designer"
  },
  {
    quote:
      "“Finally, pieces that transition with me. I wear the Solstice trousers three times a week and they still look brand new.”",
    author: "Lauren Chen, Architect"
  },
  {
    quote:
      "“I appreciate the transparency. Knowing who made my clothes and how they were produced makes all the difference.”",
    author: "Julien Faure, Photographer"
  }
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return products;
    return products.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  const featuredProducts = products.filter((product) => product.featured);
  const essentials = products.filter((product) => product.category === "Essentials");

  return (
    <>
      <Hero />
      <section id="collections" className="bg-white py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-400">Curated Edit</p>
              <h2 className="mt-3 text-3xl font-semibold text-brand-900">Featured Capsules</h2>
              <p className="mt-3 max-w-xl text-sm text-brand-500">
                Elevated layers designed to mix and match. Discover the pieces our stylists are
                wearing on repeat this season.
              </p>
            </div>
            <CategoryTabs selected={selectedCategory} onSelect={setSelectedCategory} />
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section id="new-arrivals" className="bg-brand-50 py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 lg:flex-row">
          <div className="lg:w-1/2">
            <div className="sticky top-28 space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-brand-400">New Arrivals</p>
              <h2 className="text-3xl font-semibold text-brand-900">
                Tailored dressing, relaxed energy.
              </h2>
              <p className="text-sm text-brand-500">
                Reimagined classics crafted with cloud-soft textures, precise fits, and modular
                styling. Pair them with monochrome layers or experiment with luminous pastels—
                effortless sophistication is the foundation.
              </p>
              <Link
                href="/products/aurora-linen-blazer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-900"
              >
                View the full drop →
              </Link>
            </div>
          </div>
          <div className="grid flex-1 gap-6 sm:grid-cols-2">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group relative overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-card"
              >
                <div className="relative aspect-[3/4]">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 translate-y-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent p-6 text-white transition group-hover:translate-y-0">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">New</p>
                  <h3 className="mt-2 text-lg font-semibold">{product.name}</h3>
                  <p className="text-sm text-white/80">${product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FeatureBanner />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-400">Client Stories</p>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold text-brand-900">
              Designed for real lives, worn from sunrise meetings to after-hours rooftops.
            </h2>
            <div className="mt-10 space-y-12">
              {clientCollection.map((item) => (
                <blockquote
                  key={item.author}
                  className="rounded-3xl border border-brand-100 bg-brand-50/60 p-6 text-sm text-brand-600 shadow-sm"
                >
                  <p>{item.quote}</p>
                  <footer className="mt-4 text-xs uppercase tracking-[0.3em] text-brand-400">
                    {item.author}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-brand-100">
            <Image
              src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200"
              alt="Aurora Capsule Collection"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="journal" className="bg-brand-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-400">The Journal</p>
          <h2 className="mt-3 text-3xl font-semibold text-brand-900">Latest stories</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {highlightedStories.map((story) => (
              <article
                key={story.title}
                className="flex flex-col overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card"
              >
                <div className="relative aspect-video">
                  <Image src={story.image} alt={story.title} fill className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h3 className="text-lg font-semibold text-brand-900">{story.title}</h3>
                  <p className="text-sm text-brand-500">{story.description}</p>
                  <Link
                    href="/#journal"
                    className="mt-auto text-sm font-semibold text-brand-600 transition hover:text-brand-900"
                  >
                    Read Story →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-900">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-16 text-center text-brand-50 sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Join The Collective</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Be the first to know about limited capsules, styling sessions, and studio events.
            </h2>
          </div>
          <form className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="h-12 flex-1 rounded-full border border-brand-500/40 bg-white/10 px-6 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
            />
            <button
              type="submit"
              className="h-12 rounded-full bg-white px-8 text-sm font-semibold text-brand-900 transition hover:bg-brand-100"
            >
              Sign Up
            </button>
          </form>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-400">Everyday Essentials</p>
          <h2 className="mt-3 text-3xl font-semibold text-brand-900">
            Layerable foundations crafted to last.
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {essentials.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
