import Link from "next/link";
import clsx from "clsx";
import { ComponentProps, forwardRef } from "react";

type ButtonVariants = "primary" | "secondary" | "ghost";

type BaseProps = {
  variant?: ButtonVariants;
  href?: string;
};

type ButtonProps = BaseProps &
  ComponentProps<"button"> &
  ComponentProps<"a"> & {
    children: React.ReactNode;
  };

const variantStyles: Record<ButtonVariants, string> = {
  primary: "bg-brand-700 text-white hover:bg-brand-800",
  secondary:
    "border border-brand-200 bg-white text-brand-700 hover:border-brand-300 hover:text-brand-900",
  ghost: "text-brand-600 hover:text-brand-900"
};

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button({ variant = "primary", className, href, children, ...props }, ref) {
    const baseClasses =
      "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2";

    if (href) {
      return (
        <Link
          ref={ref as never}
          href={href}
          className={clsx(baseClasses, variantStyles[variant], className)}
          {...(props as ComponentProps<"a">)}
        >
          {children}
        </Link>
      );
    }

    return (
      <button
        ref={ref as never}
        className={clsx(baseClasses, variantStyles[variant], className)}
        {...(props as ComponentProps<"button">)}
      >
        {children}
      </button>
    );
  }
);
