import { FAQ, faqJsonLd } from "@/components/FAQ";
import { PageHeader, SectionHeading } from "@/components/ui";
import { faqs } from "@/lib/content/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description: "Answers for businesses and students about CyberDarkRoom services, testing scope, reports, courses, labs and tools.",
  path: "/faq",
});

export default function FaqPage() {
  const business = faqs.filter((f) => f.audience === "Business");
  const student = faqs.filter((f) => f.audience === "Student");
  return (
    <>
      <PageHeader eyebrow="Resources" title="Frequently asked questions" breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      <section className="section">
        <div className="container-page grid max-w-4xl gap-14">
          <div><SectionHeading title="For businesses" /><FAQ items={business} /></div>
          <div><SectionHeading title="For students" /><FAQ items={student} /></div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
    </>
  );
}
