import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const bookingSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(200),
  email: z.string().trim().email("Please enter a valid email address.").max(320),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number.")
    .max(50)
    .regex(/^[+\d][\d\s()./-]*$/, "Please enter a valid phone number."),
  service: z.string().trim().min(1).max(120),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date.")
    .optional(),
  preferredTime: z.string().trim().max(40).optional(),
  message: z.string().trim().max(2000).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export type BookingResult = {
  /** The request is persisted and will not be lost, even if mail failed. */
  saved: boolean;
  /** Whether the clinic inbox was successfully notified. */
  notified: boolean;
  /** Whether the patient received their confirmation copy. */
  confirmationSent: boolean;
};

/**
 * Handles an appointment request from /contact.
 *
 * The request is written to booking_requests first and email is sent
 * best-effort afterwards. Previously this function only called Resend, so an
 * unset RESEND_API_KEY threw and the enquiry was lost with no record anywhere.
 */
export const submitBookingRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => bookingSchema.parse(input))
  .handler(async ({ data }): Promise<BookingResult> => {
    const [{ supabaseAdmin }, mail] = await Promise.all([
      import("@/integrations/supabase/client.server"),
      import("./email.server"),
    ]);

    const { error } = await supabaseAdmin.from("booking_requests").insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      service: data.service,
      preferred_date: data.preferredDate ?? null,
      preferred_time: data.preferredTime || "No preference",
      message: data.message || null,
    });

    if (error) {
      // Nothing was stored, so surface this -- the visitor needs to know to call.
      throw new Error(`Could not save your request: ${error.message}`);
    }

    const preferredDate = data.preferredDate || "No preference";
    const preferredTime = data.preferredTime || "No preference";

    const staffMail = await mail.sendMail({
      to: mail.STAFF_INBOX,
      replyTo: data.email,
      subject: `New appointment request from ${data.name}`,
      html: mail.renderEmail(
        "New booking request",
        `<table style="border-collapse:collapse;font-size:14px;">
           ${mail.renderRows([
             ["Name", data.name],
             ["Email", data.email],
             ["Phone", data.phone],
             ["Service", data.service],
             ["Preferred date", preferredDate],
             ["Preferred time", preferredTime],
             ["Message", data.message || "No additional notes"],
           ])}
         </table>`,
      ),
    });

    const confirmation = await mail.sendMail({
      to: data.email,
      subject: "We received your appointment request — Shine Ark Dental",
      html: mail.renderEmail(
        `Thanks, ${data.name.split(" ")[0]} — we've got your request.`,
        `<p style="margin:0 0 16px;">Our team will call you to confirm the exact slot within the day. Here's what you sent us:</p>
         <table style="border-collapse:collapse;font-size:14px;">
           ${mail.renderRows([
             ["Service", data.service],
             ["Preferred date", preferredDate],
             ["Preferred time", preferredTime],
           ])}
         </table>
         <p style="margin:20px 0 0;color:#64748b;font-size:13px;">
           Need us sooner, or something urgent? Call the clinic directly and we'll fit you in.
         </p>`,
      ),
    });

    if (!staffMail.ok) {
      // The lead is safe in the database; log loudly so it gets picked up.
      console.error("[booking] staff notification failed:", staffMail.error);
    }
    if (!confirmation.ok) {
      console.error("[booking] patient confirmation failed:", confirmation.error);
    }

    return { saved: true, notified: staffMail.ok, confirmationSent: confirmation.ok };
  });
