import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Counter from "@/models/Counter";

import Booking from "@/models/Booking";
import Service from "@/models/Service";
import BlockedDate from "@/models/BlockedDate";
import { sendBookingEmails } from "@/app/lib/sendBookingEmails";
export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

      if (!body.serviceId) {
  return NextResponse.json(
    {
      error: "Please select a service",
    },
    {
      status: 400,
    }
  );
}

    const service =
      await Service.findById(
        body.serviceId
      );

    if (!service) {
      return NextResponse.json(
        {
          error: "Service not found",
        },
        {
          status: 404,
        }
      );
    }

  const counter =
await Counter.findOneAndUpdate(
  {
    name: "booking",
  },
  {
    $inc: {
      value: 1,
    },
  },
  {
    new: true,
    upsert: true,
  }
);

const bookingId = `BK-${String(
  counter.value
).padStart(6, "0")}`;


const blockedDate =
  await BlockedDate.findOne({
    date:
      body.preferredDate,
  });

if (blockedDate) {
  return NextResponse.json(
    {
      error:
        "Selected date is unavailable",
    },
    {
      status: 400,
    }
  );
}
const existingBooking =
  await Booking.findOne({
    preferredDate: body.preferredDate,
    preferredTime: body.preferredTime,
    status: {
      $ne: "cancelled",
    },
  });

if (existingBooking) {
  return NextResponse.json(
    {
      error:
        "This time slot is already booked. Please choose another available time.",
    },
    {
      status: 400,
    }
  );
}


    const booking =
  await Booking.create({
    bookingId,

    serviceId: service._id,
    serviceName: service.title,

    customerName:
      body.customerName,

    phone: body.phone,

    email: body.email,

    vehicleMake:
      body.vehicleMake,

    vehicleModel:
      body.vehicleModel,

    vehicleYear:
      body.vehicleYear,

      registrationNumber:
  body.registrationNumber,

    fuelType:
      body.fuelType,

    transmission:
      body.transmission,

    issueDescription:
      body.issueDescription,

      images:
  body.images || [],

video:
  body.video || "",

    preferredDate:
      body.preferredDate,

    preferredTime:
      body.preferredTime,

locationOnCall:
  body.locationOnCall,

    address:
      body.address,

    suburb:
      body.suburb,

    postcode:
      body.postcode,

    state:
      body.state,
  });

  try {
  await sendBookingEmails(booking);
} catch (error) {
  console.error("Failed to send booking emails:", error);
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
          "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}