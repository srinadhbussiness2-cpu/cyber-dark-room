import Link from "next/link";
import { PageHeader, SectionHeading } from "@/components/ui";
import { blogCategories, posts } from "@/lib/content/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog & Resources",
  description: "Cybersecurity articles and learning resources on web security, API security, bug bounty, SOC, networking and careers.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHeader eyebrow="Resources" title="Blog & learning resources" intro="Articles and guides on web security, API security, bug bounty, SOC, networking and careers." breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]} />
      <section className="section">
        <div className="container-page">
          {posts.length > 0 && (
            <>
              <SectionHeading title="Latest articles" />
              <ul className="mb-14 grid gap-5 md:grid-cols-3">
                {posts.map((p) => (
                  <li key={p.slug} className="card"><p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">{p.category}</p><h3 className="mt-1 font-bold">{p.title}</h3><p className="mt-2 text-sm text-muted">{p.excerpt}</p></li>
                ))}
              </ul>
            </>
          )}
          <SectionHeading title={posts.length ? "Topics" : "Topics we are writing about"} intro={posts.length ? undefined : "Articles are being prepared for each category below."} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {blogCategories.map((c) => (
              <article key={c.name} className="card">
                <h3 className="text-lg font-bold">{c.name}</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">{c.topics.map((t) => <li key={t}>{t}</li>)}</ul>
                <Link href={c.relatedHref} className="mt-4 inline-block text-sm font-semibold text-brand-dark underline">Related {c.relatedHref.startsWith("/services") ? "service" : "course"}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
