import type { ReactNode } from "react";
import { Notice, PageHeader } from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title} intro={intro} breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]} />
      <section className="section">
        <div className="container-page max-w-3xl">
          {!siteConfig.legalReviewed && (
            <div className="mb-8">
              <Notice title="Draft pending legal review">
                This page is a starting draft based on the site&apos;s actual behaviour. It must be reviewed and approved by a qualified professional, and the items marked &ldquo;to be confirmed&rdquo; completed, before launch. Set <code>legalReviewed</code> to true in <code>lib/site-config.ts</code> to remove this notice.
              </Notice>
            </div>
          )}
          <div className="prose-page">{children}</div>
        </div>
      </section>
    </>
  );
}
