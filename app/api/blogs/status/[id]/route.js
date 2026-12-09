import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";
import { pingIndexNow } from "@/app/lib/indexNow";

export async function PATCH(
  req,
  context
) {
  try {

    const { id } =
      await context.params;

    await connectDB();

    const { status } =
      await req.json();

    const blog =
      await Blog.findByIdAndUpdate(
        id,
        { status },
        {
          returnDocument:
            "after",
        }
      );

    if (!blog) {

      return NextResponse.json(
        {
          error:
            "Blog not found",
        },
        {
          status: 404,
        }
      );

    }

    if (blog.status === "published") {
      await pingIndexNow([`/blogs/${blog.slug}`, "/blogs"]);
    }

    return NextResponse.json(
      blog
    );

  } catch (error) {

    console.log(error);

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