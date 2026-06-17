import { NextResponse } from "next/server";
import { connectDB } from "../../lib/db";
import Service from "@/models/Service";

export async function GET() {
  try {
    await connectDB();

    const services = await Service.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      services,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const {
      title,
      description,
      image,
      featured,
    } = body;

    if (!title || !description || !image) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Title, Description and Image are required",
        },
        { status: 400 }
      );
    }

    const service = await Service.create({
      title,
      description,
      image,
      featured: featured || false,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Service created successfully",
        service,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}