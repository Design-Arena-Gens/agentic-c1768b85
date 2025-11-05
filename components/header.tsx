"use client";

import Link from "next/link";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import { useCart } from "./cart-context";

type NavLink = {
  href: string;
  label: string;
};

const navLinks: NavLink[] = [
  { href: "/#collections", label: "Collections" },
  { href: "/#new-arrivals", label: "New Arrivals" },
  { href: "/#story", label: "Our Story" },
  { href: "/#journal", label: "Journal" }
];

export function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-semibold tracking-tight text-brand-900">
          Aura Threads
        </Link>
        <nav className="hidden gap-8 text-sm font-medium text-brand-500 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-brand-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="group relative rounded-full border border-brand-100 bg-white px-4 py-2 text-sm font-medium text-brand-700 transition hover:border-brand-200 hover:shadow-card"
          >
            <ShoppingBagIcon className="mr-2 inline-block h-5 w-5 text-brand-500 transition group-hover:text-brand-600" />
            Cart
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 rounded-full bg-brand-500 px-2 py-0.5 text-xs font-semibold text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
