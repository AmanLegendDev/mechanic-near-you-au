import { getTransporter } from "./nodemailer";

import { adminBookingTemplate } from "./emailTemplates";

export async function sendBookingEmails(booking) {
  try {
    const transporter = getTransporter();

    await transporter.sendMail({
      from: `"Mechanic Near You" <${process.env.SMTP_USER}>`,

      to: process.env.ADMIN_EMAIL,

      subject: "🚗 New Booking Received",

      html: adminBookingTemplate(booking),
    });
  } catch (error) {
    console.error("Email Error:", error);
  }
}