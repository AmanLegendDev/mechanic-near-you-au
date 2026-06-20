import { NextResponse } from "next/server";

import { connectDB } from "@/app/lib/db";

import BlockedDate from "@/models/BlockedDate";

export async function DELETE(
  req,
  { params }
) {
  try {

    await connectDB();

    const { id } =
      await params;

    const blockedDate =
      await BlockedDate.findByIdAndDelete(
        id
      );

    if (!blockedDate) {

      return NextResponse.json(
        {
          error:
            "Date not found",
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
          "Failed to delete date",
      },
      {
        status: 500,
      }
    );

  }
}