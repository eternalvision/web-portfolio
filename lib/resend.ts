import { Resend } from "resend";
import type { ContactInput } from "@lib/validations";
import { getConfig } from "@lib/config";
import { themeColors } from "@constants/theme.generated";

let client: Resend | null = null;

export const getResend = (): Resend | null => {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  if (!client) client = new Resend(key);
  return client;
};

const cfg = getConfig();
const TO_EMAIL = process.env.CONTACT_TO_EMAIL || cfg.resendTo;
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || cfg.resendFrom;

const OPPORTUNITY_LABELS: Record<string, string> = {
  full_time: "Full-time role",
  contract: "Contract / Freelance",
  tech_lead: "Technical lead",
  consulting: "Consulting / Advisory",
  other: "Other",
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildHtml = (data: ContactInput) => {
  const opportunity = OPPORTUNITY_LABELS[data.opportunity] ?? data.opportunity;
  const rows: Array<[string, string]> = [
    ["Name", data.name],
    ["Email", data.email],
    ["Company", data.company || "—"],
    ["Opportunity", opportunity],
  ];
  const meta = rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid ${themeColors.renderDivider};color:${themeColors.ink3};font-size:12px;letter-spacing:0.08em;text-transform:uppercase;width:130px;vertical-align:top;">${label}</td>
        <td style="padding:10px 0;border-bottom:1px solid ${themeColors.renderDivider};color:${themeColors.ink};font-size:15px;vertical-align:top;">${escapeHtml(value)}</td>
      </tr>`,
    )
    .join("");

  return `<!doctype html><html><body style="margin:0;background:${themeColors.emailBg};padding:32px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:${themeColors.emailCard};border:1px solid ${themeColors.renderBorder};border-radius:18px;overflow:hidden;">
      <tr><td style="padding:28px 32px 8px;">
        <div style="font-family:ui-monospace,Menlo,monospace;font-size:11px;letter-spacing:0.18em;color:${themeColors.accent};text-transform:uppercase;">// new inbound</div>
        <h1 style="margin:10px 0 4px;color:${themeColors.ink};font-size:22px;font-weight:600;letter-spacing:-0.02em;">New message from your site</h1>
        <p style="margin:0;color:${themeColors.ink2};font-size:13px;">Someone reached out through the contact form.</p>
      </td></tr>
      <tr><td style="padding:16px 32px 4px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${meta}</table></td></tr>
      <tr><td style="padding:20px 32px 32px;">
        <div style="font-family:ui-monospace,Menlo,monospace;font-size:11px;letter-spacing:0.12em;color:${themeColors.ink3};text-transform:uppercase;margin-bottom:10px;">Message</div>
        <div style="color:${themeColors.emailCopy};font-size:15px;line-height:1.65;white-space:pre-wrap;background:${themeColors.emailMessage};border:1px solid ${themeColors.renderBorder};border-radius:12px;padding:16px 18px;">${escapeHtml(data.message)}</div>
      </td></tr>
      <tr><td style="padding:0 32px 28px;"><div style="border-top:1px solid ${themeColors.renderDivider};padding-top:16px;color:${themeColors.ink4};font-size:12px;">Reply directly to this email to reach ${escapeHtml(data.name)}.</div></td></tr>
    </table></body></html>`;
};

export const sendContactEmail = async (data: ContactInput) => {
  const resend = getResend();
  if (!resend) return { ok: false as const, reason: "not_configured" as const };

  const opportunity = OPPORTUNITY_LABELS[data.opportunity] ?? data.opportunity;
  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: TO_EMAIL,
    replyTo: data.email,
    subject: `${data.name} · ${opportunity}`,
    html: buildHtml(data),
    text: `New message from your site\n\nName: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || "—"}\nOpportunity: ${opportunity}\n\n${data.message}`,
  });

  if (error) return { ok: false as const, reason: "send_failed" as const };
  return { ok: true as const };
};
