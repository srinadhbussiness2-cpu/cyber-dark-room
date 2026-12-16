export type Faq = { audience: "Business" | "Student"; q: string; a: string };

/**
 * Answers only state what the blueprint supports. Where a fact is not yet
 * confirmed (fees, duration, certificates, prerequisites) the answer says so.
 */
export const faqs: Faq[] = [
  { audience: "Business", q: "What is included in a VAPT assessment?", a: "Scope is agreed per engagement and can cover web applications, APIs, networks and security configuration. Deliverables include an executive summary, a technical report, risk ratings and remediation recommendations." },
  { audience: "Business", q: "How is the testing scope agreed?", a: "Before any testing, we agree targets, exclusions, timelines and contacts in writing, and we begin only with written authorization from the system owner." },
  { audience: "Business", q: "Will we receive a technical report?", a: "Yes. Reports include an executive summary, technical findings, risk ratings and business impact, and recommendations for fixing each issue." },
  { audience: "Business", q: "Can you retest after remediation?", a: "Retesting can be included when it is agreed as part of the scope." },
  { audience: "Business", q: "Do you provide ongoing SOC support?", a: "The model for SOC support — advisory, project-based, retainer-based or managed — and its hours are defined with you during scoping. We state the boundaries of the service in writing." },
  { audience: "Student", q: "Who can join the courses?", a: "The courses are designed for students, freshers, career changers and aspiring security professionals. Eligibility details for each batch are confirmed by the team — please send a student enquiry." },
  { audience: "Student", q: "Do I need prior cybersecurity knowledge?", a: "Prerequisites for each course are being confirmed. Courses such as Ethical Hacking start with introductory cybersecurity, networking and Linux modules. Ask us through the student enquiry form." },
  { audience: "Student", q: "Are practical labs included?", a: "Yes — the courses are built around guided labs and projects using intentionally vulnerable or authorized environments." },
  { audience: "Student", q: "What tools will I learn?", a: "Depending on the course: Kali Linux, Nmap, Burp Suite, Wireshark, OWASP ZAP, Postman, Swagger, curl, Splunk, Microsoft Sentinel and VirusTotal. See each course page for its list." },
  { audience: "Student", q: "What are the course duration and fees?", a: "Duration, fees, mode and batch schedules are being finalised. Send a student enquiry and the team will share confirmed details." },
  { audience: "Student", q: "Is a certificate provided?", a: "Certificate details are being confirmed. We will only describe a certificate once the issuing entity and completion criteria are final." },
];
