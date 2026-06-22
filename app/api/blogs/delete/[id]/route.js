import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";

export async function DELETE(
  req,
  { params }
) {

  try {

    await connectDB();

    await Blog.findByIdAndDelete(
      params.id
    );

    return NextResponse.json({
      success: true,
    });

  } catch (error) {

    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}