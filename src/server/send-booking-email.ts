import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";

type BookingEmailInput = {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
};

export const sendBookingEmail = createServerFn({ method: "POST" }).handler(
  async ({ data }: { data: BookingEmailInput }) => {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      throw new Error("RESEND_API_KEY is not configured.");
    }

    const resend = new Resend(apiKey);
    const preferredDate = data.preferredDate || "Not specified";
    const preferredTime = data.preferredTime || "Not specified";
    const message = data.message?.trim() || "No additional notes";

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
        <h2 style="margin-bottom: 12px;">New booking request</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Service:</strong> ${data.service}</p>
        <p><strong>Preferred date:</strong> ${preferredDate}</p>
        <p><strong>Preferred time:</strong> ${preferredTime}</p>
        <p><strong>Message:</strong> ${message}</p>
      </div>
    `;

    const response = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "shinearkdentalpvtltd@gmail.com",
      replyTo: data.email,
      subject: `New appointment request from ${data.name}`,
      html,
    });

    if (response.error) {
      throw new Error(response.error.message || "Failed to send email via Resend.");
    }

    return response;
  },
);
