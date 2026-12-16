import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description: "Information about cookies and similar technologies on the CyberDarkRoom website.",
  path: "/cookies",
});

export default function CookiesPage() {
  const analytics = !!process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  return (
    <LegalPage title="Cookie Policy" intro="How this website uses cookies and similar technologies.">
      <h2>What this site uses</h2>
      <p>This website does not set advertising or tracking cookies, and the enquiry forms do not use cookies.</p>
      <h2>Analytics</h2>
      <p>
        {analytics
          ? "We use Plausible, a privacy-conscious analytics service that does not use cookies, to count visits and form submissions in aggregate."
          : "Analytics are not currently enabled. If we enable analytics, we will use a privacy-conscious tool and update this page."}
      </p>
      <h2>Changes</h2>
      <p>If we add tools that use cookies, we will update this policy and request consent where required.</p>
    </LegalPage>
  );
}
