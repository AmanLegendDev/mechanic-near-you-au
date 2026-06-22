import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";

export async function DELETE(
  req,
  context
) {
  try {

    const { id } =
      await context.params;

    await connectDB();

    const deletedBlog =
      await Blog.findByIdAndDelete(
        id
      );

    return NextResponse.json({
      success: true,
      deletedBlog,
    });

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