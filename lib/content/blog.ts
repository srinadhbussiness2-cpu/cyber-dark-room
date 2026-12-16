/**
 * Blog categories and planned topics from blueprint section 7.
 * `posts` is empty on purpose: add real articles here (or connect a CMS) —
 * the blog page and homepage automatically show them when present.
 */
export type Post = { slug: string; title: string; category: string; date: string; excerpt: string };

export const posts: Post[] = [];

export const blogCategories: { name: string; topics: string[]; relatedHref: string }[] = [
  { name: "Web Security", topics: ["OWASP Top 10 explained", "Secure authentication basics", "Common web risks"], relatedHref: "/courses/web-vapt" },
  { name: "API Security", topics: ["API authentication", "Authorization testing", "API risk fundamentals"], relatedHref: "/courses/api-security" },
  { name: "Bug Bounty", topics: ["Responsible disclosure", "Report writing", "Beginner research workflow"], relatedHref: "/services/bug-bounty" },
  { name: "SOC", topics: ["SOC Analyst L1 roadmap", "Log analysis", "Alert triage"], relatedHref: "/courses/soc-l1-ai" },
  { name: "Networking", topics: ["TCP/IP basics", "DNS", "Ports and protocols", "Network security"], relatedHref: "/services/network-security" },
  { name: "Career", topics: ["Cybersecurity learning roadmap", "Portfolio projects", "Interview preparation"], relatedHref: "/courses" },
];
