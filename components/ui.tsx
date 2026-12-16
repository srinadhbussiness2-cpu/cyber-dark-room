import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/Button";

export function SectionHeading({ eyebrow, title, intro, center = false }: { eyebrow?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-lg leading-7 text-muted">{intro}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {it.href ? <Link href={it.href} className="hover:text-navy hover:underline">{it.label}</Link> : <span aria-current="page" className="text-navy">{it.label}</span>}
            {i < items.length - 1 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  title, intro, eyebrow, breadcrumbs, tone = "light", children,
}: { title: string; intro?: string; eyebrow?: string; breadcrumbs?: { label: string; href?: string }[]; tone?: "light" | "academy"; children?: ReactNode }) {
  return (
    <header className={`border-b border-line ${tone === "academy" ? "bg-navy text-white" : "grid-bg bg-mist"}`}>
      <div className="container-page py-14 sm:py-16">
        {breadcrumbs && (
          <div className={tone === "academy" ? "[&_*]:!text-white/70 [&_a:hover]:!text-white [&_[aria-current]]:!text-white" : ""}>
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}
        {eyebrow && <p className={`eyebrow ${tone === "academy" ? "!text-brand" : ""}`}>{eyebrow}</p>}
        <h1 className={`max-w-3xl text-4xl font-extrabold sm:text-5xl ${tone === "academy" ? "!text-white" : ""}`}>{title}</h1>
        {intro && <p className={`mt-4 max-w-2xl text-lg leading-8 ${tone === "academy" ? "text-white/80" : "text-muted"}`}>{intro}</p>}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </header>
  );
}

export function Notice({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="rounded-lg border border-brand bg-brand-tint p-5 text-sm leading-6 text-navy">
      {title && <p className="mb-1 font-bold">{title}</p>}
      {children}
    </aside>
  );
}

export function CtaBand({ title, text, primary, secondary }: { title: string; text?: string; primary: { href: string; label: string }; secondary?: { href: string; label: string } }) {
  return (
    <section className="bg-navy">
      <div className="container-page flex flex-col items-start justify-between gap-6 py-14 sm:flex-row sm:items-center">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold !text-white sm:text-3xl">{title}</h2>
          {text && <p className="mt-2 text-white/75">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={primary.href} variant="light">{primary.label}</Button>
          {secondary && <Button href={secondary.href} variant="secondary" className="!border-white/40 !bg-transparent !text-white hover:!bg-white/10">{secondary.label}</Button>}
        </div>
      </div>
    </section>
  );
}
