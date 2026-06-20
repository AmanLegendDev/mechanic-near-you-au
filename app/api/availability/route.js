import { NextResponse } from "next/server";

import { connectDB } from "@/app/lib/db";

import BlockedDate from "@/models/BlockedDate";

export async function GET() {
  try {

    await connectDB();

    const dates =
      await BlockedDate.find()
        .sort({
          date: 1,
        });

    return NextResponse.json(
      dates
    );

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to fetch dates",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(
  req
) {
  try {

    await connectDB();

    const body =
      await req.json();

    const exists =
      await BlockedDate.findOne({
        date:
          body.date,
      });

    if (exists) {
      return NextResponse.json(
        {
          error:
            "Date already blocked",
        },
        {
          status: 400,
        }
      );
    }

    const blockedDate =
      await BlockedDate.create({
        date:
          body.date,
      });

    return NextResponse.json({
      success: true,
      blockedDate,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to block date",
      },
      {
        status: 500,
      }
    );
  }
}