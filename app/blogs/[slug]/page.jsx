import { notFound } from "next/navigation";



import WebPageSchema from "@/components/seo/WebPageSchema";
import BlogPostingSchema from "@/components/seo/BlogPostingSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";

import BlogDetails from "./BlogDetails";



export async function generateMetadata({ params }) {
  const { slug } = await params;

  await connectDB();

  const blog = await Blog.findOne({
    slug,
    status: "published",
  }).lean();

  if (!blog) {
    return {
      title: "Blog Not Found | Mechanic Near You",
    };
  }

  return {
    title: `${blog.title} | Mechanic Near You`,

    description: blog.shortDescription,

    alternates: {
      canonical: `https://mechanicnearyou.com.au/blogs/${blog.slug}`,
    },

    openGraph: {
      title: `${blog.title} | Mechanic Near You`,
      description: blog.shortDescription,
      url: `https://mechanicnearyou.com.au/blogs/${blog.slug}`,

      type: "article",

      images: [
        {
          url: blog.featuredImage,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },

    robots: {
  index: true,
  follow: true,
},

    twitter: {
      card: "summary_large_image",
      title: `${blog.title} | Mechanic Near You`,
      description: blog.shortDescription,
      images: [blog.featuredImage],
    },
  };
}

export default async function Page({ params }) {

  const { slug } = await params;

  await connectDB();

  const blog = await Blog.findOne({
    slug,
    status: "published",
  }).lean();

  if (!blog) {
    notFound();
  }

  return (

    <>
  <WebPageSchema
    title={blog.title}
    description={blog.shortDescription}
    url={`https://mechanicnearyou.com.au/blogs/${blog.slug}`}
  />

  <BlogPostingSchema
    title={blog.title}
    description={blog.shortDescription}
    image={blog.featuredImage}
    slug={blog.slug}
    publishedAt={blog.createdAt}
    updatedAt={blog.updatedAt}
  />

  <BreadcrumbSchema
    items={[
      {
        name: "Home",
        url: "https://mechanicnearyou.com.au",
      },
      {
        name: "Blogs",
        url: "https://mechanicnearyou.com.au/blogs",
      },
      {
        name: blog.title,
        url: `https://mechanicnearyou.com.au/blogs/${blog.slug}`,
      },
    ]}
  />

  <BlogDetails
    blog={JSON.parse(JSON.stringify(blog))}
  />
</>
  );
}