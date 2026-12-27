import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Lead from "@/models/Lead";
import { getTransporter } from "@/app/lib/nodemailer";

export const runtime = "nodejs";

const escapeHtml = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Australian phone: 10 digits starting with 0, or +61 followed by 9 digits.
const normalisePhone = (value) => {
  const digits = String(value || "").replace(/[^\d+]/g, "");
  if (/^0\d{9}$/.test(digits)) return digits;
  if (/^\+61\d{9}$/.test(digits)) return `0${digits.slice(3)}`;
  if (/^61\d{9}$/.test(digits)) return `0${digits.slice(2)}`;
  return null;
};

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));

    // Honeypot field: real visitors never fill it in.
    if (body.company) {
      return NextResponse.json({ success: true });
    }

    const name = String(body.name || "").trim().slice(0, 80);
    const phone = normalisePhone(body.phone);
    const suburb = String(body.suburb || "").trim().slice(0, 60);
    const issue = String(body.issue || "").trim().slice(0, 600);
    const page = String(body.page || "").trim().slice(0, 200);

    if (name.length < 2) {
      return NextResponse.json(
        { success: false, message: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!phone) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid Australian phone number." },
        { status: 400 }
      );
    }

    await connectDB();

    // Ignore exact repeats from the same number within 10 minutes.
    const recent = await Lead.findOne({
      phone,
      createdAt: { $gte: new Date(Date.now() - 10 * 60 * 1000) },
    });

    if (!recent) {
      await Lead.create({ name, phone, suburb, issue, page });

      try {
        const transporter = getTransporter();
        await transporter.sendMail({
          from: `"Mechanic Near You" <${process.env.SMTP_USER}>`,
          to: process.env.ADMIN_EMAIL,
          subject: `📞 Call-back request: ${name}${suburb ? ` (${suburb})` : ""}`,
          html: `
            <h2>New call-back request</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
            <p><strong>Suburb:</strong> ${escapeHtml(suburb) || "-"}</p>
            <p><strong>What they need:</strong><br>${escapeHtml(issue).replace(/\n/g, "<br>") || "-"}</p>
            <p><strong>Sent from page:</strong> ${escapeHtml(page) || "-"}</p>
            <p>Please call them back as soon as possible.</p>
          `,
        });
      } catch (error) {
        console.error("Lead email error:", error);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead create error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please call 0406 396 397." },
      { status: 500 }
    );
  }
}

// Admin only (middleware blocks non-admins): list call-back requests.
export async function GET() {
  try {
    await connectDB();
    const leads = await Lead.find({}).sort({ createdAt: -1 }).limit(500).lean();
    return NextResponse.json({ success: true, leads });
  } catch (error) {
    console.error("Lead list error:", error);
    return NextResponse.json({ success: false, leads: [] }, { status: 500 });
  }
}
