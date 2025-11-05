import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-6 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-brand-400">404</p>
      <h1 className="mt-4 text-4xl font-semibold text-brand-900">We lost that thread.</h1>
      <p className="mt-4 max-w-md text-sm text-brand-500">
        The product or page you are looking for has been archived or is part of an upcoming capsule.
        Let us guide you back to our latest collections.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button href="/#collections">Shop The Collection</Button>
        <Button variant="secondary" href="/">
          Return Home
        </Button>
      </div>
      <Link
        href="mailto:care@aurathreads.com"
        className="mt-8 text-sm font-semibold text-brand-600 transition hover:text-brand-900"
      >
        care@aurathreads.com
      </Link>
    </div>
  );
}
