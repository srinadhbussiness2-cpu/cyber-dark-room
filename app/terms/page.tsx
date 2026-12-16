import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms for using the CyberDarkRoom website and enquiring about its services and courses.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" intro="Terms for using this website and making enquiries.">
      <h2>About this website</h2>
      <p>This website is operated by {siteConfig.legalName ?? `${siteConfig.name} (legal entity: to be confirmed)`} and describes our cybersecurity services and training programs.</p>

      <h2>Information on this site</h2>
      <p>Content is provided for general information. Service scope, pricing, course schedules and fees are confirmed in writing for each engagement or enrollment and may change.</p>

      <h2>Security services</h2>
      <p>Security testing is performed only with written authorization from the system owner and within an agreed scope. Enquiring through this site does not authorize any testing.</p>

      <h2>Training</h2>
      <p>Offensive security techniques are taught for lawful, defensive and authorized use only, in intentionally vulnerable labs or authorized environments. Learners are responsible for using skills lawfully.</p>

      <h2>Acceptable use</h2>
      <p>Do not attempt to disrupt, probe or gain unauthorized access to this website. To report a vulnerability in this site, contact us through the contact page.</p>

      <h2>Fees, refunds and cancellations</h2>
      <p>Refund and cancellation policy: to be confirmed.</p>

      <h2>Changes</h2>
      <p>We may update these terms. Continued use of the website means you accept the updated terms.</p>
    </LegalPage>
  );
}
