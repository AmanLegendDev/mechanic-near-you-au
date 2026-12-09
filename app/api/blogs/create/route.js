import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";
import { pingIndexNow } from "@/app/lib/indexNow";

export async function POST(req) {

  try {

    await connectDB();

    const body = await req.json();

    const blog =
      await Blog.create(body);

    if (blog.status === "published") {
      await pingIndexNow([`/blogs/${blog.slug}`, "/blogs"]);
    }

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