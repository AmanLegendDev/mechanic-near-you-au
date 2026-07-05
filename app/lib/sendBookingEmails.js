import { getTransporter } from "./nodemailer";

import { adminBookingTemplate } from "./emailTemplates";
console.log("SMTP_USER:", process.env.SMTP_USER);
console.log("SMTP_PASS:", process.env.SMTP_PASS ? "FOUND" : "MISSING");
console.log("SMTP_HOST:", process.env.SMTP_HOST);
console.log("ADMIN_EMAIL:", process.env.ADMIN_EMAIL);
export async function sendBookingEmails(booking) {
  try {
    console.log("SMTP_USER:", process.env.SMTP_USER);
    console.log(
      "SMTP_PASS:",
      process.env.SMTP_PASS ? "FOUND" : "MISSING"
    );
    console.log("SMTP_HOST:", process.env.SMTP_HOST);
    console.log("ADMIN_EMAIL:", process.env.ADMIN_EMAIL);

    const transporter = getTransporter();

    await transporter.sendMail({
      from: `"Mechanic Near You" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: "🚗 New Booking Received",
      html: adminBookingTemplate(booking),
    });
  } catch (error) {
     console.log("SMTP_USER:", process.env.SMTP_USER);
  console.log("SMTP_PASS:", process.env.SMTP_PASS ? "FOUND" : "MISSING");
  console.log("SMTP_HOST:", process.env.SMTP_HOST);
  console.log("ADMIN_EMAIL:", process.env.ADMIN_EMAIL);
    console.error("Email Error:", error);
  }
}