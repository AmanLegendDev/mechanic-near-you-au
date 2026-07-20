import { getTransporter } from "./nodemailer";

import {
   bookingAcceptedTemplate,
  adminBookingTemplate,
  bookingCompletedTemplate,
  bookingCancelledTemplate,
} from "./emailTemplates";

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

export async function sendBookingAcceptedEmail(booking) {
  try {
    if (!booking.email) return;

    const transporter = getTransporter();

    await transporter.sendMail({
      from: `"Mechanic Near You" <${process.env.SMTP_USER}>`,
      to: booking.email,
      subject: "🎉 Your Booking Has Been Accepted",
      html: bookingAcceptedTemplate(booking),
    });

  } catch (error) {
    console.error(
      "Accepted Email Error:",
      error
    );
  }
}