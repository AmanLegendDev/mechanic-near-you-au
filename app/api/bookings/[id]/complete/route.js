import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Booking from "@/models/Booking";

export async function PATCH(
  req,
  { params }
) {
  try {
    await connectDB();

    const { status } =
      await req.json();

    const updateData = {
      status,
    };

    if (
      status === "completed"
    ) {
      updateData.completedAt =
        new Date();
    }

    const booking =
      await Booking.findByIdAndUpdate(
        params.id,
        updateData,
        {
          new: true,
        }
      );

    if (!booking) {
      return NextResponse.json(
        {
          error:
            "Booking not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(
      booking
    );
  } catch (error) {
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