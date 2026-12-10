import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";
import { pingIndexNow } from "@/app/lib/indexNow";

export async function GET(
  req,
  context
) {
  try {

    const { id } =
      await context.params;

    await connectDB();

    const blog =
      await Blog.findById(id);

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

export async function PUT(
  req,
  context
) {
  try {

    const { id } =
      await context.params;

    await connectDB();

    const body =
      await req.json();

    // Once a post has been published, its URL must not change: editing the
    // title used to regenerate the slug, which broke the old URL (404) and
    // lost its Google ranking. Keep the published slug unless the post was
    // never published.
    const existingBlog =
      await Blog.findById(id).select("slug status").lean();

    const wasPublished =
      existingBlog?.status === "published";

    const slug =
      wasPublished && existingBlog?.slug
        ? existingBlog.slug
        : body.slug;

    const updatedBlog =
      await Blog.findByIdAndUpdate(
        id,
        {
          title:
            body.title,
          slug,
          featuredImage:
            body.featuredImage,
          shortDescription:
            body.shortDescription,
          content:
            body.content,
          status:
            body.status,
        },
        {
          returnDocument:
            "after",
        }
      );

    if (!updatedBlog) {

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

    if (updatedBlog.status === "published") {
      await pingIndexNow([`/blogs/${updatedBlog.slug}`, "/blogs"]);
    }

    return NextResponse.json(
      updatedBlog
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