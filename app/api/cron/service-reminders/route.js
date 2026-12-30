import { NextResponse } from "next/server";

import { connectDB } from "@/app/lib/db";
import Booking from "@/models/Booking";
import { getTransporter } from "@/app/lib/nodemailer";
import { serviceReminderTemplate } from "@/app/lib/emailTemplates";
import { reminderToken } from "@/app/lib/reminderToken";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SITE_URL = "https://www.mechanicnearyou.com.au";
const DAY = 24 * 60 * 60 * 1000;

// Send a reminder when a completed job is 330 to 345 days old. The window
// lets a missed daily run catch up without sending anything twice.
const MIN_AGE_DAYS = 330;
const MAX_AGE_DAYS = 345;
const MAX_PER_RUN = 40;

function isAuthorised(req) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const header = req.headers.get("authorization") || "";
  return header === `Bearer ${secret}`;
}

/**
 * GET /api/cron/service-reminders
 * Called once a day by .github/workflows/service-reminders.yml.
 * Add ?dry=1 to see who would get an email without sending anything.
 */
export async function GET(req) {
  if (!process.env.CRON_SECRET) {
    return NextResponse.json(
      { success: false, message: "CRON_SECRET is not set on the server." },
      { status: 503 }
    );
  }

  if (!isAuthorised(req)) {
    return NextResponse.json({ success: false }, { status: 401 });
  }

  const dryRun = new URL(req.url).searchParams.get("dry") === "1";

  await connectDB();

  const now = Date.now();
  const candidates = await Booking.find({
    status: "completed",
    email: { $exists: true, $ne: "" },
    reminderOptOut: { $ne: true },
    reminderSentAt: { $exists: false },
    completedAt: {
      $gte: new Date(now - MAX_AGE_DAYS * DAY),
      $lte: new Date(now - MIN_AGE_DAYS * DAY),
    },
  })
    .sort({ completedAt: 1 })
    .limit(MAX_PER_RUN)
    .lean();

  const sent = [];
  const skipped = [];
  const seenEmails = new Set();

  for (const booking of candidates) {
    const email = String(booking.email || "").trim().toLowerCase();

    if (!email || seenEmails.has(email)) {
      skipped.push({ id: String(booking._id), reason: "duplicate email" });
      continue;
    }
    seenEmails.add(email);

    // Skip if this customer has opted out on any booking, or has already
    // booked again since this job (they don't need a reminder).
    const [optedOut, newer] = await Promise.all([
      Booking.exists({ email: booking.email, reminderOptOut: true }),
      Booking.exists({
        email: booking.email,
        createdAt: { $gt: booking.completedAt },
        status: { $ne: "cancelled" },
      }),
    ]);

    if (optedOut || newer) {
      skipped.push({
        id: String(booking._id),
        reason: optedOut ? "opted out" : "booked again",
      });
      if (!dryRun) {
        await Booking.updateOne(
          { _id: booking._id },
          { $set: { reminderSentAt: new Date(0) } }
        );
      }
      continue;
    }

    if (dryRun) {
      sent.push({ id: String(booking._id), service: booking.serviceName });
      continue;
    }

    const token = reminderToken(booking._id);
    const unsubscribeUrl = `${SITE_URL}/api/unsubscribe?b=${booking._id}&t=${token}`;
    const bookUrl = `${SITE_URL}/book-service?utm_source=reminder&utm_medium=email&utm_campaign=service_reminder`;

    try {
      const transporter = getTransporter();
      await transporter.sendMail({
        from: `"Mechanic Near You" <${process.env.SMTP_USER}>`,
        to: booking.email,
        subject: "Your car service is nearly due",
        html: serviceReminderTemplate(booking, { bookUrl, unsubscribeUrl }),
        headers: {
          "List-Unsubscribe": `<${unsubscribeUrl}>`,
        },
      });

      await Booking.updateOne(
        { _id: booking._id },
        { $set: { reminderSentAt: new Date() } }
      );

      sent.push({ id: String(booking._id), service: booking.serviceName });
    } catch (error) {
      console.error("Service reminder email failed:", error);
      skipped.push({ id: String(booking._id), reason: "send failed" });
    }
  }

  return NextResponse.json({
    success: true,
    dryRun,
    checked: candidates.length,
    sent: sent.length,
    skipped: skipped.length,
    details: { sent, skipped },
  });
}
