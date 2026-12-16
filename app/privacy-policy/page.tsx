import { LegalPage } from "@/components/LegalPage";
import { orTbc, siteConfig } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How CyberDarkRoom collects, uses, stores and protects personal information submitted through this website.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" intro="What we collect, why, how long we keep it and how to contact us about your information.">
      <h2>Who we are</h2>
      <p>This website is operated by {siteConfig.legalName ?? `${siteConfig.name} (legal entity: to be confirmed)`}.</p>

      <h2>What we collect</h2>
      <p>We collect only the information you submit through our enquiry forms:</p>
      <ul>
        <li><strong>Business enquiries:</strong> full name, company (optional), business email, phone (optional), service required, project description and preferred contact method.</li>
        <li><strong>Student enquiries:</strong> name, email, phone (optional), course of interest, education or experience (optional), training mode and message (optional).</li>
      </ul>
      <p>Please do not include passwords, secrets or sensitive technical details in your message.</p>

      <h2>Why we collect it</h2>
      <p>To respond to your enquiry, discuss services or course details, and follow up as you requested. We do not sell your information.</p>

      <h2>Retention</h2>
      <p>Enquiry records are kept only as long as needed to respond and manage follow-up. Retention period: to be confirmed.</p>

      <h2>Who can access it</h2>
      <p>Authorized CyberDarkRoom team members responding to enquiries, and the service providers that help us operate this website (such as hosting, email delivery and database providers). Providers in use: to be confirmed.</p>

      <h2>Security</h2>
      <p>The website uses HTTPS, server-side validation and restricted access to enquiry records.</p>

      <h2>Your rights and contact</h2>
      <p>You can ask us to access, correct or delete the personal information you submitted, and withdraw consent. We follow applicable Indian data-protection requirements and other laws relevant to our customers. Privacy contact: {orTbc(siteConfig.contact.privacyEmail)}.</p>
    </LegalPage>
  );
}
