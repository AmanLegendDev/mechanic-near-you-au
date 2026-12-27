import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Lead from "@/models/Lead";

export const runtime = "nodejs";

const STATUSES = ["new", "called", "booked", "no-answer", "not-interested"];

// Admin only (middleware blocks non-admins): update a lead's status.
export async function PATCH(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json().catch(() => ({}));
    const status = String(body.status || "");

    if (!STATUSES.includes(status)) {
      return NextResponse.json({ success: false, message: "Invalid status" }, { status: 400 });
    }

    await connectDB();
    const lead = await Lead.findByIdAndUpdate(id, { status }, { new: true }).lean();

    if (!lead) {
      return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, lead });
  } catch (error) {
    console.error("Lead update error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
