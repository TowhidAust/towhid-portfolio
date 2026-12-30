import { z } from "zod";

const singleLine = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(2, `Enter your ${label}.`)
    .max(max, `Keep your ${label} under ${max} characters.`)
    .regex(/^[^\r\n]*$/, "Use a single line.");

/** Shared by the form and the API route, so both apply the same rules. */
export const contactSchema = z.object({
  name: singleLine("name", 100),
  email: z.email("Enter a valid email address.").max(200),
  subject: singleLine("subject", 150),
  message: z
    .string()
    .trim()
    .min(20, "Write at least 20 characters so I have some context.")
    .max(5000, "Keep the message under 5,000 characters."),
  /** Honeypot: hidden from people, often filled in by bots. */
  website: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
