import type { ZodTypeAny } from "zod";
import { fieldErrors } from "@/lib/validation";
import { allow } from "@/lib/ratelimit";
import { notifyTeam, storeEnquiry, type EnquiryKind } from "@/lib/adapters";

const MAX_BODY_BYTES = 20_000;

/** Shared handler for both enquiry routes. Never logs personal data. */
export async function handleEnquiry(req: Request, kind: EnquiryKind, schema: ZodTypeAny): Promise<Response> {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(`${kind}:${ip}`)) {
    return Response.json({ ok: false, error: "Too many submissions. Please try again later." }, { status: 429 });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return Response.json({ ok: false, error: "Request too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing; send nothing.
  if (typeof body === "object" && body && typeof (body as { website?: unknown }).website === "string" && (body as { website: string }).website.length > 0) {
    return Response.json({ ok: true });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 422 });
  }

  const { website: _omit, ...data } = parsed.data as Record<string, unknown>;
  void _omit;
  try {
    await storeEnquiry({ kind, data });
    await notifyTeam({ kind, data });
  } catch {
    return Response.json({ ok: false, error: "We could not send your enquiry. Please try again or contact us directly." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
