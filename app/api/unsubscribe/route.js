import mongoose from "mongoose";

import { connectDB } from "@/app/lib/db";
import Booking from "@/models/Booking";
import { verifyReminderToken } from "@/app/lib/reminderToken";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function page(title, message, status = 200) {
  return new Response(
    `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head>
<body style="margin:0;padding:48px 20px;background:#050505;color:#fff;font-family:Arial,sans-serif;text-align:center;">
<h1 style="font-size:24px;">${title}</h1>
<p style="color:#a1a1aa;line-height:1.7;max-width:480px;margin:16px auto;">${message}</p>
<p><a href="https://www.mechanicnearyou.com.au" style="color:#60a5fa;">Back to Mechanic Near You</a></p>
</body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } }
  );
}

async function unsubscribe(req) {
  const url = new URL(req.url);
  const id = url.searchParams.get("b") || "";
  const token = url.searchParams.get("t") || "";

  if (!mongoose.isValidObjectId(id) || !verifyReminderToken(id, token)) {
    return page(
      "Link not valid",
      "This unsubscribe link isn't valid. Reply to our email or call 0406 396 397 and we'll remove you straight away.",
      400
    );
  }

  await connectDB();

  const booking = await Booking.findById(id).select("email").lean();

  if (booking?.email) {
    await Booking.updateMany(
      { email: booking.email },
      { $set: { reminderOptOut: true } }
    );
  } else if (booking) {
    await Booking.updateOne({ _id: id }, { $set: { reminderOptOut: true } });
  }

  return page(
    "You're unsubscribed",
    "You won't get any more service reminder emails from Mechanic Near You. You can still book any time on 0406 396 397."
  );
}

export async function GET(req) {
  return unsubscribe(req);
}

// One-click unsubscribe from email apps (List-Unsubscribe).
export async function POST(req) {
  return unsubscribe(req);
}
