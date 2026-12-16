import { PageHeader } from "@/components/ui";
import { Notice } from "@/components/ui";
import { team } from "@/lib/content/team";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Team",
  description: "Meet the CyberDarkRoom team and instructors.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <PageHeader eyebrow="Our team" title="The people behind CyberDarkRoom" intro="Team and instructor profiles." breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Team" }]} />
      <section className="section">
        <div className="container-page">
          {team.length === 0 ? (
            <div className="max-w-2xl space-y-4">
              <Notice title="Profiles coming soon">
                We publish only real team members and instructors who have agreed to be listed, with their approved biography, expertise and verified credentials. Profiles will appear here shortly.
              </Notice>
              <p className="text-sm text-muted">Each profile includes a professional photo, full name, designation, short biography, areas of expertise, relevant verified certifications (if any) and a LinkedIn link.</p>
            </div>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((m) => (
                <li key={m.name} className="card">
                  <h2 className="text-lg font-bold">{m.name}</h2>
                  <p className="text-sm font-medium text-brand-dark">{m.designation}</p>
                  <p className="mt-3 text-sm leading-6">{m.bio}</p>
                  <p className="mt-3 text-xs text-muted"><span className="font-semibold text-navy">Expertise:</span> {m.expertise.join(", ")}</p>
                  {m.certifications?.length ? <p className="mt-1 text-xs text-muted"><span className="font-semibold text-navy">Certifications:</span> {m.certifications.join(", ")}</p> : null}
                  {m.linkedin && <a href={m.linkedin} rel="noopener noreferrer" target="_blank" className="mt-3 inline-block text-sm font-semibold text-brand-dark underline">LinkedIn profile</a>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
