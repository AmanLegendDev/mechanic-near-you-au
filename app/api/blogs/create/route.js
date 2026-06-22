import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";

export async function POST(req) {

  try {

    await connectDB();

    const body = await req.json();

    const blog =
      await Blog.create(body);

    return NextResponse.json(
      blog,
      { status: 201 }
    );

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