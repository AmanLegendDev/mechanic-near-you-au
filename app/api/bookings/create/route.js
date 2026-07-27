import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Counter from "@/models/Counter";
import { getMelbourneTomorrow } from "@/app/lib/timezone";

import Booking from "@/models/Booking";
import Service from "@/models/Service";
import BlockedDate from "@/models/BlockedDate";
import BlockedTimeSlot from "@/models/BlockedTimeSlot";
import { sendBookingEmails } from "@/app/lib/sendBookingEmails";
export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    
const tomorrow = getMelbourneTomorrow();

if (
  !body.preferredDate ||
  body.preferredDate < tomorrow
) {
  return NextResponse.json(
    {
      error:
        "Please select tomorrow or a future date.",
    },
    {
      status: 400,
    }
  );
}

if (!body.preferredTime) {
  return NextResponse.json(
    {
      error: "Please select a preferred time.",
    },
    {
      status: 400,
    }
  );
}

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

const blockedSlot =
  await BlockedTimeSlot.findOne({
    date: body.preferredDate,
    slot: body.preferredTime,
  });

if (blockedSlot) {
  return NextResponse.json(
    {
      error:
        "This time slot has been blocked by the administrator.",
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
  $nin: ["cancelled"],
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