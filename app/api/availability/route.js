import { NextResponse } from "next/server";
import Booking from "@/models/Booking";
import { connectDB } from "@/app/lib/db";
import BlockedTimeSlot from "@/models/BlockedTimeSlot";

import BlockedDate from "@/models/BlockedDate";

export async function GET() {
  try {

    await connectDB();

   const blockedDates =
  await BlockedDate.find().sort({
    date: 1,
  });

const bookedSlots =
  await Booking.find(
    {
      status: {
        $ne: "cancelled",
      },
    },
    {
      preferredDate: 1,
      preferredTime: 1,
      _id: 0,
    }
  );

  const blockedTimeSlots =
await BlockedTimeSlot.find(
  {},
  {
    date:1,
    slot:1,
    _id:1,
  }
);

return NextResponse.json({
  blockedDates,
  blockedTimeSlots,
  bookedSlots,
});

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

      const { date, slots } = body;

    

let blockedDate = null;

if (!slots || slots.length === 0) {

  const exists =
    await BlockedDate.findOne({ date });

  if (exists) {
    return NextResponse.json(
      {
        error: "Date already blocked",
      },
      {
        status: 400,
      }
    );
  }

  blockedDate =
    await BlockedDate.create({
      date,
    });

} else {

  const existingSlots =
    await BlockedTimeSlot.find({
      date,
      slot: { $in: slots },
    });

  if (existingSlots.length > 0) {
    return NextResponse.json(
      {
        error: "One or more selected slots are already blocked.",
      },
      {
        status: 400,
      }
    );
  }

  await BlockedTimeSlot.insertMany(
    slots.map((slot) => ({
      date,
      slot,
    }))
  );

}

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