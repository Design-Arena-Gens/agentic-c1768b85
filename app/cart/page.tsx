"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { useCart } from "@/components/cart-context";

export default function CartPage() {
  const { state, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  const shipping = useMemo(() => (subtotal > 250 ? 0 : 18), [subtotal]);
  const taxes = useMemo(() => subtotal * 0.07, [subtotal]);
  const total = subtotal + shipping + taxes;

  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-400">Your Cart</p>
            <h1 className="mt-3 text-3xl font-semibold text-brand-900">
              {state.items.length === 0 ? "Your cart is empty" : "Review your selections"}
            </h1>
            <p className="mt-2 text-sm text-brand-500">
              {state.items.length === 0
                ? "Discover something beautiful and return when you are ready."
                : "Complete your order to secure these limited pieces."}
            </p>
          </div>
          {state.items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-sm font-semibold text-brand-500 transition hover:text-brand-900"
            >
              Clear Cart
            </button>
          )}
        </div>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-8">
            {state.items.length === 0 ? (
              <div className="rounded-3xl border border-brand-100 bg-brand-50/60 p-10 text-center">
                <p className="text-lg font-semibold text-brand-700">
                  Your wardrobe awaits its next signature piece.
                </p>
                <p className="mt-3 text-sm text-brand-500">
                  Explore new arrivals and find the layers that speak to you.
                </p>
                <Button href="/#collections" className="mt-6">
                  Continue Shopping
                </Button>
              </div>
            ) : (
              state.items.map((item) => (
                <div
                  key={`${item.product.id}-${item.chosenColor}-${item.chosenSize}`}
                  className="grid gap-6 rounded-3xl border border-brand-100 bg-white p-6 shadow-sm sm:grid-cols-[160px_1fr]"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-4 text-sm text-brand-600">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-brand-400">
                          {item.product.category}
                        </p>
                        <h2 className="mt-2 text-lg font-semibold text-brand-900">
                          {item.product.name}
                        </h2>
                        <p className="mt-2 text-brand-500">Color: {item.chosenColor}</p>
                        <p className="text-brand-500">Size: {item.chosenSize}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeItem({
                            productId: item.product.id,
                            chosenColor: item.chosenColor,
                            chosenSize: item.chosenSize
                          })
                        }
                        className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400 transition hover:text-brand-700"
                      >
                        Remove
                      </button>
                    </div>
                    <QuantitySelector
                      quantity={item.quantity}
                      onChange={(quantity) =>
                        updateQuantity({
                          productId: item.product.id,
                          chosenColor: item.chosenColor,
                          chosenSize: item.chosenSize,
                          quantity
                        })
                      }
                      max={Math.min(10, item.product.stock)}
                    />
                    <p className="text-sm font-semibold text-brand-900">
                      ${item.product.price * item.quantity}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
          <aside className="space-y-6 rounded-3xl border border-brand-100 bg-brand-50/60 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-400">
              Order Summary
            </p>
            <div className="space-y-3 text-sm text-brand-600">
              <SummaryRow label="Subtotal" value={subtotal} />
              <SummaryRow label="Estimated Shipping" value={shipping} />
              <SummaryRow label="Estimated Taxes" value={taxes} />
              <div className="flex items-center justify-between border-t border-brand-100 pt-3 text-base font-semibold text-brand-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-brand-400">
                Shipping is complimentary on orders over $250. Duties & import taxes calculated at
                checkout based on destination.
              </p>
            </div>
            <Button className="w-full py-3 text-base" disabled={state.items.length === 0}>
              Proceed to Checkout
            </Button>
            <div className="rounded-2xl border border-brand-100 bg-white p-4 text-xs text-brand-500">
              <p className="font-semibold uppercase tracking-[0.3em] text-brand-400">
                Need assistance?
              </p>
              <p className="mt-2">
                Chat with our stylists at{" "}
                <Link href="mailto:care@aurathreads.com" className="text-brand-600">
                  care@aurathreads.com
                </Link>
                {" "}for sizing guidance and capsule recommendations.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between">
      <span>{label}</span>
      <span>${value.toFixed(2)}</span>
    </div>
  );
}
