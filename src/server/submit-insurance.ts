import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const optionalDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .optional();

const insuranceSchema = z.object({
  fullName: z.string().trim().min(1, "Please enter your full name.").max(200),
  dateOfBirth: optionalDate,
  email: z.string().trim().email("Please enter a valid email address.").max(320),
  phone: z.string().trim().min(6, "Please enter a valid phone number.").max(50),
  carrier: z.string().trim().min(1).max(100),
  memberId: z.string().trim().min(1, "Please enter your member ID.").max(100),
  groupNumber: z.string().trim().max(100).optional(),
  subscriberName: z.string().trim().max(200).optional(),
  subscriberDob: optionalDate,
  relationshipToSubscriber: z.string().trim().max(50).optional(),
  notes: z.string().trim().max(2000).optional(),
});

export type InsuranceInput = z.infer<typeof insuranceSchema>;

/**
 * Handles a benefits check from /insurance.
 *
 * This used to be an anon-key insert straight from the browser with no
 * notification, so a submission sat in Postgres until somebody thought to look.
 * It now runs server-side and pages the clinic inbox.
 */
export const submitInsuranceVerification = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => insuranceSchema.parse(input))
  .handler(async ({ data }): Promise<{ saved: boolean; notified: boolean }> => {
    const [{ supabaseAdmin }, mail] = await Promise.all([
      import("@/integrations/supabase/client.server"),
      import("./email.server"),
    ]);

    const { error } = await supabaseAdmin.from("insurance_verifications").insert({
      full_name: data.fullName,
      date_of_birth: data.dateOfBirth ?? null,
      email: data.email,
      phone: data.phone,
      carrier: data.carrier,
      member_id: data.memberId,
      group_number: data.groupNumber || null,
      subscriber_name: data.subscriberName || null,
      subscriber_dob: data.subscriberDob ?? null,
      relationship_to_subscriber: data.relationshipToSubscriber || null,
      notes: data.notes || null,
      status: "pending",
    });

    if (error) {
      throw new Error(`Could not save your details: ${error.message}`);
    }

    const staffMail = await mail.sendMail({
      to: mail.STAFF_INBOX,
      replyTo: data.email,
      subject: `Insurance verification request — ${data.fullName} (${data.carrier})`,
      html: mail.renderEmail(
        "New insurance verification request",
        `<table style="border-collapse:collapse;font-size:14px;">
           ${mail.renderRows([
             ["Name", data.fullName],
             ["Date of birth", data.dateOfBirth || "Not provided"],
             ["Email", data.email],
             ["Phone", data.phone],
             ["Carrier", data.carrier],
             ["Member ID", data.memberId],
             ["Group number", data.groupNumber || "Not provided"],
             ["Relationship", data.relationshipToSubscriber || "Self"],
             ["Subscriber", data.subscriberName || "Same as patient"],
             ["Subscriber DOB", data.subscriberDob || "Not provided"],
             ["Notes", data.notes || "None"],
           ])}
         </table>
         <p style="margin:20px 0 0;color:#64748b;font-size:13px;">
           The patient was told to expect a benefits summary within 1 business day.
         </p>`,
      ),
    });

    if (!staffMail.ok) {
      console.error("[insurance] staff notification failed:", staffMail.error);
    }

    return { saved: true, notified: staffMail.ok };
  });
