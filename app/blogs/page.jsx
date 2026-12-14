import { unstable_cache } from "next/cache";

import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";

import BlogsPage from "./BlogsPage";

import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const dynamic = "force-dynamic";

const FAQ_ITEMS = [
  {
    question: "What can I learn from the Mechanic Near You automotive blog?",
    answer:
      "The Mechanic Near You automotive blog covers car maintenance tips, servicing guides, repair advice, troubleshooting information and practical vehicle care topics.",
  },
  {
    question: "How often should I service my car?",
    answer:
      "Your vehicle should generally be serviced according to the manufacturer's recommended service schedule. The correct interval can vary depending on the vehicle, its age, mileage and driving conditions.",
  },
  {
    question: "What are common signs that my car needs attention?",
    answer:
      "Common warning signs include unusual noises, dashboard warning lights, difficulty starting, changes in braking performance, fluid leaks and unusual vibrations. If you notice a serious or sudden issue, professional inspection is recommended.",
  },
  {
    question: "Does Mechanic Near You provide mobile mechanic services?",
    answer:
      "Yes. Mechanic Near You provides mobile mechanic services, allowing qualified mechanics to assist with vehicle servicing, repairs and other automotive needs at a convenient location.",
  },
  {
    question: "Can I book a mechanic after reading a blog guide?",
    answer:
      "Yes. If you need professional assistance after reading a maintenance or repair guide, you can use the Book Service option to request mobile mechanic assistance.",
  },
  {
    question: "Where can I find mobile mechanic services in Melbourne?",
    answer:
      "Mechanic Near You provides mobile mechanic services across Melbourne. Availability depends on the service required and your location.",
  },
];

const getPublishedBlogs = unstable_cache(
  async () => {
    await connectDB();

    const blogs = await Blog.find(
      {
        status: "published",
      },
      {
        title: 1,
        slug: 1,
        featuredImage: 1,
        shortDescription: 1,
        createdAt: 1,
      }
    )
      .sort({
        createdAt: -1,
      })
      .lean();

    return blogs.map((blog) => ({
      _id: blog._id.toString(),
      title: blog.title,
      slug: blog.slug,
      featuredImage: blog.featuredImage,
      shortDescription: blog.shortDescription,
      createdAt: new Date(blog.createdAt).toISOString(),
    }));
  },
  ["mechanic-near-you-published-blogs"],
  {
    revalidate: 300,
    tags: ["blogs"],
  }
);

export async function generateMetadata() {
  return {
    title: "Car Maintenance Tips & Guides | Mechanic Near You",

    description:
      "Expert car maintenance tips, servicing guides and repair advice from Melbourne's mobile mechanics. Learn what to check before you book.",

    alternates: {
      canonical: "https://www.mechanicnearyou.com.au/blogs",
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      type: "website",
      url: "https://www.mechanicnearyou.com.au/blogs",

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
  const blogs = await getPublishedBlogs();

  return (
    <>
      <WebPageSchema
        title="Automotive Blog Melbourne | Mechanic Near You"
        description="Expert automotive guides, maintenance tips and repair advice."
        url="https://www.mechanicnearyou.com.au/blogs"
      />

      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "https://www.mechanicnearyou.com.au",
          },
          {
            name: "Blogs",
            url: "https://www.mechanicnearyou.com.au/blogs",
          },
        ]}
      />

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ_ITEMS.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }),
        }}
      />

      <main>
        <BlogsPage initialBlogs={blogs} />

        {/* Visible FAQ content */}
        <section
          id="blog-faq"
          aria-labelledby="blog-faq-heading"
          className="bg-black px-5 py-20 md:py-24"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                Automotive FAQ
              </p>

              <h2
                id="blog-faq-heading"
                className="mt-4 text-4xl font-black text-white md:text-5xl"
              >
                Car Maintenance Questions
              </h2>

              <p className="mt-5 text-base leading-8 text-zinc-400 md:text-lg">
                Find practical answers to common questions about vehicle
                maintenance, servicing and mobile mechanic assistance.
              </p>
            </div>

            <div className="mt-12 divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03]">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.question}
                  className="group px-6 md:px-8"
                >
                  <summary className="cursor-pointer list-none py-6 text-lg font-semibold text-white marker:hidden">
                    <span className="flex items-center justify-between gap-6">
                      {item.question}

                      <span className="text-blue-400 transition-transform group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>

                  <p className="max-w-4xl pb-6 text-base leading-8 text-zinc-400">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}