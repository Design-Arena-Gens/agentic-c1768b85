import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { AddToCartForm } from "@/components/product-detail/add-to-cart-form";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = products.find((item) => item.slug === params.slug);
  if (!product) {
    return {
      title: "Aura Threads - Product",
      description: "Discover elevated essentials at Aura Threads."
    };
  }
  return {
    title: `${product.name} | Aura Threads`,
    description: product.description
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((item) => item.slug === params.slug);

  if (!product) {
    notFound();
  }

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <div className="bg-white pb-20 pt-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="grid gap-4 md:grid-cols-2">
          {product.images.map((image) => (
            <div key={image} className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={image} alt={product.name} fill className="object-cover" />
            </div>
          ))}
        </div>
        <div className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brand-400">
              {product.category}
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-brand-900">{product.name}</h1>
            <p className="mt-4 text-sm text-brand-500">{product.description}</p>
            <p className="mt-6 text-lg font-semibold text-brand-900">${product.price}</p>
          </div>
          <AddToCartForm product={product} />
          <div className="grid gap-6 border-t border-brand-100 pt-8 text-sm text-brand-500">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
                Highlights
              </p>
              <ul className="mt-3 grid gap-2">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-500" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
                Materials
              </p>
              <p className="mt-3">{product.materials}</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
                Care
              </p>
              <p className="mt-3">{product.care}</p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto mt-16 max-w-6xl px-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-400">
                You Might Also Love
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-brand-900">Complements</h2>
            </div>
            <Button variant="ghost" href="/#collections">
              Explore all products →
            </Button>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {related.map((item) => (
              <div key={item.id} className="flex flex-col gap-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                  <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-widest text-brand-400">{item.category}</p>
                  <p className="text-lg font-semibold text-brand-900">{item.name}</p>
                  <p className="text-sm text-brand-500">${item.price}</p>
                </div>
                <Button variant="secondary" href={`/products/${item.slug}`}>
                  View
                </Button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
