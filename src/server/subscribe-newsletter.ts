import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const subscribeSchema = z.object({
  email: z.string().trim().toLowerCase().email("Please enter a valid email address.").max(320),
  source: z.string().trim().max(60).optional(),
});

export type SubscribeResult = {
  /** False when the address was already on the list -- still a success for the UI. */
  isNew: boolean;
};

/**
 * Backs the footer newsletter form, which previously called preventDefault()
 * and discarded the address with no feedback to the visitor.
 *
 * Re-subscribing is idempotent: the unique index on lower(email) turns a repeat
 * signup into a no-op rather than an error, and re-activates an address that
 * had previously unsubscribed.
 */
export const subscribeToNewsletter = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => subscribeSchema.parse(input))
  .handler(async ({ data }): Promise<SubscribeResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: existing, error: lookupError } = await supabaseAdmin
      .from("newsletter_subscribers")
      .select("id, status")
      .eq("email", data.email)
      .maybeSingle();

    if (lookupError) {
      throw new Error(`Could not reach the mailing list: ${lookupError.message}`);
    }

    if (existing) {
      if (existing.status !== "subscribed") {
        const { error } = await supabaseAdmin
          .from("newsletter_subscribers")
          .update({ status: "subscribed", unsubscribed_at: null })
          .eq("id", existing.id);
        if (error) throw new Error(`Could not update your subscription: ${error.message}`);
      }
      return { isNew: false };
    }

    const { error } = await supabaseAdmin.from("newsletter_subscribers").insert({
      email: data.email,
      source: data.source || "site_footer",
      status: "subscribed",
    });

    if (error) {
      // A concurrent signup can still lose the unique-index race.
      if (error.code === "23505") return { isNew: false };
      throw new Error(`Could not add you to the list: ${error.message}`);
    }

    return { isNew: true };
  });
