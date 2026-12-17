import { Suspense } from "react";
import { Mail, MessageCircle, Phone, MapPin, Clock, Users, Camera } from "lucide-react";
import { EnquiryForms } from "@/components/EnquiryForms";
import { PageHeader } from "@/components/ui";
import { isSet, siteConfig } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: "Contact CyberDarkRoom: business enquiries for security services and student enquiries for cybersecurity courses.",
  path: "/contact",
});

export default function ContactPage() {
  const c = siteConfig.contact;
  const rows = [
    isSet(c.businessEmail) && { icon: Mail, label: "Business enquiries", value: c.businessEmail, href: `mailto:${c.businessEmail}` },
    isSet(c.trainingEmail) && { icon: Mail, label: "Student enquiries", value: c.trainingEmail, href: `mailto:${c.trainingEmail}` },
    ...c.phones.map((p) => ({ icon: Phone, label: "Call", value: p.display, href: `tel:${p.tel}` })),
    ...c.whatsapp.map((w) => ({ icon: MessageCircle, label: "WhatsApp", value: w.display, href: w.href, external: true })),
    isSet(siteConfig.social.linkedin) && { icon: Users, label: "LinkedIn", value: "CyberDarkRoom on LinkedIn", href: siteConfig.social.linkedin, external: true },
    isSet(siteConfig.social.instagram) && { icon: Camera, label: "Instagram", value: "@cyberdarkroom", href: siteConfig.social.instagram, external: true },
    isSet(c.hours) && { icon: Clock, label: "Operating hours", value: c.hours },
    isSet(c.address) && { icon: MapPin, label: "Office", value: c.address },
  ].filter(Boolean) as { icon: typeof Mail; label: string; value: string; href?: string; external?: boolean }[];

  return (
    <>
      <PageHeader eyebrow="Contact" title="Contact us" intro="Two routes, so your message reaches the right team: business enquiries for security services, and student enquiries for courses." breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
      <section className="section">
        <div className="container-page space-y-12">
          <Suspense fallback={<p className="text-muted">Loading forms…</p>}>
            <EnquiryForms />
          </Suspense>

          {rows.length > 0 && (
            <div>
              <h2 className="mb-4 text-2xl font-bold">Other ways to reach us</h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {rows.map((r) => (
                  <li key={r.href ?? r.label} className="card flex items-start gap-3">
                    <r.icon className="mt-0.5 h-5 w-5 text-brand-dark" aria-hidden="true" />
                    <div><p className="text-sm font-semibold text-navy">{r.label}</p>{r.href ? <a className="text-sm text-brand-dark underline" href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{r.value}</a> : <p className="text-sm">{r.value}</p>}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
