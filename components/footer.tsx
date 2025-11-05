import Link from "next/link";

const footerLinks = {
  shop: [
    { href: "/#collections", label: "Women" },
    { href: "/#collections", label: "Men" },
    { href: "/#collections", label: "Accessories" },
    { href: "/#collections", label: "Essentials" }
  ],
  company: [
    { href: "/#story", label: "About" },
    { href: "/#journal", label: "Journal" },
    { href: "/#story", label: "Sustainability" },
    { href: "/#journal", label: "Press" }
  ],
  support: [
    { href: "/cart", label: "Shipping & Returns" },
    { href: "/cart", label: "Sizing & Fit" },
    { href: "/cart", label: "Gift Cards" },
    { href: "mailto:care@aurathreads.com", label: "Contact" }
  ]
};

export function Footer() {
  return (
    <footer className="border-t border-brand-100 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="text-lg font-semibold text-brand-900">Aura Threads</p>
          <p className="mt-4 text-sm text-brand-500">
            Elevated essentials designed with intentional materials, modern silhouettes, and a
            conscious approach to craftsmanship.
          </p>
          <p className="mt-6 text-sm text-brand-400">
            © {new Date().getFullYear()} Aura Threads. Crafted in New York &amp; Barcelona.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 md:col-span-3 md:grid-cols-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">Shop</p>
            <ul className="mt-4 space-y-3 text-sm text-brand-500">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link className="transition hover:text-brand-900" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">Company</p>
            <ul className="mt-4 space-y-3 text-sm text-brand-500">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link className="transition hover:text-brand-900" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">Support</p>
            <ul className="mt-4 space-y-3 text-sm text-brand-500">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link className="transition hover:text-brand-900" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
