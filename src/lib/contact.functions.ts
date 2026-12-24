import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSubmissionSchema = z.object({
  name: z.string().trim().min(1, "Please add your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  message: z
    .string()
    .trim()
    .min(10, "Please write a short message (at least 10 characters).")
    .max(5000),
  website: z.string().max(200).optional(),
});

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    // A filled hidden field indicates an automated submission. Do not store it.
    if (data.website) return { success: true as const };

    const submission = {
      name: data.name,
      email: data.email.toLowerCase(),
      message: data.message,
    };

    const smtpHost = process.env["SMTP_HOST"];
    const smtpPort = Number(process.env["SMTP_PORT"]);
    const smtpUser = process.env["SMTP_USER"];
    const smtpPassword = process.env["SMTP_PASSWORD"];
    const notificationEmail = process.env["CONTACT_NOTIFICATION_EMAIL"];
    const missingEmailSettings = [
      ...(!smtpHost ? ["SMTP_HOST"] : []),
      ...(!process.env["SMTP_PORT"] ? ["SMTP_PORT"] : []),
      ...(!smtpUser ? ["SMTP_USER"] : []),
      ...(!smtpPassword ? ["SMTP_PASSWORD"] : []),
      ...(!notificationEmail ? ["CONTACT_NOTIFICATION_EMAIL"] : []),
    ];

    if (missingEmailSettings.length > 0) {
      console.error(
        `Contact submission could not be emailed. Missing SMTP settings: ${missingEmailSettings.join(", ")}`,
      );
      throw new Error(
        "Our contact form email is not configured yet. Please contact us directly by email.",
      );
    }

    if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
      console.error("Contact submission could not be emailed because SMTP_PORT is invalid.");
      throw new Error(
        "Our contact form email is temporarily unavailable. Please contact us directly by email.",
      );
    }

    try {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPassword },
      });

      await transporter.sendMail({
        from: smtpUser,
        to: notificationEmail,
        replyTo: submission.email,
        subject: "New portfolio contact form submission",
        text: `Name: ${submission.name}\nEmail: ${submission.email}\n\nMessage:\n${submission.message}`,
      });
    } catch (mailError) {
      console.error("Contact submission email could not be delivered", mailError);
      throw new Error(
        "Your message could not be sent right now. Please try again or contact us directly by email.",
      );
    }

    return { success: true as const };
  });
