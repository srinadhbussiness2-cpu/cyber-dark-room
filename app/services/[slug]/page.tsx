import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Button } from "@/components/Button";
import { BusinessForm } from "@/components/EnquiryForms";
import { FAQ, faqJsonLd } from "@/components/FAQ";
import { LoopVideo } from "@/components/fx/LoopVideo";
import { serviceFx } from "@/lib/fx-map";
import { Notice, PageHeader, SectionHeading } from "@/components/ui";
import { businessWorkflow, engagementRequirements, getService, services } from "@/lib/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.overview, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const list = (items: string[]) => (
    <ul className="space-y-2.5">
      {items.map((i) => <li key={i} className="flex gap-2.5 leading-6"><Check className="mt-1 h-4 w-4 shrink-0 text-brand-dark" aria-hidden="true" />{i}</li>)}
    </ul>
  );
  return (
    <>
      <PageHeader
        eyebrow="Cybersecurity service"
        title={s.title}
        intro={s.overview}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.title.replace(/ \(.*\)$/, "") }]}
      >
        <Button href="#consultation">{s.cta}</Button>
      </PageHeader>

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-3">
          <div className="space-y-12 lg:col-span-2">
            <div>
              <h2 className="mb-4 text-2xl font-bold">Problems this addresses</h2>
              {list(s.problems)}
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-bold">Service scope</h2>
              {list(s.scope)}
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-bold">Methodology</h2>
              <ol className="space-y-3">
                {businessWorkflow.map((w, i) => (
                  <li key={w.step} className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">{i + 1}</span><span className="pt-0.5"><strong className="text-navy">{w.step}</strong> <span className="text-muted">— {w.text}</span></span></li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-bold">Deliverables</h2>
              {list(s.deliverables)}
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-bold">Engagement requirements</h2>
              {list(engagementRequirements)}
            </div>
          </div>
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="card">
              {serviceFx[s.slug] && (
                <div className="-mx-6 -mt-6 mb-5 aspect-square overflow-hidden border-b border-line bg-black" data-sfx-hover={serviceFx[s.slug].sfx}>
                  <LoopVideo name={serviceFx[s.slug].video} eager className="h-full w-full object-contain" />
                </div>
              )}
              <p className="font-bold text-navy">Ready to discuss your requirements?</p>
              <p className="mt-1 text-sm text-muted">Send a short brief and our team will reply with next steps.</p>
              <Button href="#consultation" className="mt-4 w-full">{s.cta}</Button>
            </div>
            <Notice title="Responsible testing">We test only with written authorization and within a defined scope.</Notice>
          </aside>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-page max-w-3xl">
          <SectionHeading title="Frequently asked questions" />
          <FAQ items={s.faqs} />
        </div>
      </section>

      <section id="consultation" className="section scroll-mt-16">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="Request a consultation" title={s.cta} intro="Tell us about your project. We will confirm scope and authorization before any work begins." />
          <div className="card sm:p-8"><BusinessForm defaultService={s.slug} /></div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(s.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }])) }} />
    </>
  );
}
