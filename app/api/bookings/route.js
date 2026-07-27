import { NextResponse } from "next/server";

import { connectDB } from "@/app/lib/db";


import BlockedDate from "@/models/BlockedDate";
import BlockedTimeSlot from "@/models/BlockedTimeSlot";

import Booking from "@/models/Booking";

export async function GET() {
  try {
    await connectDB();

    

    const bookings =
      await Booking.find()
        .sort({
          createdAt: -1,
        });

    return NextResponse.json(
      bookings
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Server Error",
      },
      {
        status: 500,
      }
    );
  }
}