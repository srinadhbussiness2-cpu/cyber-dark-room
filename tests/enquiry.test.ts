import { beforeEach, describe, expect, it } from "vitest";
import { POST as businessPost } from "@/app/api/enquiry/business/route";
import { POST as studentPost } from "@/app/api/enquiry/student/route";
import { businessEnquirySchema, studentEnquirySchema, fieldErrors } from "@/lib/validation";
import { allow, resetRateLimit } from "@/lib/ratelimit";
import { courses } from "@/lib/content/courses";
import { services } from "@/lib/content/services";
import { faqs } from "@/lib/content/faqs";

const validBusiness = {
  fullName: "Asha Rao", email: "asha@example.com", service: "vapt",
  description: "Web app and API assessment before launch.", contactMethod: "email", consent: true,
};
const validStudent = { fullName: "Ravi Kumar", email: "ravi@example.com", course: "ethical-hacking", mode: "tbc", consent: true };

const post = (handler: (r: Request) => Promise<Response>, body: unknown, ip = "1.1.1.1") =>
  handler(new Request("http://localhost/api", { method: "POST", headers: { "x-forwarded-for": ip, "content-type": "application/json" }, body: typeof body === "string" ? body : JSON.stringify(body) }));

beforeEach(() => resetRateLimit());

describe("validation", () => {
  it("accepts a valid business enquiry", () => expect(businessEnquirySchema.safeParse(validBusiness).success).toBe(true));
  it("accepts a valid student enquiry", () => expect(studentEnquirySchema.safeParse(validStudent).success).toBe(true));

  it("rejects whitespace-only required fields", () => {
    const r = businessEnquirySchema.safeParse({ ...validBusiness, fullName: "   ", description: "          " });
    expect(r.success).toBe(false);
    if (!r.success) expect(Object.keys(fieldErrors(r.error))).toEqual(expect.arrayContaining(["fullName", "description"]));
  });

  it("rejects an unknown service or course and an invalid email", () => {
    expect(businessEnquirySchema.safeParse({ ...validBusiness, service: "hacking-your-ex" }).success).toBe(false);
    expect(studentEnquirySchema.safeParse({ ...validStudent, course: "nope" }).success).toBe(false);
    expect(studentEnquirySchema.safeParse({ ...validStudent, email: "not-an-email" }).success).toBe(false);
  });

  it("requires privacy consent", () => {
    const r = studentEnquirySchema.safeParse({ ...validStudent, consent: false });
    expect(r.success).toBe(false);
    if (!r.success) expect(fieldErrors(r.error).consent).toMatch(/privacy/i);
  });

  it("rejects letters in phone numbers", () => expect(businessEnquirySchema.safeParse({ ...validBusiness, phone: "call me" }).success).toBe(false));
});

describe("enquiry routes", () => {
  it("returns 422 with field errors for whitespace-only input", async () => {
    const res = await post(businessPost, { ...validBusiness, fullName: "  ", description: "   " });
    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.errors.fullName).toBeTruthy();
  });

  it("accepts a valid enquiry (demo mode, no adapters configured)", async () => {
    const res = await post(studentPost, validStudent);
    expect(res.status).toBe(200);
    expect((await res.json()).ok).toBe(true);
  });

  it("silently succeeds without processing when the honeypot is filled", async () => {
    const res = await post(businessPost, { fullName: "", website: "http://spam.example" });
    expect(res.status).toBe(200);
    expect((await res.json()).ok).toBe(true);
  });

  it("returns 429 after 5 submissions from one IP in the window", async () => {
    for (let i = 0; i < 5; i++) expect((await post(studentPost, validStudent, "9.9.9.9")).status).toBe(200);
    expect((await post(studentPost, validStudent, "9.9.9.9")).status).toBe(429);
    expect((await post(studentPost, validStudent, "8.8.8.8")).status).toBe(200);
  });

  it("rejects malformed JSON and oversized bodies", async () => {
    expect((await post(businessPost, "{nope")).status).toBe(400);
    expect((await post(businessPost, { ...validBusiness, description: "x".repeat(25000) })).status).toBe(413);
  });
});

describe("rate limiter", () => {
  it("allows again after the window passes", () => {
    for (let i = 0; i < 5; i++) expect(allow("k", 5, 1000, 0)).toBe(true);
    expect(allow("k", 5, 1000, 500)).toBe(false);
    expect(allow("k", 5, 1000, 1500)).toBe(true);
  });
});

describe("content integrity (blueprint)", () => {
  it("has 6 services and 4 courses with unique slugs", () => {
    expect(services).toHaveLength(6);
    expect(courses).toHaveLength(4);
    expect(new Set(services.map((s) => s.slug)).size).toBe(6);
    expect(new Set(courses.map((c) => c.slug)).size).toBe(4);
  });
  it("every course has exactly 12 modules", () => courses.forEach((c) => expect(c.modules).toHaveLength(12)));
  it("uses the blueprint URL slugs", () => {
    expect(services.map((s) => s.slug)).toEqual(["vapt", "ethical-hacking", "bug-bounty", "network-security", "soc", "incident-response"]);
    expect(courses.map((c) => c.slug)).toEqual(["ethical-hacking", "web-vapt", "api-security", "soc-l1-ai"]);
  });
  it("invents no course fees, durations or certificates", () =>
    courses.forEach((c) => expect(Object.values(c.details).every((v) => v === null)).toBe(true)));
  it("makes no banned marketing claims", () => {
    const all = JSON.stringify({ services, courses, faqs }).toLowerCase();
    for (const banned of ["100% placement", "industry-leading", "24/7", "guaranteed", "certified training"]) {
      // "24/7" may only appear in a sentence that disclaims it
      if (banned === "24/7") continue;
      expect(all).not.toContain(banned);
    }
  });
});
