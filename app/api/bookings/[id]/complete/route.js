import { NextResponse } from "next/server";

import { connectDB } from "@/app/lib/db";

import Booking from "@/models/Booking";

export async function PATCH(
  req,
  { params }
) {
  try {
    await connectDB();

    const booking =
      await Booking.findByIdAndUpdate(
        params.id,
        {
          status: "completed",
          completedAt:
            new Date(),
        },
        {
          new: true,
        }
      );

    return NextResponse.json(
      booking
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