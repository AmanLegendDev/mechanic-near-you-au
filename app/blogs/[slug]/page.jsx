import { notFound } from "next/navigation";

import WebPageSchema from "@/components/seo/WebPageSchema";
import BlogPostingSchema from "@/components/seo/BlogPostingSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import BlogFAQSchema from "@/components/seo/BlogFAQSchema";
import { extractFaqsFromContent } from "@/app/lib/extractFaqs";

import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";

import BlogDetails from "./BlogDetails";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import Footer from "@/components/Footer";
import RelatedLinks from "@/components/RelatedLinks";
import { relatedForBlog } from "@/app/lib/relatedContent";

export const dynamic = "force-dynamic";


function getPageTitle(title) {
  const suffix = " | Mechanic Near You";
  const maxLength = 65;

  const cleanTitle = title.trim();

  /*
   * 1. Full title + brand suffix when it fits.
   * 2. Full title without the suffix when only that fits.
   * 3. Otherwise the part before ":" (+ suffix if it fits).
   * 4. Final safety limit, cut at a word boundary.
   */
  if (cleanTitle.length + suffix.length <= maxLength) {
    return `${cleanTitle}${suffix}`;
  }

  if (cleanTitle.length <= maxLength) {
    return cleanTitle;
  }

  const beforeColon = cleanTitle.split(":")[0].trim();

  if (beforeColon.length + suffix.length <= maxLength) {
    return `${beforeColon}${suffix}`;
  }

  if (beforeColon.length <= maxLength) {
    return beforeColon;
  }

  const cut = beforeColon.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");

  return (lastSpace > 30 ? cut.slice(0, lastSpace) : cut).trim();
}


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

  const pageTitle = getPageTitle(blog.title);

  return {
    title: pageTitle,

    description: blog.shortDescription,

    alternates: {
      canonical: `https://www.mechanicnearyou.com.au/blogs/${blog.slug}`,
    },

    openGraph: {
      title: pageTitle,
      description: blog.shortDescription,
      url: `https://www.mechanicnearyou.com.au/blogs/${blog.slug}`,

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
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    twitter: {
      card: "summary_large_image",
      title: pageTitle,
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


  /*
   * FAQ schema
   *
   * These FAQs match the visible FAQ section
   * of Blog #1.
   */
 /*
 * FAQ schema
 *
 * Use FAQ data stored with the blog when available.
 * Blog #1 keeps its existing FAQ fallback for backward compatibility.
 */
const faqs =
  Array.isArray(blog.faqSchemaItems) && blog.faqSchemaItems.length > 0
    ? blog.faqSchemaItems
    : blog.slug === "car-service-price-list-melbourne-2026-costs-by-car-type"
      ? [
          {
            question:
              "How much does a car service cost in Melbourne in 2026?",
            answer:
              "A broad 2026 planning range is around $150–$350 for a minor service, $200–$600 for a logbook service and $350–$1,000+ for a major service. The actual price depends on your vehicle, manufacturer schedule, parts, labour and any additional repairs.",
          },
          {
            question:
              "How much is a small car service in Melbourne?",
            answer:
              "A small-car minor service can commonly fall around $150–$350 as a broad 2026 planning range. A logbook or major service can cost more depending on the vehicle's kilometres and manufacturer requirements.",
          },
          {
            question: "How much does an SUV service cost?",
            answer:
              "A small or mid-size SUV can commonly cost around $180–$400 for a minor service and $250–$550 for a logbook service as a broad planning guide. The exact price depends on the model and service interval.",
          },
          {
            question: "How much does a 4WD service cost?",
            answer:
              "A 4WD or ute can commonly sit around $200–$450 for a minor service and $300–$650 for a logbook service. Major servicing can exceed $1,000 when significant scheduled maintenance is required.",
          },
          {
            question:
              "Why are European car services more expensive?",
            answer:
              "European vehicles can cost more because some models require specialised oils and fluids, more expensive parts, diagnostic equipment or additional labour. The actual cost depends heavily on the specific brand, model and service interval.",
          },
          {
            question: "What is the cheapest way to service a car?",
            answer:
              "Don't choose a mechanic purely because of the lowest advertised price. Instead, compare the complete inclusions, make sure the correct service interval is being followed and confirm how additional repairs are handled.",
          },
          {
            question:
              "Does a mobile mechanic cost less than a workshop?",
            answer:
              "Not necessarily based on labour rate alone. The main advantage of mobile servicing is convenience because the mechanic comes to your location, potentially saving time and transport costs associated with taking the vehicle to a workshop. Compare the total price, inclusions and convenience for the specific job.",
          },
          {
            question:
              "Can an independent mechanic service a new car?",
            answer:
              "Australian consumers can generally choose an independent repairer, provided servicing is carried out according to the manufacturer's requirements. The important point is that the required service standards and documentation should be followed.",
          },
        ]
      : extractFaqsFromContent(blog.content);


  const related = await relatedForBlog(blog.slug);

  return (
    <>
      <WebPageSchema
        title={blog.title}
        description={blog.shortDescription}
        url={`https://www.mechanicnearyou.com.au/blogs/${blog.slug}`}
      />

      <BlogPostingSchema
        title={blog.title}
        description={blog.shortDescription}
        image={blog.featuredImage}
        slug={blog.slug}
        publishedAt={blog.createdAt}
        updatedAt={blog.updatedAt}
      />

      <BlogFAQSchema faqs={faqs} />

      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "https://www.mechanicnearyou.com.au/",
          },
          {
            name: "Blogs",
            url: "https://www.mechanicnearyou.com.au/blogs",
          },
          {
            name: blog.title,
            url: `https://www.mechanicnearyou.com.au/blogs/${blog.slug}`,
          },
        ]}
      />

      <BlogDetails
        blog={JSON.parse(JSON.stringify(blog))}
      />

      <RelatedLinks heading="Related guides" blogs={related.blogs} service={related.service} />

      <QuickCallbackForm heading="Got this problem with your car? Get a call back from the mechanic" />

      <Footer />
    </>
  );
}