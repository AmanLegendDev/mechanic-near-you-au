import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Booking from "@/models/Booking";

import {
  sendBookingCompletedEmail,
  sendBookingCancelledEmail,
  sendBookingAcceptedEmail
} from "@/app/lib/sendBookingEmails";

export async function PATCH(req, context) {
  try {
    await connectDB();

    const { id } = await context.params;

    const body = await req.json();

    const updateData = {
      customerName: body.customerName,
      phone: body.phone,
      email: body.email,

      vehicleMake: body.vehicleMake,
      vehicleModel: body.vehicleModel,
      vehicleYear: body.vehicleYear,

      registrationNumber:
        body.registrationNumber,

      preferredDate:
        body.preferredDate,

      preferredTime:
        body.preferredTime,

      serviceName:
        body.serviceName,

      address: body.address,
      suburb: body.suburb,
      postcode: body.postcode,
      state: body.state,

      issueDescription:
        body.issueDescription,

      status: body.status,
    };

    if (body.status === "completed") {
      updateData.completedAt =
        new Date();
    }

    if (
      body.status !== "completed"
    ) {
      updateData.completedAt =
        null;
    }

    const existingBooking =
  await Booking.findById(id);

if (!existingBooking) {
  return NextResponse.json(
    {
      error: "Booking not found",
    },
    {
      status: 404,
    }
  );
}

    const booking =
  await Booking.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );

if (!booking) {
  return NextResponse.json(
    {
      error: "Booking not found",
    },
    {
      status: 404,
    }
  );
}

if (
  existingBooking.status !== "booked" &&
  booking.status === "booked"
) {
  await sendBookingAcceptedEmail(booking);
}

if (
  existingBooking.status !== "completed" &&
  booking.status === "completed"
) {
  await sendBookingCompletedEmail(booking);
}

if (
  existingBooking.status !== "cancelled" &&
  booking.status === "cancelled"
) {
  await sendBookingCancelledEmail(booking);
}


    return NextResponse.json({
      success: true,
      booking,
    });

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