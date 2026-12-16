import { z } from "zod";
import { services } from "@/lib/content/services";
import { courses } from "@/lib/content/courses";

const trimmed = (min: number, max: number, label: string) =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(min, `${label} is required`)
    .max(max, `${label} is too long`);

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, "Too long")
    .optional()
    .transform((v) => (v ? v : undefined));

const email = z
  .string({ error: "Email is required" })
  .trim()
  .min(1, "Email is required")
  .max(254, "Email is too long")
  .email("Enter a valid email address");

const phone = z
  .string()
  .trim()
  .max(20, "Phone number is too long")
  .regex(/^[+()\-\s\d]*$/, "Use digits, spaces, + ( ) or - only")
  .optional()
  .transform((v) => (v ? v : undefined));

const consent = z.literal(true, { error: "Please acknowledge the privacy notice" });

/** Honeypot: real users never fill this hidden field. */
const honeypot = z.string().max(0).optional();

export const serviceSlugs = services.map((s) => s.slug);
export const courseSlugs = courses.map((c) => c.slug);

export const businessEnquirySchema = z.object({
  fullName: trimmed(2, 100, "Full name"),
  company: optionalText(150),
  email,
  phone,
  service: z.enum(serviceSlugs, { error: "Choose a service" }),
  description: trimmed(10, 3000, "Project description"),
  contactMethod: z.enum(["email", "phone", "whatsapp"], { error: "Choose a contact method" }),
  consent,
  website: honeypot,
});

export const studentEnquirySchema = z.object({
  fullName: trimmed(2, 100, "Student name"),
  email,
  phone,
  course: z.enum(courseSlugs, { error: "Choose a course" }),
  background: optionalText(300),
  mode: z.enum(["online", "offline", "tbc"], { error: "Choose a training mode" }),
  message: optionalText(2000),
  consent,
  website: honeypot,
});

export type BusinessEnquiry = z.infer<typeof businessEnquirySchema>;
export type StudentEnquiry = z.infer<typeof studentEnquirySchema>;

/** Flatten zod errors into { field: message } for the UI. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
