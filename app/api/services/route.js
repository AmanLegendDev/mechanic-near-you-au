import { NextResponse } from "next/server";

import { connectDB } from "@/app/lib/db";

import Service from "@/models/Service";

export async function GET() {
  try {
    await connectDB();

    const services =
      await Service.find()
        .sort({
          displayOrder: 1,
          createdAt: -1,
        });

    return NextResponse.json(
      services
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to fetch services",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(req) {
  try {
    await connectDB();

    const body =
      await req.json();

    const service =
      await Service.create({
        title: body.title,

        slug: body.slug,

        shortDescription:
          body.shortDescription,

        description:
          body.description,

        featuredImage:
          body.featuredImage,

        gallery:
          body.gallery || [],

        estimatedTime:
          body.estimatedTime,

        startingPrice:
  Number(body.startingPrice),

        featured:
          body.featured,

        status:
          body.status,

        displayOrder:
  Number(body.displayOrder),

        serviceDetails:
          body.serviceDetails || [],
      });

    return NextResponse.json({
      success: true,
      service,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to create service",
      },
      {
        status: 500,
      }
    );
  }
}