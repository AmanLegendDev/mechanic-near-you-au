import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Booking from "@/models/Booking";

export async function PATCH(
  req,
  context
) {
  try {
    await connectDB();

    const { id } =
      await context.params;

    const { status } =
      await req.json();

    const booking =
      await Booking.findByIdAndUpdate(
        id,
        {
          status,

          ...(status ===
          "completed"
            ? {
                completedAt:
                  new Date(),
              }
            : {}),
        },
        {
          returnDocument:
            "after",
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
    console.log(error);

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