"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import type { ZodTypeAny } from "zod";
import { businessEnquirySchema, fieldErrors, studentEnquirySchema } from "@/lib/validation";
import { services } from "@/lib/content/services";
import { courses } from "@/lib/content/courses";

const DEMO = process.env.NEXT_PUBLIC_DEMO_MODE === "1";

type Errors = Record<string, string>;

const inputCls = "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-brand-dark";

function Field({ id, label, required, error, hint, children }: { id: string; label: string; required?: boolean; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label} {required ? <span className="text-red-700" aria-hidden="true">*</span> : <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} role="alert" className="mt-1 text-sm font-medium text-red-700">Error: {error}</p>}
    </div>
  );
}

function useEnquiry(endpoint: string, schema: ZodTypeAny) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending" || status === "done") return; // prevent duplicate submissions
    const fd = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = {};
    fd.forEach((v, k) => { payload[k] = typeof v === "string" ? v : ""; });
    payload.consent = fd.get("consent") === "on";

    const parsed = schema.safeParse(payload);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      setStatus("idle");
      setMessage("Please correct the highlighted fields.");
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    setMessage("");
    try {
      if (DEMO) {
        await new Promise((r) => setTimeout(r, 600));
      } else {
        const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        const json = await res.json().catch(() => ({}));
        if (res.status === 422 && json.errors) { setErrors(json.errors); setStatus("idle"); setMessage("Please correct the highlighted fields."); return; }
        if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      }
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }
  return { errors, status, message, onSubmit, formRef };
}

function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
    </div>
  );
}

function ConsentField({ error }: { error?: string }) {
  return (
    <div>
      <label className="flex items-start gap-3 text-sm text-ink">
        <input type="checkbox" name="consent" aria-invalid={!!error} aria-describedby={error ? "consent-error" : undefined} className="mt-0.5 h-4 w-4 rounded border-line accent-brand-dark" />
        <span>
          I have read the <Link href="/privacy-policy" className="font-semibold text-brand-dark underline">Privacy Policy</Link> and agree that CyberDarkRoom may use these details to respond to my enquiry.
        </span>
      </label>
      {error && <p id="consent-error" role="alert" className="mt-1 text-sm font-medium text-red-700">Error: {error}</p>}
    </div>
  );
}

function SubmitRow({ status, message, label }: { status: string; message: string; label: string }) {
  return (
    <div>
      <button type="submit" disabled={status === "sending"} className="inline-flex items-center justify-center rounded-lg bg-brand-dark px-6 py-3 text-sm font-semibold text-white hover:bg-brand-darker disabled:cursor-not-allowed disabled:opacity-60">
        {status === "sending" ? "Sending…" : label}
      </button>
      <p role="status" aria-live="polite" className={`mt-3 text-sm ${status === "error" ? "font-medium text-red-700" : "text-muted"}`}>{message}</p>
    </div>
  );
}

function Success({ children }: { children: ReactNode }) {
  return (
    <div role="status" className="rounded-xl border border-brand bg-brand-tint p-6">
      <CheckCircle2 className="mb-2 h-7 w-7 text-brand-dark" aria-hidden="true" />
      <p className="font-semibold text-navy">Thank you — your enquiry has been received.</p>
      <p className="mt-1 text-sm text-ink">{children}</p>
      {DEMO && <p className="mt-3 text-xs font-medium text-muted">Preview mode: nothing was actually sent.</p>}
    </div>
  );
}

const err = (e: Errors, k: string) => ({ "aria-invalid": !!e[k], "aria-describedby": e[k] ? `${k}-error` : undefined });

export function BusinessForm({ defaultService }: { defaultService?: string }) {
  const { errors: e, status, message, onSubmit, formRef } = useEnquiry("/api/enquiry/business", businessEnquirySchema);
  if (status === "done") return <Success>Our team will reply using your preferred contact method.</Success>;
  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative space-y-5" aria-label="Business enquiry form">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="b-fullName" label="Full name" required error={e.fullName}><input id="b-fullName" name="fullName" autoComplete="name" className={inputCls} {...err(e, "fullName")} /></Field>
        <Field id="b-company" label="Company" error={e.company}><input id="b-company" name="company" autoComplete="organization" className={inputCls} /></Field>
        <Field id="b-email" label="Business email" required error={e.email}><input id="b-email" name="email" type="email" autoComplete="email" className={inputCls} {...err(e, "email")} /></Field>
        <Field id="b-phone" label="Phone number" error={e.phone}><input id="b-phone" name="phone" type="tel" autoComplete="tel" className={inputCls} /></Field>
      </div>
      <Field id="b-service" label="Service required" required error={e.service}>
        <select id="b-service" name="service" defaultValue={defaultService ?? ""} className={inputCls} {...err(e, "service")}>
          <option value="" disabled>Select a service</option>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
        </select>
      </Field>
      <Field id="b-description" label="Project description" required error={e.description} hint="Briefly describe the scope and your objectives. Please do not include passwords or secrets.">
        <textarea id="b-description" name="description" rows={5} className={inputCls} {...err(e, "description")} />
      </Field>
      <Field id="b-contactMethod" label="Preferred contact method" required error={e.contactMethod}>
        <select id="b-contactMethod" name="contactMethod" defaultValue="" className={inputCls} {...err(e, "contactMethod")}>
          <option value="" disabled>Select one</option>
          <option value="email">Email</option><option value="phone">Phone</option><option value="whatsapp">WhatsApp</option>
        </select>
      </Field>
      <ConsentField error={e.consent} />
      <SubmitRow status={status} message={message} label="Send business enquiry" />
    </form>
  );
}

export function StudentForm({ defaultCourse }: { defaultCourse?: string }) {
  const { errors: e, status, message, onSubmit, formRef } = useEnquiry("/api/enquiry/student", studentEnquirySchema);
  if (status === "done") return <Success>Our training team will share course details with you.</Success>;
  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative space-y-5" aria-label="Student enquiry form">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="s-fullName" label="Student name" required error={e.fullName}><input id="s-fullName" name="fullName" autoComplete="name" className={inputCls} {...err(e, "fullName")} /></Field>
        <Field id="s-email" label="Email" required error={e.email}><input id="s-email" name="email" type="email" autoComplete="email" className={inputCls} {...err(e, "email")} /></Field>
        <Field id="s-phone" label="Phone number" error={e.phone}><input id="s-phone" name="phone" type="tel" autoComplete="tel" className={inputCls} /></Field>
        <Field id="s-course" label="Course interested in" required error={e.course}>
          <select id="s-course" name="course" defaultValue={defaultCourse ?? ""} className={inputCls} {...err(e, "course")}>
            <option value="" disabled>Select a course</option>
            {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
          </select>
        </Field>
      </div>
      <Field id="s-background" label="Current education / experience" error={e.background}><input id="s-background" name="background" className={inputCls} /></Field>
      <Field id="s-mode" label="Training mode" required error={e.mode}>
        <select id="s-mode" name="mode" defaultValue="tbc" className={inputCls} {...err(e, "mode")}>
          <option value="online">Online</option><option value="offline">Offline</option><option value="tbc">To be confirmed</option>
        </select>
      </Field>
      <Field id="s-message" label="Message" error={e.message}><textarea id="s-message" name="message" rows={4} className={inputCls} /></Field>
      <ConsentField error={e.consent} />
      <SubmitRow status={status} message={message} label="Send course enquiry" />
    </form>
  );
}

/** Reads ?course=… and ?service=… from the URL to pre-select dropdowns. */
export function EnquiryForms() {
  const params = useSearchParams();
  const course = params.get("course") ?? undefined;
  const service = params.get("service") ?? undefined;
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <section id="business" aria-labelledby="business-h" className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
        <p className="eyebrow">For organizations</p>
        <h2 id="business-h" className="text-2xl font-bold">Business enquiry</h2>
        <p className="mb-6 mt-2 text-sm text-muted">Request a consultation or quote for a security service.</p>
        <BusinessForm defaultService={service && services.some((s) => s.slug === service) ? service : undefined} />
      </section>
      <section id="student" aria-labelledby="student-h" className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
        <p className="eyebrow">For students and learners</p>
        <h2 id="student-h" className="text-2xl font-bold">Student enquiry</h2>
        <p className="mb-6 mt-2 text-sm text-muted">Ask about course details, schedules and enrollment.</p>
        <StudentForm defaultCourse={course && courses.some((c) => c.slug === course) ? course : undefined} />
      </section>
    </div>
  );
}
