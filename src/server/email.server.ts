/**
 * Shared transactional-email helpers.
 *
 * Server-only: this module reads secrets from process.env and must never be
 * imported from a route file or component. Import it from inside a
 * createServerFn handler (`await import("./email.server")`) or from another
 * *.server.ts module.
 */

/** Address the clinic's notification mail is sent to. */
export const STAFF_INBOX =
  process.env["BOOKING_NOTIFICATION_EMAIL"] || "shinearkdentalpvtltd@gmail.com";

/**
 * Verified Resend sender. `onboarding@resend.dev` is Resend's shared sandbox
 * address -- it only delivers to the account owner, so a real domain must be
 * configured via RESEND_FROM before launch.
 */
export const MAIL_FROM =
  process.env["RESEND_FROM"] || "Shine Ark Dental <onboarding@resend.dev>";

/** Escapes text for interpolation into an HTML email body. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Renders a label/value table, escaping every value. */
export function renderRows(rows: Array<[string, string]>): string {
  return rows
    .map(
      ([label, value]) =>
        `<tr>
           <td style="padding:6px 16px 6px 0;color:#64748b;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
           <td style="padding:6px 0;color:#0f172a;font-weight:600;">${escapeHtml(value)}</td>
         </tr>`,
    )
    .join("");
}

/** Wraps body HTML in the shared shell. `title` is escaped; `body` is not. */
export function renderEmail(title: string, body: string): string {
  return `<div style="font-family:-apple-system,Segoe UI,Arial,sans-serif;line-height:1.6;color:#0f172a;max-width:560px;">
  <h2 style="margin:0 0 16px;font-size:20px;">${escapeHtml(title)}</h2>
  ${body}
</div>`;
}

export type MailResult = { ok: true } | { ok: false; error: string };

/**
 * Sends one email and reports the outcome instead of throwing.
 *
 * Callers persist the submission first and treat mail as best-effort, so a
 * missing API key or a Resend outage degrades to "we have the lead but nobody
 * was paged" rather than losing the enquiry outright.
 */
export async function sendMail(options: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<MailResult> {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) return { ok: false, error: "RESEND_API_KEY is not configured." };

  try {
    const { Resend } = await import("resend");
    const response = await new Resend(apiKey).emails.send({
      from: MAIL_FROM,
      to: options.to,
      subject: options.subject,
      html: options.html,
      ...(options.replyTo ? { replyTo: options.replyTo } : {}),
    });

    if (response.error) {
      return { ok: false, error: response.error.message || "Resend rejected the message." };
    }
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Unknown mail error." };
  }
}
