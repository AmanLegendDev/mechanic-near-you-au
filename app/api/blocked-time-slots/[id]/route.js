import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import BlockedTimeSlot from "@/models/BlockedTimeSlot";

export async function DELETE(
  req,
  { params }
) {
  try {

    await connectDB();

    const { id } = await params;

    const blockedSlot =
      await BlockedTimeSlot.findByIdAndDelete(
        id
      );

    if (!blockedSlot) {

      return NextResponse.json(
        {
          error: "Time slot not found",
        },
        {
          status: 404,
        }
      );

    }

    return NextResponse.json({
      success: true,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to delete blocked slot",
      },
      {
        status: 500,
      }
    );

  }
}