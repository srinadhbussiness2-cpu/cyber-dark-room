import { CourseCard } from "@/components/Cards";
import { CtaBand, Notice, PageHeader, SectionHeading } from "@/components/ui";
import { courses, trainingSafetyNote } from "@/lib/content/courses";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cybersecurity Courses – CyberDarkRoom Academy",
  description: "Practical cybersecurity training: Ethical Hacking, Web Application VAPT, API Security Testing and SOC L1 With AI, each with a 12-module syllabus and hands-on labs.",
  path: "/courses",
});

const steps = [
  ["Course selection", "Compare syllabi, tools and projects."],
  ["Enrollment", "Send an enquiry; the team confirms details."],
  ["Fundamentals", "Build the core concepts first."],
  ["Guided labs", "Practise in safe, authorized environments."],
  ["Projects", "Apply skills to realistic lab projects."],
  ["Assessment", "Show what you have learned."],
  ["Career preparation", "Portfolio and interview preparation."],
];

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        tone="academy"
        eyebrow="CyberDarkRoom Academy"
        title="Practical cybersecurity courses"
        intro="Structured, lab-based training for students, freshers, career changers and aspiring security professionals."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Courses" }]}
      />
      <section className="section">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{courses.map((c) => <CourseCard key={c.slug} course={c} />)}</div>
          <p className="mt-6 text-sm text-muted">Duration, fee, mode, schedule and certificate details are shown on each course page once confirmed by the team.</p>
        </div>
      </section>
      <section className="section bg-mist">
        <div className="container-page">
          <SectionHeading eyebrow="How learning works" title="From enquiry to career preparation" />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="card"><span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-dark text-sm font-bold text-white">{i + 1}</span><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></li>
            ))}
          </ol>
          <div className="mt-8"><Notice title="Training safety">{trainingSafetyNote}</Notice></div>
        </div>
      </section>
      <CtaBand title="Start your cybersecurity journey" text="Ask about course details, batches and enrollment." primary={{ href: "/contact?type=student#student", label: "Student Enquiry" }} />
    </>
  );
}
