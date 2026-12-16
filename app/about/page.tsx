import { Button } from "@/components/Button";
import { CtaBand, PageHeader, SectionHeading } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description: "CyberDarkRoom is a cybersecurity services and professional training company. Learn about our mission, vision, values and approach to responsible security.",
  path: "/about",
});

const values = [
  ["Security first", "Prioritize protection, risk reduction and sound security practices."],
  ["Integrity", "Communicate findings honestly and handle information responsibly."],
  ["Continuous learning", "Keep services and course content current."],
  ["Practical excellence", "Focus on useful, measurable outcomes."],
  ["Responsible security", "Test only with written authorization and a defined scope."],
  ["Knowledge sharing", "Make cybersecurity education understandable and practical."],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About CyberDarkRoom" title="A cybersecurity services and professional training company" intro="Secure. Defend. Empower." breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-lg leading-8">
            <h2 className="text-3xl font-bold">Company overview</h2>
            <p>CyberDarkRoom is a cybersecurity-focused organization committed to helping businesses strengthen their digital security while developing the next generation of cybersecurity professionals.</p>
            <p>We provide security assessment, vulnerability testing, network security, security operations and incident response services. We also offer practical cybersecurity training designed for students, freshers and aspiring security professionals.</p>
          </div>
          <div className="space-y-5">
            <div className="card"><p className="eyebrow">Mission</p><p className="text-lg font-semibold leading-7 text-navy">To make cybersecurity practical, accessible and effective by delivering responsible security services and hands-on learning experiences.</p></div>
            <div className="card"><p className="eyebrow">Vision</p><p className="text-lg font-semibold leading-7 text-navy">To contribute to a safer digital world by helping organizations improve security and empowering people with relevant cybersecurity knowledge and skills.</p></div>
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-page">
          <SectionHeading eyebrow="Core values" title="What guides our work" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([t, d]) => <li key={t} className="card"><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm leading-6 text-muted">{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-3 text-2xl font-bold">What we do for businesses</h2>
            <p className="leading-7">We help organizations understand and reduce digital security risks through authorized security services: vulnerability assessment and penetration testing, ethical hacking, security research, network and infrastructure security, SOC support and incident response.</p>
            <Button href="/services" variant="ghost" className="mt-3">Explore services</Button>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-bold">What the Academy offers students</h2>
            <p className="leading-7">We help learners build practical cybersecurity knowledge through structured training and safe hands-on labs, with four courses: Ethical Hacking, Web Application VAPT, API Security Testing and SOC L1 With AI.</p>
            <Button href="/courses" variant="ghost" className="mt-3">Explore courses</Button>
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-page grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-3 text-2xl font-bold">Responsible testing and learning principles</h2>
            <ul className="list-disc space-y-2 pl-5 leading-7">
              <li>We test only with written authorization and a defined scope.</li>
              <li>Training exercises use intentionally vulnerable labs, owned systems or authorized environments.</li>
              <li>We handle client information confidentially and share findings honestly.</li>
              <li>We do not publish client details or sensitive vulnerability information without explicit written permission.</li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-bold">Leadership and team</h2>
            <p className="leading-7">Team and instructor profiles are published once each person has confirmed and approved their details.</p>
            <Button href="/team" variant="ghost" className="mt-3">Our team</Button>
          </div>
        </div>
      </section>

      <CtaBand title="Talk to us" text="Whether you are securing a business or starting a career, we are happy to help." primary={{ href: "/contact?type=business#business", label: "Book a consultation" }} secondary={{ href: "/contact?type=student#student", label: "Ask about courses" }} />
    </>
  );
}
