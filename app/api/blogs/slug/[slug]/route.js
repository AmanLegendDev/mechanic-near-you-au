import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";

export async function GET(
  req,
  context
) {
  try {

    const { slug } =
      await context.params;

    await connectDB();

    const blog =
      await Blog.findOne({
        slug,
      });

    return NextResponse.json(
      blog
    );

  } catch (error) {

    return NextResponse.json(
      {
        error:
          error.message,
      },
      {
        status: 500,
      }
    );

  }
}