"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { services } from "@/lib/content/services";
import { courses } from "@/lib/content/courses";

type Item = { label: string; href: string };

const serviceItems: Item[] = services.map((s) => ({ label: s.title.replace(/ \(.*\)$/, ""), href: `/services/${s.slug}` }));
const courseItems: Item[] = courses.map((c) => ({ label: c.title, href: `/courses/${c.slug}` }));
const startItems: Item[] = [
  { label: "Business consultation", href: "/contact?type=business#business" },
  { label: "Course enquiry", href: "/contact?type=student#student" },
];
const resourceItems: Item[] = [
  { label: "Blog & guides", href: "/blog" },
  { label: "FAQs", href: "/faq" },
];

function Dropdown({ label, href, items, id, align = "left", cta = false }: { label: string; href?: string; items: Item[]; id: string; align?: "left" | "right"; cta?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const active = href && pathname.startsWith(href);
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <div className="flex items-center">
        {href && !cta ? (
          <Link href={href} className={`rounded-md px-3 py-2 text-sm font-medium hover:text-brand-dark ${active ? "text-brand-dark" : "text-navy"}`}>{label}</Link>
        ) : null}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-haspopup="true"
          onClick={() => setOpen((o) => !o)}
          className={cta
            ? "inline-flex items-center gap-1.5 rounded-lg bg-brand-dark px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-darker"
            : "rounded-md p-1 text-navy hover:text-brand-dark"}
        >
          {cta && label}
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          {!cta && <span className="sr-only">Toggle {label} menu</span>}
        </button>
      </div>
      {open && (
        <ul id={id} className={`absolute top-full z-50 w-72 rounded-xl border border-line bg-white p-2 shadow-lg ${align === "right" ? "right-0" : "left-0"}`}>
          {items.map((it) => (
            <li key={it.href}>
              <Link href={it.href} className="block rounded-md px-3 py-2 text-sm text-navy hover:bg-mist hover:text-brand-dark">{it.label}</Link>
            </li>
          ))}
          {href && !cta && (
            <li className="mt-1 border-t border-line pt-1">
              <Link href={href} className="block rounded-md px-3 py-2 text-sm font-semibold text-brand-dark hover:bg-mist">View all {label.toLowerCase()}</Link>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

function MobileGroup({ label, href, items }: { label: string; href: string; items: Item[] }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      <div className="flex items-center justify-between">
        <Link href={href} className="flex-1 py-3 font-medium text-navy">{label}</Link>
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="p-3 text-navy">
          <ChevronDown className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          <span className="sr-only">Toggle {label} links</span>
        </button>
      </div>
      {open && (
        <ul className="mb-2 space-y-1 border-l-2 border-brand pl-4">
          {items.map((it) => (
            <li key={it.href}><Link href={it.href} className="block py-2 text-sm text-muted hover:text-navy">{it.label}</Link></li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function Navbar() {
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [menuTop, setMenuTop] = useState(64);

  useEffect(() => setMobile(false), [pathname]);
  useEffect(() => {
    if (!mobile) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMobile(false); toggleRef.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [mobile]);

  const plain = (label: string, href: string) => (
    <Link href={href} className={`rounded-md px-3 py-2 text-sm font-medium hover:text-brand-dark ${pathname === href ? "text-brand-dark" : "text-navy"}`}>{label}</Link>
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-line bg-white font-mono">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" aria-label="CyberDarkRoom home" data-sfx-click="laugh1"><Logo /></Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {plain("Home", "/")}
          {plain("About Us", "/about")}
          <Dropdown label="Services" href="/services" items={serviceItems} id="menu-services" />
          <Dropdown label="Courses" href="/courses" items={courseItems} id="menu-courses" />
          {plain("Our Team", "/team")}
          <Dropdown label="Resources" href="/blog" items={resourceItems} id="menu-resources" />
          {plain("Contact Us", "/contact")}
          <div className="ml-3"><Dropdown label="Get Started" items={startItems} id="menu-start" align="right" cta /></div>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="rounded-md p-2 text-navy xl:hidden"
          aria-expanded={mobile}
          aria-controls="mobile-menu"
          aria-label={mobile ? "Close menu" : "Open menu"}
          onClick={() => { setMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 64); setMobile((m) => !m); }}
        >
          {mobile ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {mobile && (
        <nav id="mobile-menu" aria-label="Mobile" style={{ top: menuTop }} className="fixed inset-x-0 bottom-0 overflow-y-auto border-t border-line bg-void xl:hidden">
          <ul className="container-page divide-y divide-line py-2">
            <li><Link href="/" className="block py-3 font-medium text-navy">Home</Link></li>
            <li><Link href="/about" className="block py-3 font-medium text-navy">About Us</Link></li>
            <MobileGroup label="Services" href="/services" items={serviceItems} />
            <MobileGroup label="Courses" href="/courses" items={courseItems} />
            <li><Link href="/team" className="block py-3 font-medium text-navy">Our Team</Link></li>
            <MobileGroup label="Resources" href="/blog" items={resourceItems} />
            <li><Link href="/contact" className="block py-3 font-medium text-navy">Contact Us</Link></li>
            <li className="grid gap-3 py-5">
              <Link href="/contact?type=business#business" className="rounded-lg bg-brand-dark px-4 py-3 text-center text-sm font-semibold text-white">Business consultation</Link>
              <Link href="/contact?type=student#student" className="rounded-lg border border-navy/30 px-4 py-3 text-center text-sm font-semibold text-navy">Course enquiry</Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
