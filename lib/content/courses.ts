export type Course = {
  slug: string;
  title: string;
  outcome: string;
  overview: string;
  objectives: string[];
  modules: string[]; // exactly 12, in order
  tools: string[];
  projects: string;
  seoTitle: string;
  /** Confirmed-only values. Leave null until the company confirms them. */
  details: {
    level: string | null;
    duration: string | null;
    mode: string | null;
    schedule: string | null;
    fee: string | null;
    prerequisites: string | null;
    certificate: string | null;
  };
};

const unconfirmed = {
  level: null, duration: null, mode: null, schedule: null, fee: null, prerequisites: null, certificate: null,
};

export const courses: Course[] = [
  {
    slug: "ethical-hacking",
    title: "Ethical Hacking",
    outcome: "Learn the fundamentals of authorized security testing, from reconnaissance to reporting.",
    overview:
      "Learn ethical hacking fundamentals, security concepts, reconnaissance, vulnerability discovery and authorized penetration testing.",
    objectives: [
      "Explain core cybersecurity, networking and Linux concepts used in security work",
      "Describe the legal boundaries of ethical hacking and why written authorization matters",
      "Perform information gathering, reconnaissance, scanning and enumeration in a lab",
      "Identify common web vulnerabilities in a deliberately vulnerable application",
      "Document findings in a clear security report",
    ],
    modules: [
      "Introduction to Cybersecurity",
      "Networking Fundamentals",
      "Linux Fundamentals",
      "Ethical Hacking Concepts and Legal Boundaries",
      "Information Gathering",
      "Reconnaissance",
      "Scanning and Enumeration",
      "Web Security Fundamentals",
      "Common Vulnerabilities",
      "Security Tools",
      "Practical Security Labs",
      "Reporting and Documentation",
    ],
    tools: ["Kali Linux", "Nmap", "Burp Suite", "Wireshark", "OWASP ZAP"],
    projects:
      "Lab network reconnaissance, security assessment of a deliberately vulnerable web app, vulnerability identification and report preparation.",
    seoTitle: "Ethical Hacking Training – Course & Syllabus",
    details: { ...unconfirmed },
  },
  {
    slug: "web-vapt",
    title: "Web Application VAPT",
    outcome: "Identify, validate, document and report web application vulnerabilities using practical testing methodologies.",
    overview:
      "Learn to identify, validate, document and report web application vulnerabilities using practical security testing methodologies.",
    objectives: [
      "Understand how web applications, HTTP and HTTPS work",
      "Use Burp Suite and browser developer tools to inspect and test traffic",
      "Recognise OWASP web security risks, including XSS, SQL injection and access-control flaws",
      "Test authentication, authorization and business logic in a lab application",
      "Validate a finding safely and write a professional VAPT report",
    ],
    modules: [
      "Web Application Fundamentals",
      "HTTP and HTTPS",
      "Browser Developer Tools",
      "Burp Suite Fundamentals",
      "OWASP Web Security Risks",
      "Authentication and Authorization",
      "Cross-Site Scripting (XSS)",
      "SQL Injection Fundamentals",
      "File Upload Vulnerabilities",
      "Access Control Testing",
      "Business Logic Vulnerabilities",
      "Security Reporting",
    ],
    tools: ["Burp Suite", "OWASP ZAP", "Nmap", "Kali Linux", "Browser developer tools"],
    projects:
      "Test a lab application, assess authentication and access control, validate a finding safely and write a professional VAPT report.",
    seoTitle: "Web Application VAPT Training – Course & Syllabus",
    details: { ...unconfirmed },
  },
  {
    slug: "api-security",
    title: "API Security Testing",
    outcome: "Understand API architecture, authentication, authorization and the most common API security weaknesses.",
    overview: "Understand API architecture, authentication, authorization and common API security weaknesses.",
    objectives: [
      "Explain REST API architecture, HTTP methods, status codes and JSON structures",
      "Describe API authentication approaches, including JWT fundamentals",
      "Test authorization, including broken object level authorization, in a lab",
      "Review rate limiting and other OWASP API security risks",
      "Report API vulnerabilities clearly",
    ],
    modules: [
      "API Fundamentals",
      "REST API Architecture",
      "HTTP Methods and Status Codes",
      "JSON and Request Structures",
      "API Authentication",
      "JWT Fundamentals",
      "Authorization Testing",
      "OWASP API Security Risks",
      "Broken Object Level Authorization",
      "Rate Limiting",
      "API Security Testing",
      "API Vulnerability Reporting",
    ],
    tools: ["Postman", "Burp Suite", "OWASP ZAP", "Swagger", "curl"],
    projects: "REST API assessment in a lab, authentication and authorization validation, rate-limit review and API security report.",
    seoTitle: "API Security Testing Course – Syllabus",
    details: { ...unconfirmed },
  },
  {
    slug: "soc-l1-ai",
    title: "SOC L1 With AI",
    outcome: "Learn SOC fundamentals and build skills to monitor, investigate and respond to security alerts with AI-assisted workflows.",
    overview: "Learn SOC fundamentals and develop skills to monitor, investigate and respond to security alerts with AI-assisted workflows.",
    objectives: [
      "Describe how a security operations center works and what a Level 1 analyst does",
      "Read operating system logs and monitor events in a SIEM",
      "Investigate, classify and document alerts and incidents",
      "Use threat intelligence to enrich investigations",
      "Apply AI-assisted workflows while verifying AI output yourself",
    ],
    modules: [
      "Introduction to SOC",
      "Cybersecurity Fundamentals",
      "Networking for SOC",
      "Operating System Logs",
      "SIEM Fundamentals",
      "Log Monitoring",
      "Alert Investigation",
      "Incident Classification",
      "Threat Intelligence",
      "Security Incident Handling",
      "AI-Assisted SOC Workflows",
      "SOC Reporting and Documentation",
    ],
    tools: ["Splunk", "Microsoft Sentinel", "Wireshark", "VirusTotal", "Selected AI-assisted analysis tools"],
    projects:
      "SIEM dashboard analysis, log investigation, phishing alert triage simulation, threat-intelligence enrichment and incident documentation.",
    seoTitle: "SOC Analyst L1 Training With AI – Course & Syllabus",
    details: { ...unconfirmed },
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export const trainingSafetyNote =
  "All offensive security exercises must use intentionally vulnerable labs, owned systems or environments for which written authorization has been granted. AI output must be verified by learners and must not be treated as authoritative evidence.";
