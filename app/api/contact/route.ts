import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/site-config";

// Contact form → email, sent server-side over SMTP.
// Configure the SMTP_* and CONTACT_* variables in .env.local / Vercel.

const LIMITS = { name: 120, email: 200, phone: 40, service: 120, message: 5000 };

type Payload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  message?: unknown;
  botcheck?: unknown;
};

const clean = (value: unknown, max: number, singleLine = true) => {
  if (typeof value !== "string") return "";
  const v = singleLine ? value.replace(/[\r\n]+/g, " ") : value;
  return v.trim().slice(0, max);
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// Light per-IP throttle (best effort — resets when the server instance restarts).
const recent = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("[contact] SMTP is not configured (SMTP_HOST/USER/PASS).");
    return Response.json(
      { ok: false, error: "Email is not configured." },
      { status: 503 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field — pretend success, send nothing.
  if (body.botcheck) {
    return Response.json({ ok: true });
  }

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const phone = clean(body.phone, LIMITS.phone);
  const service = clean(body.service, LIMITS.service);
  const message = clean(body.message, LIMITS.message, false);

  if (!name || !isEmail(email) || !service || !message) {
    return Response.json(
      { ok: false, error: "Please fill in all required fields." },
      { status: 400 },
    );
  }

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const to = CONTACT_TO_EMAIL || siteConfig.contact.email;
  const from = CONTACT_FROM_EMAIL || SMTP_USER;
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone / WhatsApp", phone || "Not provided"],
    ["Service", service],
  ];

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${message}`;
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#0f172a;line-height:1.6">
      <h2 style="margin:0 0 12px;color:#08245b">New website inquiry</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="color:#64748b;padding-right:16px">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin:16px 0 4px;color:#64748b">Message</p>
      <p style="margin:0;white-space:pre-wrap">${escapeHtml(message)}</p>
    </div>`;

  try {
    await transporter.sendMail({
      from: `"${siteConfig.shortName} Website" <${from}>`,
      to,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `New inquiry: ${service} — ${name}`,
      text,
      html,
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[contact] Failed to send email:", error);
    return Response.json(
      { ok: false, error: "Could not send your message." },
      { status: 502 },
    );
  }
}
