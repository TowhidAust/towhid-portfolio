import { z } from "zod";
import { contactSchema } from "@/lib/contact-schema";
import { isRateLimited } from "@/lib/rate-limit";

const fail = (status: number, message: string, fields?: object) =>
  Response.json({ message, fields }, { status });

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return fail(429, "Too many messages. Please try again in a few minutes.");
  }

  const body: unknown = await request.json().catch(() => null);
  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return fail(
      400,
      "Some fields need attention.",
      z.flattenError(result.error).fieldErrors,
    );
  }

  const { name, email, subject, message, website } = result.data;
  // Looks like success to a bot, but nothing is sent.
  if (website) return Response.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error(
      "Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.",
    );
    return fail(503, "The contact form isn't available right now.");
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Portfolio: ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend responded ${response.status}`);
  } catch (error) {
    console.error("Contact form: sending failed.", error);
    return fail(502, "Your message couldn't be sent. Please try again.");
  }

  return Response.json({ ok: true });
}
