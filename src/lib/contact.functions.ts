import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

const SERVICES = [
  "Excel dashboard design",
  "Data cleaning and preparation",
  "KPI reporting and visualization",
  "Spreadsheet review and quality checks",
  "Data analyst role or contract",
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
  // Where on the site the form was submitted from (e.g. "contact_section", "/pricing").
  source: z.string().trim().max(100).optional().or(z.literal("")),
  // Preferred session date (YYYY-MM-DD), optional.
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date")
    .optional()
    .or(z.literal("")),
});

export type ContactInput = z.input<typeof ContactSchema>;

async function hashIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode(`contact-lead:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown) => ContactSchema.parse(raw))
  .handler(async ({ data }) => {
    const elapsed = Date.now() - data.renderedAt;
    if (elapsed < 2000) {
      throw new Error("Submission rejected. Please try again.");
    }
    if (elapsed > 1000 * 60 * 60 * 6) {
      throw new Error("This form has expired. Please refresh and try again.");
    }

    const linkCount = (data.message.match(SPAM_URL_RE) ?? []).length;
    if (linkCount > 2 || SPAM_KEYWORDS.test(data.message)) {
      throw new Error("Your message was flagged as spam. Please rephrase.");
    }

    // Capture request metadata server-side.
    const request = getRequest();
    const headers = request?.headers;
    const referrer = headers?.get("referer") ?? null;
    const userAgent = headers?.get("user-agent") ?? null;
    const rawIp =
      headers?.get("cf-connecting-ip") ??
      headers?.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      headers?.get("x-real-ip") ??
      null;
    const ipHash = rawIp ? await hashIp(rawIp) : null;

    // Persist the lead. Load the admin client inside the handler — the
    // client.server module must never ship to the browser bundle.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: inserted, error } = await supabaseAdmin
      .from("contact_leads")
      .insert({
        name: data.name,
        email: data.email,
        company: data.company || null,
        service: data.service,
        preferred_date: data.preferredDate || null,
        message: data.message,
        source: data.source?.trim() || "contact_section",
        referrer: referrer?.slice(0, 500) ?? null,
        user_agent: userAgent?.slice(0, 500) ?? null,
        ip_hash: ipHash,
      })
      .select("id, created_at")
      .single();

    if (error) {
      console.error("[contact] failed to store lead", error);
      throw new Error("We couldn't save your message. Please try again.");
    }

    console.log("[contact] new lead", {
      id: inserted.id,
      email: data.email,
      service: data.service,
      source: data.source || "contact_section",
    });

    return { ok: true as const, id: inserted.id, receivedAt: inserted.created_at };
  });
