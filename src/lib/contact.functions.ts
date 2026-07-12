import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const SERVICES = [
  "No-code website / portfolio",
  "Excel dashboard / data analysis",
  "AI content & automation",
  "RAG / workflow integration",
  "LinkedIn optimization",
  "Special needs support / consultation",
  "Hire / full-time role",
] as const;

// Basic spam heuristics: too many links, suspicious keywords.
const SPAM_URL_RE = /(https?:\/\/|www\.)/gi;
const SPAM_KEYWORDS =
  /\b(viagra|casino|crypto airdrop|seo services|bitcoin|forex|loan offer|nude|porn)\b/i;

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  service: z.enum(SERVICES, { message: "Please choose a service" }),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters")
    .max(2000, "Message is too long"),
  // Honeypot — must be empty. Bots typically fill every field.
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
  // Time the form was rendered (ms epoch). Submissions faster than ~2s are bots.
  renderedAt: z.number().int().positive(),
});

export type ContactInput = z.input<typeof ContactSchema>;

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown) => ContactSchema.parse(raw))
  .handler(async ({ data }) => {
    const elapsed = Date.now() - data.renderedAt;
    if (elapsed < 2000) {
      // Too fast to be human.
      throw new Error("Submission rejected. Please try again.");
    }
    if (elapsed > 1000 * 60 * 60 * 6) {
      throw new Error("This form has expired. Please refresh and try again.");
    }

    const linkCount = (data.message.match(SPAM_URL_RE) ?? []).length;
    if (linkCount > 2 || SPAM_KEYWORDS.test(data.message)) {
      throw new Error("Your message was flagged as spam. Please rephrase.");
    }

    // Log the lead server-side. Wire an email provider here when available.
    console.log("[contact] new lead", {
      name: data.name,
      email: data.email,
      company: data.company || null,
      service: data.service,
      messagePreview: data.message.slice(0, 200),
    });

    return { ok: true as const, receivedAt: new Date().toISOString() };
  });
