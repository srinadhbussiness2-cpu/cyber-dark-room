/**
 * Pluggable delivery for enquiries. Each adapter is a no-op (demo mode) unless
 * its environment variables are present, so the site runs before any account
 * is set up. See .env.example and database/schema.sql.
 */
export type EnquiryKind = "business" | "student";
export type EnquiryRecord = { kind: EnquiryKind; data: Record<string, unknown> };

export async function storeEnquiry(rec: EnquiryRecord): Promise<void> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  const table = rec.kind === "business" ? "business_enquiries" : "student_enquiries";
  // Database columns are snake_case; form fields are camelCase.
  const row: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(rec.data)) {
    if (k === "consent") continue;
    row[k.replace(/[A-Z]/g, (c) => "_" + c.toLowerCase())] = v;
  }
  const res = await fetch(`${url}/rest/v1/${table}`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ ...row, status: "new" }),
  });
  if (!res.ok) throw new Error(`Storage failed (${res.status})`);
}

export async function notifyTeam(rec: EnquiryRecord): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = rec.kind === "business" ? process.env.ENQUIRY_TO_BUSINESS : process.env.ENQUIRY_TO_STUDENT;
  if (!apiKey || !from || !to) return;
  const lines = Object.entries(rec.data)
    .filter(([k]) => k !== "consent" && k !== "website")
    .map(([k, v]) => `${k}: ${String(v ?? "")}`)
    .join("\n");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject: `New ${rec.kind} enquiry – CyberDarkRoom`, text: lines }),
  });
  if (!res.ok) throw new Error(`Email failed (${res.status})`);
}
