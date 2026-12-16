import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-brand-dark text-white hover:bg-brand-darker border border-transparent",
  secondary: "bg-transparent text-navy border border-navy/30 hover:border-navy hover:bg-mist",
  ghost: "text-brand-dark hover:text-brand-darker border border-transparent !px-0",
  // "light" is used on dark bands: rendered as the alarm-red call to action
  light: "bg-blood text-white border border-blood shadow-[0_0_24px_rgba(255,42,77,0.35)] hover:bg-transparent hover:text-blood",
};

export function Button({
  href, children, variant = "primary", className = "", ...rest
}: { href: string; children: ReactNode; variant?: Variant; className?: string } & Omit<React.ComponentProps<typeof Link>, "href">) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em] transition-all duration-150 ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
