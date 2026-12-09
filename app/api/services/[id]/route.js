import { NextResponse } from "next/server";

import { connectDB } from "@/app/lib/db";

import Service from "@/models/Service";
import { pingIndexNow } from "@/app/lib/indexNow";

export async function GET(
  req,
  { params }
) {
  try {
    await connectDB();

    const { id } =
      await params;

    const service =
      await Service.findById(id);

    if (!service) {
      return NextResponse.json(
        {
          error:
            "Service not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(
      service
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

export async function PATCH(
  req,
  { params }
) {
  try {
    await connectDB();

    const { id } =
      await params;

    const body =
      await req.json();

   const service =
  await Service.findByIdAndUpdate(
    id,
    {
      ...body,

      startingPrice:
        body.startingPrice
          ? Number(
              body.startingPrice
            )
          : undefined,

      displayOrder:
        body.displayOrder
          ? Number(
              body.displayOrder
            )
          : undefined,
    },
    {
      returnDocument:
        "after",
    }
  );

    if (!service) {
      return NextResponse.json(
        {
          error:
            "Service not found",
        },
        {
          status: 404,
        }
      );
    }

    if (service.slug) {
      await pingIndexNow([`/services/${service.slug}`]);
    }

    return NextResponse.json({
      success: true,
      service,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error:
          "Update failed",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(
  req,
  { params }
) {
  try {
    await connectDB();

    const { id } =
      await params;

    const service =
      await Service.findByIdAndDelete(
        id
      );

    if (!service) {
      return NextResponse.json(
        {
          error:
            "Service not found",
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
          "Delete failed",
      },
      {
        status: 500,
      }
    );
  }
}