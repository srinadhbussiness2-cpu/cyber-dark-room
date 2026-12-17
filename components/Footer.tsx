import Link from "next/link";
import { Logo } from "@/components/Logo";
import { services } from "@/lib/content/services";
import { courses } from "@/lib/content/courses";
import { siteConfig, isSet } from "@/lib/site-config";

export function Footer() {
  const c = siteConfig.contact;
  const s = siteConfig.social;
  const socials = [["LinkedIn", s.linkedin], ["Instagram", s.instagram], ["YouTube", s.youtube]].filter(([, u]) => isSet(u as string | null)) as [string, string][];
  const col = "text-sm text-white/75 hover:text-white hover:underline";
  const h = "mb-3 text-sm font-semibold uppercase tracking-wider !text-white";

  return (
    <footer className="bg-navy text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo onDark />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
            CyberDarkRoom is a cybersecurity services and professional training company. We help organizations understand and reduce digital security risks through authorized security services, and help learners build practical skills through structured training and safe hands-on labs.
          </p>
        </div>
        <nav aria-label="Services">
          <h2 className={h}>Services</h2>
          <ul className="space-y-2">{services.map((x) => <li key={x.slug}><Link className={col} href={`/services/${x.slug}`}>{x.title.replace(/ \(.*\)$/, "")}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Courses">
          <h2 className={h}>Courses</h2>
          <ul className="space-y-2">{courses.map((x) => <li key={x.slug}><Link className={col} href={`/courses/${x.slug}`}>{x.title}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className={h}>Company</h2>
          <ul className="space-y-2">
            {[["About", "/about"], ["Team", "/team"], ["Blog", "/blog"], ["FAQ", "/faq"], ["Contact", "/contact"]].map(([l, hr]) => <li key={hr}><Link className={col} href={hr}>{l}</Link></li>)}
          </ul>
          <ul className="mt-5 space-y-2 text-sm text-white/75">
            {isSet(c.businessEmail) && <li>Business: <a className="underline" href={`mailto:${c.businessEmail}`}>{c.businessEmail}</a></li>}
            {isSet(c.trainingEmail) && <li>Training: <a className="underline" href={`mailto:${c.trainingEmail}`}>{c.trainingEmail}</a></li>}
            {c.phones.map((p) => <li key={p.tel}>Call: <a className="whitespace-nowrap underline" href={`tel:${p.tel}`}>{p.display}</a></li>)}
            {c.whatsapp.map((w) => <li key={w.href}>WhatsApp: <a className="whitespace-nowrap underline" href={w.href} rel="noopener noreferrer" target="_blank">{w.display}</a></li>)}
            {isSet(c.address) && <li>{c.address}</li>}
            {socials.map(([l, u]) => <li key={l}><a className="underline" href={u} rel="noopener noreferrer" target="_blank">{l}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName ?? siteConfig.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li><Link className="hover:text-white hover:underline" href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link className="hover:text-white hover:underline" href="/terms">Terms</Link></li>
            <li><Link className="hover:text-white hover:underline" href="/cookies">Cookie Policy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
