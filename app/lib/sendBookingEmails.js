import { getTransporter } from "./nodemailer";

import {
  adminBookingTemplate,
  bookingCompletedTemplate,
  bookingCancelledTemplate,
} from "./emailTemplates";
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
   
    console.error("Email Error:", error);
  }
}

export async function sendBookingCompletedEmail(booking) {
  try {
    if (!booking.email) return;

    const transporter = getTransporter();

    await transporter.sendMail({
      from: `"Mechanic Near You" <${process.env.SMTP_USER}>`,
      to: booking.email,
      subject: "✅ Your Booking Has Been Completed",
      html: bookingCompletedTemplate(booking),
    });
  } catch (error) {
    console.error(
      "Completed Email Error:",
      error
    );
  }
}


export async function sendBookingCancelledEmail(booking) {
  try {
    if (!booking.email) return;

    const transporter = getTransporter();

    await transporter.sendMail({
      from: `"Mechanic Near You" <${process.env.SMTP_USER}>`,
      to: booking.email,
      subject: "❌ Your Booking Has Been Cancelled",
      html: bookingCancelledTemplate(booking),
    });
  } catch (error) {
    console.error(
      "Cancelled Email Error:",
      error
    );
  }
}