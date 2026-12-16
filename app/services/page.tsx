import { ServiceCard } from "@/components/Cards";
import { CtaBand, Notice, PageHeader, SectionHeading } from "@/components/ui";
import { businessWorkflow, engagementRequirements, services } from "@/lib/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cybersecurity Services",
  description: "VAPT, ethical hacking, bug bounty and security research, network security, SOC support and incident response — delivered through authorized, scoped engagements.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="For businesses"
        title="Cybersecurity services"
        intro="Six focused services to help your organization understand and reduce digital security risk — always with written authorization and an agreed scope."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <section className="section">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map((s) => <ServiceCard key={s.slug} service={s} />)}</div>
          <div className="mt-10"><Notice title="Service boundaries">Each engagement states whether the service is advisory, project-based, retainer-based or continuously managed, and exactly what is — and is not — covered. We only describe capabilities we can deliver.</Notice></div>
        </div>
      </section>
      <section className="section bg-mist">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title="How an engagement works" />
            <ol className="space-y-3">
              {businessWorkflow.map((w, i) => (
                <li key={w.step} className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">{i + 1}</span><span className="pt-0.5"><strong className="text-navy">{w.step}</strong> <span className="text-muted">— {w.text}</span></span></li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHeading title="What we need from you" />
            <ul className="list-disc space-y-2 pl-5 leading-7">{engagementRequirements.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </div>
      </section>
      <CtaBand title="Discuss your security requirements" text="Tell us about your systems and goals and we will reply with next steps." primary={{ href: "/contact?type=business#business", label: "Request a Consultation" }} />
    </>
  );
}
