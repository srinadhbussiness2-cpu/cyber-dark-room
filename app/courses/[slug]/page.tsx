import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Button } from "@/components/Button";
import { StudentForm } from "@/components/EnquiryForms";
import { FAQ, faqJsonLd } from "@/components/FAQ";
import { Notice, PageHeader, SectionHeading } from "@/components/ui";
import { courses, getCourse, trainingSafetyNote } from "@/lib/content/courses";
import { faqs } from "@/lib/content/faqs";
import { LoopVideo } from "@/components/fx/LoopVideo";
import { courseFx } from "@/lib/fx-map";
import { TBC_LABEL, isSet } from "@/lib/site-config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCourse((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: c.seoTitle, description: c.overview, path: `/courses/${c.slug}` });
}

function Fact({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="rounded-lg border border-line bg-white p-4">
      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</dt>
      <dd className={`mt-1 text-sm ${isSet(value) ? "font-semibold text-navy" : "italic text-muted"}`}>{isSet(value) ? value : TBC_LABEL}</dd>
    </div>
  );
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCourse((await params).slug);
  if (!c) notFound();
  const d = c.details;
  const studentFaqs = faqs.filter((f) => f.audience === "Student");

  return (
    <>
      <PageHeader
        tone="academy"
        eyebrow="CyberDarkRoom Academy"
        title={c.title}
        intro={c.outcome}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Courses", href: "/courses" }, { label: c.title }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#enquire" variant="light">Enquire / Enroll</Button>
          <Button href="#syllabus" variant="secondary" className="!border-white/40 !bg-transparent !text-white hover:!bg-white/10">View syllabus</Button>
        </div>
      </PageHeader>

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-3">
          <div className="space-y-12 lg:col-span-2">
            <div>
              <h2 className="mb-3 text-2xl font-bold">Overview</h2>
              <p className="leading-7">{c.overview}</p>
              <h3 className="mb-3 mt-6 text-lg font-bold">Learning objectives</h3>
              <ul className="space-y-2.5">
                {c.objectives.map((o) => <li key={o} className="flex gap-2.5 leading-6"><Check className="mt-1 h-4 w-4 shrink-0 text-brand-dark" aria-hidden="true" />{o}</li>)}
              </ul>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="mb-3 text-xl font-bold">Who should enroll</h2>
                <p className="leading-7">Students, freshers, career changers and aspiring security professionals.</p>
              </div>
              <div>
                <h2 className="mb-3 text-xl font-bold">Prerequisites</h2>
                <p className={`leading-7 ${isSet(d.prerequisites) ? "" : "italic text-muted"}`}>{isSet(d.prerequisites) ? d.prerequisites : `${TBC_LABEL} — ask us in the enquiry form.`}</p>
              </div>
            </div>

            <div id="syllabus" className="scroll-mt-24">
              <h2 className="mb-4 text-2xl font-bold">Module-wise syllabus</h2>
              <div className="overflow-hidden rounded-xl border border-line">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">{c.title} syllabus: 12 modules</caption>
                  <thead className="bg-navy text-white"><tr><th scope="col" className="w-24 px-4 py-3 font-semibold">Module</th><th scope="col" className="px-4 py-3 font-semibold">Topic</th></tr></thead>
                  <tbody>
                    {c.modules.map((m, i) => (
                      <tr key={m} className={i % 2 ? "bg-mist" : "bg-white"}><th scope="row" className="px-4 py-3 font-semibold text-brand-dark">{i + 1}</th><td className="px-4 py-3">{m}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="mb-3 text-2xl font-bold">Tools and lab environment</h2>
              <ul className="flex flex-wrap gap-2">{c.tools.map((t) => <li key={t} className="rounded-full border border-line bg-mist px-3 py-1 text-sm font-medium text-navy">{t}</li>)}</ul>
              <p className="mt-3 text-sm text-muted">Labs use intentionally vulnerable or authorized environments only.</p>
            </div>
            <div>
              <h2 className="mb-3 text-2xl font-bold">Practical projects and assessment</h2>
              <p className="leading-7"><strong className="text-navy">Project examples:</strong> {c.projects}</p>
              <p className="mt-2 text-sm italic text-muted">Assessment format: {TBC_LABEL.toLowerCase()}.</p>
            </div>
            <div>
              <h2 className="mb-3 text-2xl font-bold">Instructor</h2>
              <p className="italic text-muted">Instructor profile and credentials will be published here once confirmed and approved.</p>
            </div>
            <Notice title="Training safety">{trainingSafetyNote}</Notice>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            {courseFx[c.slug] && (
              <div className="mb-6 aspect-square overflow-hidden border border-line bg-black" data-sfx-hover="arcade">
                <LoopVideo name={courseFx[c.slug].video} eager className="h-full w-full object-contain" />
              </div>
            )}
            <h2 className="mb-3 text-lg font-bold">Course details</h2>
            <dl className="grid grid-cols-2 gap-3">
              <Fact label="Level" value={d.level} /><Fact label="Duration" value={d.duration} />
              <Fact label="Mode" value={d.mode} /><Fact label="Schedule" value={d.schedule} />
              <Fact label="Fee" value={d.fee} /><Fact label="Certificate" value={d.certificate} />
            </dl>
            <Button href="#enquire" className="mt-5 w-full">Enquire / Enroll</Button>
          </aside>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-page max-w-3xl">
          <SectionHeading title="Frequently asked questions" />
          <FAQ items={studentFaqs} />
        </div>
      </section>

      <section id="enquire" className="section scroll-mt-16">
        <div className="container-page max-w-3xl">
          <SectionHeading eyebrow="Course enquiry" title={`Enquire about ${c.title}`} intro="Share your details and the team will send confirmed course information." />
          <div className="card sm:p-8"><StudentForm defaultCourse={c.slug} /></div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(studentFaqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Courses", path: "/courses" }, { name: c.title, path: `/courses/${c.slug}` }])) }} />
    </>
  );
}
