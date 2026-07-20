import { NextResponse } from "next/server";

import { connectDB } from "@/app/lib/db";
import BlockedDate from "@/models/BlockedDate";
import Blog from "@/models/Blog";

import Booking from "@/models/Booking";
import Service from "@/models/Service";

export async function GET() {
  try {
    await connectDB();

    const pendingBookings =
      await Booking.countDocuments({
        status: "pending",
      });
      const totalBlogs =
  await Blog.countDocuments();

    const completedBookings =
      await Booking.countDocuments({
        status: "completed",
      });

      const bookedBookings =
  await Booking.countDocuments({
    status: "booked",
  });

    const cancelledBookings =
      await Booking.countDocuments({
        status: "cancelled",
      });

    const totalBookings =
      await Booking.countDocuments();

    const totalServices =
      await Service.countDocuments();

      const blockedDates =
  await BlockedDate.countDocuments();

    return NextResponse.json({
      pendingBookings,
      completedBookings,
      cancelledBookings,
      totalBookings,
      totalServices,
      totalBlogs,
      blockedDates,
        bookedBookings,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error: "Server Error",
      },
      {
        status: 500,
      }
    );
  }
}