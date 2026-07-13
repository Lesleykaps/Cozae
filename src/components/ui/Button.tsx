import { cn } from "@/lib/cn";
import Link from "next/link";
import { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost" | "light" | "outline";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-cocoa text-cream hover:bg-cocoa-deep shadow-[0_8px_24px_-12px_rgba(61,40,23,0.45)]",
  ghost:
    "bg-transparent text-cream border border-cream/30 hover:bg-cream/10",
  light:
    "bg-cream text-cocoa hover:bg-white shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)]",
  outline:
    "bg-transparent text-cocoa border border-cocoa/20 hover:border-cocoa/60",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-sm",
};

type BaseProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  href?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  href,
  ...rest
}: BaseProps & ComponentProps<"button">) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide uppercase transition-all duration-200 will-change-transform active:scale-[0.98]",
    variants[variant],
    sizes[size],
    className,
  );
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
