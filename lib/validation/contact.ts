import { z } from "zod";

/**
 * Enquiry types offered by the contact form.
 *
 * Exported so the form's <Select> and this schema can never drift apart — the
 * options rendered are literally the values the schema accepts.
 */
export const INQUIRY_OPTIONS = [
  "Request a Proposal",
  "Academic Research Enquiry",
  "Research Partnership Enquiry",
  "General Business Enquiry",
] as const;

export const contactSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters")
    .max(80, "First name is too long"),
  lastName: z
    .string()
    .trim()
    .min(2, "Last name must be at least 2 characters")
    .max(80, "Last name is too long"),
  email: z.string().trim().email("Please enter a valid work email address"),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number")
    .max(30, "Please enter a valid phone number"),
  company: z.string().trim().max(120, "Company name is too long").optional(),
  inquiry: z.enum(INQUIRY_OPTIONS, {
    error: "Please select what your enquiry is about",
  }),
  message: z.string().trim().max(2000, "Message must be 2000 characters or fewer").optional(),
  // Honeypot: real users never fill this hidden field. Deliberately permissive —
  // rejecting it here would fail validation and hand the bot an explicit error,
  // which defeats the purpose. The API route detects a non-empty value and
  // returns a silent success instead. Oversized payloads are already capped by
  // the route's body-size limit, so no max() is needed.
  website: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
