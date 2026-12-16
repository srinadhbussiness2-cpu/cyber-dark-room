export type IconName = "shield" | "crosshair" | "bug" | "network" | "radar" | "siren";

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: IconName;
  overview: string;
  problems: string[];
  scope: string[];
  deliverables: string[];
  cta: string;
  seoTitle: string;
  faqs: { q: string; a: string }[];
};

/** Shared across all services (blueprint section 4, section 8: business workflow). */
export const businessWorkflow = [
  { step: "Consultation", text: "We discuss your systems, goals and concerns." },
  { step: "Scope definition", text: "Targets, boundaries, timelines and rules of engagement are agreed in writing." },
  { step: "Authorized assessment", text: "Work begins only after written authorization is in place." },
  { step: "Reporting", text: "Findings are documented clearly with risk ratings and recommendations." },
  { step: "Remediation support", text: "We help your team understand and prioritise fixes." },
  { step: "Retesting (if agreed)", text: "Fixes are validated when retesting is part of the agreed scope." },
];

export const engagementRequirements = [
  "Written authorization from the system owner before any testing begins.",
  "A defined scope: targets, testing windows, exclusions and points of contact.",
  "Agreed handling of data and findings, treated as confidential.",
  "Engagement model (advisory, project-based, retainer or managed) agreed up front — confirmed per engagement.",
];

const governanceFaq = {
  q: "How is the engagement model decided?",
  a: "We agree whether the work is advisory, project-based, retainer-based or continuously managed during scoping, and we state the boundaries of the service in writing before work starts.",
};

export const services: Service[] = [
  {
    slug: "vapt",
    title: "Vulnerability Assessment & Penetration Testing (VAPT)",
    short: "Identify weaknesses in applications, APIs and infrastructure through structured assessment and authorized penetration testing.",
    icon: "shield",
    seoTitle: "VAPT Services – Web Application Penetration Testing",
    overview:
      "Identify security weaknesses in applications, APIs and infrastructure through structured vulnerability assessments and authorized penetration testing.",
    problems: [
      "You are not sure which weaknesses in your applications or infrastructure an attacker could reach.",
      "You need independent validation of your security before a launch, audit or customer review.",
      "You have scan results but need findings verified, prioritised and explained in business terms.",
    ],
    scope: [
      "Web application VAPT",
      "Mobile application VAPT, if offered",
      "API security testing",
      "Network penetration testing",
      "Vulnerability assessment",
      "Security configuration review",
      "Retesting and remediation validation, if agreed",
    ],
    deliverables: [
      "Executive summary",
      "Technical vulnerability report",
      "Risk ratings and business impact",
      "Evidence and proof of concept where safe and appropriate",
      "Remediation recommendations",
      "Retesting results, if included in scope",
    ],
    cta: "Request a VAPT Assessment",
    faqs: [
      { q: "What is included in a VAPT assessment?", a: "The exact scope is agreed per engagement. It can cover web applications, APIs, networks and configuration reviews, as listed on this page, and is documented before testing starts." },
      { q: "Will we receive a technical report?", a: "Yes. Deliverables include an executive summary, a technical report with risk ratings and business impact, and remediation recommendations." },
      { q: "Can you retest after remediation?", a: "Retesting and remediation validation can be included when agreed in the scope." },
      governanceFaq,
    ],
  },
  {
    slug: "ethical-hacking",
    title: "Ethical Hacking",
    short: "Assess the security of digital systems through authorized testing and ethical hacking methodologies.",
    icon: "crosshair",
    seoTitle: "Ethical Hacking Services – Authorized Security Testing",
    overview: "Assess the security of digital systems through authorized testing and ethical hacking methodologies.",
    problems: [
      "You want to see your systems the way an attacker would — within boundaries you control.",
      "You need to understand your exposed attack surface and how access controls hold up.",
      "You want findings validated and documented, not just listed.",
    ],
    scope: [
      "Security reconnaissance within approved scope",
      "Attack surface assessment",
      "Web and network security testing",
      "Authentication and access-control review",
      "Security validation and reporting",
    ],
    deliverables: ["Scope and rules-of-engagement summary", "Findings report with risk ratings", "Remediation recommendations"],
    cta: "Discuss Your Security Requirements",
    faqs: [
      { q: "How is the testing scope agreed?", a: "Targets, exclusions, timelines and contacts are agreed in writing, and testing only begins after written authorization." },
      governanceFaq,
    ],
  },
  {
    slug: "bug-bounty",
    title: "Bug Bounty & Security Research",
    short: "Improve application security through structured vulnerability research and responsible disclosure support.",
    icon: "bug",
    seoTitle: "Bug Bounty & Security Research Support",
    overview: "Help organizations improve application security through structured vulnerability research and responsible disclosure.",
    problems: [
      "You want structured research on your applications' attack surface.",
      "You need help validating, documenting and responsibly handling vulnerability reports.",
      "You are preparing a disclosure process and want guidance on doing it responsibly.",
    ],
    scope: [
      "Attack surface discovery",
      "Vulnerability research and validation",
      "Application security assessment",
      "Responsible disclosure support",
      "Vulnerability documentation and reporting",
    ],
    deliverables: ["Validated vulnerability write-ups", "Reproduction steps and impact description", "Remediation guidance"],
    cta: "Explore Security Research",
    faqs: [
      { q: "Is research done without permission?", a: "No. Research is carried out only on assets you own or have written authority over, or inside programs whose rules permit it." },
      governanceFaq,
    ],
  },
  {
    slug: "network-security",
    title: "Networking & Infrastructure Security",
    short: "Evaluate network infrastructure and security configurations to identify weaknesses and improve organizational security.",
    icon: "network",
    seoTitle: "Network & Infrastructure Security Assessment",
    overview: "Evaluate network infrastructure and security configurations to identify weaknesses and improve organizational security.",
    problems: [
      "Your network has grown over time and you are unsure how it is configured or segmented.",
      "You want firewall and access rules reviewed against good practice.",
      "You need prioritised hardening steps for servers and network devices.",
    ],
    scope: [
      "Network security assessment",
      "Firewall and configuration review",
      "Network architecture review",
      "Server security assessment",
      "Infrastructure hardening recommendations",
      "Network access-control review",
    ],
    deliverables: ["Assessment report", "Configuration findings with severity", "Hardening recommendations"],
    cta: "Secure Your Infrastructure",
    faqs: [
      { q: "Will testing disrupt our network?", a: "Testing windows and methods are agreed in advance to limit operational impact." },
      governanceFaq,
    ],
  },
  {
    slug: "soc",
    title: "Security Operations Center (SOC)",
    short: "Improve security visibility through monitoring, threat detection, alert investigation and incident analysis.",
    icon: "radar",
    seoTitle: "SOC Monitoring & Security Operations Support",
    overview: "Improve security visibility through security monitoring, threat detection, alert investigation and incident analysis.",
    problems: [
      "You collect logs and alerts but lack the capacity to investigate them consistently.",
      "You are setting up SIEM tooling and need help with use-cases and triage.",
      "You need escalation paths and documented procedures for alerts.",
    ],
    scope: [
      "SIEM implementation support, if offered",
      "Security monitoring",
      "Log analysis",
      "Alert investigation and triage",
      "Threat intelligence enrichment",
      "Incident escalation and use-case development",
    ],
    deliverables: ["Investigation notes and triage outcomes", "Use-case and escalation documentation", "Improvement recommendations"],
    cta: "Explore SOC Solutions",
    faqs: [
      { q: "Do you provide ongoing SOC support?", a: "The coverage model (advisory, project-based, retainer or managed) and hours are defined per engagement. We state exactly what is covered before work starts." },
      governanceFaq,
    ],
  },
  {
    slug: "incident-response",
    title: "Incident Response",
    short: "Support organizations responding to cybersecurity incidents through structured investigation, containment and recovery guidance.",
    icon: "siren",
    seoTitle: "Incident Response Support",
    overview: "Support organizations responding to cybersecurity incidents through structured investigation, containment and recovery guidance.",
    problems: [
      "You suspect or have confirmed a security incident and need structured help.",
      "You need guidance on containment while preserving evidence.",
      "You want clear post-incident recommendations to prevent a repeat.",
    ],
    scope: [
      "Incident identification and initial assessment",
      "Threat containment guidance",
      "Investigation and evidence-preservation coordination",
      "Digital forensics coordination, if offered",
      "Recovery support",
      "Post-incident recommendations",
    ],
    deliverables: ["Incident summary", "Timeline and findings", "Recovery and post-incident recommendations"],
    cta: "Contact Incident Response Team",
    faqs: [
      { q: "Is response available around the clock?", a: "Availability and response times depend on the engagement agreed with you. We do not promise coverage that is not specified in your agreement." },
      governanceFaq,
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
