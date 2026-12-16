/** Which video and which signature sound belongs to each service / course. */
export const serviceFx: Record<string, { video: string; sfx: string; label: string }> = {
  vapt: { video: "svc-vapt", sfx: "crack", label: "VAPT" },
  "ethical-hacking": { video: "svc-ethical-hacking", sfx: "keys", label: "Ethical Hacking" },
  "bug-bounty": { video: "svc-bug-bounty", sfx: "lockon", label: "Bug Bounty" },
  "network-security": { video: "svc-network-security", sfx: "pulse", label: "Network Security" },
  soc: { video: "svc-soc", sfx: "ping", label: "SOC" },
  "incident-response": { video: "svc-incident-response", sfx: "alarm", label: "Incident Response" },
};

export const courseFx: Record<string, { video: string }> = {
  "ethical-hacking": { video: "course-ethical-hacking" },
  "web-vapt": { video: "course-web-vapt" },
  "api-security": { video: "course-api-security" },
  "soc-l1-ai": { video: "course-soc-l1-ai" },
};
