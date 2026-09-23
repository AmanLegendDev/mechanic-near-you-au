import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";

import BlogsPage from "./BlogsPage";

import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return {
    title: "A Car Maintenance Tips & Guides | Mechanic Near You",

    description:
      "Expert car maintenance tips, servicing guides and repair advice from Melbourne's mobile mechanics. Learn what to check before you book.",

    alternates: {
      canonical: "https://mechanicnearyou.com.au/blogs",
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      type: "website",
      url: "https://mechanicnearyou.com.au/blogs",

      title: "Automotive Blog Melbourne | Mechanic Near You",

      description:
        "Expert automotive articles, maintenance guides and professional mobile mechanic advice.",

      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Mechanic Near You Blog",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",

      title: "Automotive Blog Melbourne | Mechanic Near You",

      description:
        "Expert automotive articles and mobile mechanic advice.",

      images: ["/og-image.jpg"],
    },
  };
}

export default async function Page() {
  await connectDB();

  const blogs = await Blog.find(
    {
      status: "published",
    },
    {},
    {
      sort: {
        createdAt: -1,
      },
    }
  ).lean();

  const serializedBlogs = JSON.parse(
    JSON.stringify(blogs)
  );

  return (
    <>
      <WebPageSchema
        title="Automotive Blog Melbourne | Mechanic Near You"
        description="Expert automotive guides, maintenance tips and repair advice."
        url="https://mechanicnearyou.com.au/blogs"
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
        ]}
      />

      <BlogsPage initialBlogs={serializedBlogs} />
    </>
  );
}