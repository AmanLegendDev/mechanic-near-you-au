import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, ArrowRight } from "lucide-react";
import FeaturedServicesCarousel from "@/components/FeaturedServicesCarousel";
import LatestBlogsCarousel from "@/components/LatestBlogsCarousel";


import { connectDB } from "@/app/lib/db";
import Service from "@/models/Service";
import Image from "next/image";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import ContactSection from "@/components/ContactSection";

import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { serviceAreas } from "@/data/serviceAreas";
import Blog from "@/models/Blog";
import LocationDetails from "@/components/locations/LocationDetails";
interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps) {
  const { slug } = await params;

  const area = serviceAreas.find(
    (item) => item.slug === slug
  );

  if (!area) {
    return {
      title: "Location Not Found",
    };
  }

  return {
    title:
  area.seo?.metaTitle ??
  `${area.title} | Mechanic Near You`,

description:
  area.seo?.metaDescription ??
  area.description,

    alternates: {
      canonical: `https://www.mechanicnearyou.com.au/locations/${area.slug}`,
    },

    openGraph: {
      title:
  area.seo?.metaTitle ??
  area.title,

description:
  area.seo?.metaDescription ??
  area.description,

      url: `https://www.mechanicnearyou.com.au/locations/${area.slug}`,

      images: [
        {
          url: "https://www.mechanicnearyou.com.au/og-image.jpg",
          width: 1200,
          height: 630,
          alt: area.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",

      title:
  area.seo?.metaTitle ??
  area.title,

description:
  area.seo?.metaDescription ??
  area.description,

      images: [
        "https://www.mechanicnearyou.com.au/og-image.jpg",
      ],
    },
  };
}

export default async function LocationPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const area = serviceAreas.find(
    (item) => item.slug === slug
  );

  if (!area) {
    notFound();
  }

  const pageUrl = `https://www.mechanicnearyou.com.au/locations/${area.slug}`;

  const faqItems = area.faq ?? [];

  await connectDB();


  // Blogs about this suburb first, then the newest posts
  const escapeRegex = (value: string) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const areaBlogs = await Blog.find({
    status: "published",
    $or: [
      { title: { $regex: escapeRegex(area.name), $options: "i" } },
      { slug: { $regex: escapeRegex(area.slug) } },
    ],
  })
    .select("title slug featuredImage shortDescription createdAt")
    .sort({ createdAt: -1 })
    .limit(6)
    .lean();

  // Note: Mongo treats limit(0) as "no limit", so skip the query when
  // the suburb already has 6 posts.
  const newestBlogs =
    areaBlogs.length >= 6
      ? []
      : await Blog.find({
          status: "published",
          _id: { $nin: areaBlogs.map((blog) => blog._id) },
        })
          .select("title slug featuredImage shortDescription createdAt")
          .sort({ createdAt: -1 })
          .limit(6 - areaBlogs.length)
          .lean();

  const latestBlogs = [...areaBlogs, ...newestBlogs];

  const areaSlugByName = new Map(
    serviceAreas.map((item) => [item.name.toLowerCase(), item.slug])
  );

const services = await Service.find({
  status: "active",
})
  .select(
    "title slug featuredImage shortDescription startingPrice estimatedTime featured"
  )
  .sort({
    featured: -1,
    createdAt: -1,
  })
  .lean();

  return (
    <>
   <WebPageSchema
  title={area.seo?.metaTitle || area.title || ""}
  description={area.seo?.metaDescription || area.description || ""}
  url={pageUrl}
/>

    <BreadcrumbSchema
  items={[
    {
      name: "Home",
      url: "https://www.mechanicnearyou.com.au",
    },
    {
      name: "Locations",
      url: "https://www.mechanicnearyou.com.au/locations",
    },
    {
      name: area.name,
      url: pageUrl,
    },
  ]}
/>

{faqItems.length > 0 && (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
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
)}

<main className="bg-[#050505] text-white">
        <Nav />

        {/* Hero */}

        <section
          className="
            relative
            overflow-hidden
            pt-40
            pb-24
          "
        >
          <div
            className="
              absolute
              left-0
              top-0
              h-96
              w-96
              rounded-full
              bg-blue-600/10
              blur-[50px]
            "
          />

          <div
            className="
              absolute
              right-0
              bottom-0
              h-96
              w-96
              rounded-full
              bg-blue-600/10
              blur-[50px]
            "
          />

          <div
            className="
              relative
              z-10
              mx-auto
              max-w-7xl
              px-6
              lg:px-8
            "
          >
            <div className="max-w-3xl">

              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-blue-500/20
                  bg-blue-500/10
                  px-5
                  py-2
                  text-sm
                  font-medium
                  text-blue-300
                "
              >
                <MapPin size={18} />

                {area.name}, {area.state}
              </div>

              <h1
                className="
                  mt-8
                  text-5xl
                  font-bold
                  leading-tight
                  md:text-7xl
                "
              >
                {area.hero?.title ?? area.title}
              </h1>

              <p
                className="
                  mt-8
                  max-w-2xl
                  text-lg
                  leading-relaxed
                  text-zinc-400
                "
              >
                {area.hero?.description ?? area.description}
              </p>


              

              <div
                className="
                  mt-12
                  flex
                  flex-col
                  gap-4
                  sm:flex-row
                "
              >
                <Link
                  href="/book-service"
                  className="
                    rounded-2xl
                    bg-blue-600
                    px-8
                    py-4
                    font-semibold
                    text-white
                  "
                >
                  Book Service
                </Link>

                <a
                  href="tel:+61406396397"
                  className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    px-8
                    py-4
                    font-semibold
                    text-white
                  "
                >
                  <Phone size={18} />

                  Call Now
                </a>
              </div>
            </div>
            
          </div>
          
        </section>
      <QuickCallbackForm
        heading={`Mobile mechanic in ${area.name}? Get a call back`}
        defaultSuburb={area.name}
      />

              {/* About Location */}

      <section
        className="
          relative
          overflow-hidden
          border-t
          border-white/10
          py-24
        "
      >
        <div
          className="
            absolute
            left-0
            top-0
            h-80
            w-80
            rounded-full
            bg-blue-600/10
            blur-[40px]
          "
        />

        <div
          className="
            mx-auto
            max-w-7xl
            px-6
            lg:px-8
          "
        >
          <div
            className="
              grid
              gap-16
              lg:grid-cols-2
              lg:items-center
            "
          >
                        <div>

              <span
                className="
                  inline-flex
                  rounded-full
                  border
                  border-blue-500/20
                  bg-blue-500/10
                  px-5
                  py-2
                  text-sm
                  font-medium
                  text-blue-300
                "
              >
                WHY CHOOSE US
              </span>

              <h2
                className="
                  mt-6
                  text-4xl
                  font-bold
                  leading-tight
                  md:text-5xl
                "
              >
                {area.whyChooseWorkshop?.heading ??
  `Trusted Mobile Mechanic Services in ${area.name}`}
              </h2>

             <div className="mt-8 space-y-6">
  {area.introduction?.map((paragraph, index) => (
    <p
      key={index}
      className="text-lg leading-relaxed text-zinc-400"
    >
      {paragraph}
    </p>
  ))}
</div>

<div className="mt-6 space-y-6">
  {area.whyChooseWorkshop?.paragraphs?.map((paragraph, index) => (
    <p
      key={index}
      className="text-lg leading-relaxed text-zinc-400"
    >
      {paragraph}
    </p>
  ))}
</div>
            </div>
                        <div
              className="
                rounded-[36px]
                border
                border-white/10
                bg-white/[0.03]
                p-8
              "
            >
                              <div className="grid gap-5">

                <div
                  className="
                    rounded-3xl
                    border
                    border-white/10
                    bg-black/30
                    p-6
                  "
                >
                  <h3 className="text-xl font-bold text-white">
                    🚗 Mobile Mechanic
                  </h3>

                  <p className="mt-3 leading-relaxed text-zinc-400">
                    We come directly to your
                    home, workplace or roadside,
                    saving you the hassle of
                    visiting a workshop.
                  </p>
                </div>

                <div
                  className="
                    rounded-3xl
                    border
                    border-white/10
                    bg-black/30
                    p-6
                  "
                >
                  <h3 className="text-xl font-bold text-white">
                    ⚡ Same Day Availability
                  </h3>

                  <p className="mt-3 leading-relaxed text-zinc-400">
                    Fast response times across
                    {` ${area.name}`} for most
                    repairs, diagnostics and
                    emergency breakdowns.
                  </p>
                </div>
                                <div
                  className="
                    rounded-3xl
                    border
                    border-white/10
                    bg-black/30
                    p-6
                  "
                >
                  <h3 className="text-xl font-bold text-white">
                    🔧 Professional Repairs
                  </h3>

                  <p className="mt-3 leading-relaxed text-zinc-400">
                    Experienced mechanics,
                    quality replacement parts
                    and transparent pricing on
                    every repair.
                  </p>
                </div>

                <div
                  className="
                    rounded-3xl
                    border
                    border-white/10
                    bg-black/30
                    p-6
                  "
                >
                  <h3 className="text-xl font-bold text-white">
                    ⭐ Trusted Local Service
                  </h3>

                  <p className="mt-3 leading-relaxed text-zinc-400">
                    Proudly helping drivers
                    throughout {area.name} with
                    reliable mobile mechanic
                    solutions.
                  </p>
                </div>

              </div>
                        </div>
        </div>
        </div>
      </section>


      <LocationDetails
        area={area}
        relatedBlogs={areaBlogs.map((blog) => ({
          title: String(blog.title),
          slug: String(blog.slug),
        }))}
      />

      {/* Common Problems */}
<section
  className="
    border-t
    border-white/10
    py-24
  "
>
  <div
    className="
      mx-auto
      max-w-7xl
      px-6
      lg:px-8
    "
  >
    <div className="max-w-4xl">

      <span
        className="
          inline-flex
          rounded-full
          border
          border-blue-500/20
          bg-blue-500/10
          px-5
          py-2
          text-sm
          font-medium
          text-blue-300
        "
      >
        COMMON PROBLEMS
      </span>

      <h2
        className="
          mt-6
          text-4xl
          font-bold
          md:text-5xl
        "
      >
        {area.commonProblems?.heading}
      </h2>

      <p
        className="
          mt-6
          text-lg
          leading-relaxed
          text-zinc-400
        "
      >
        {area.commonProblems?.intro}
      </p>


      <div className="mt-10 space-y-4">

  {area.commonProblems?.items?.map((problem, index) => (
    <div
      key={index}
      className="
        flex
        items-start
        gap-4
        rounded-2xl
        border
        border-white/10
        bg-white/[0.03]
        p-5
      "
    >
      <div className="mt-1 h-2 w-2 rounded-full bg-blue-500" />

      <p className="leading-relaxed text-zinc-300">
        {problem}
      </p>

    </div>
  ))}

</div>

<p
  className="
    mt-10
    text-lg
    leading-relaxed
    text-zinc-400
  "
>
  {area.commonProblems?.footer}
</p>

    </div>

  </div>
</section>


            {/* Services Available */}

      <section
        className="
          border-t
          border-white/10
          py-24
        "
      >
        <div
          className="
            mx-auto
            max-w-7xl
            px-6
            lg:px-8
          "
        >
          <div className="text-center">

            <span
              className="
                inline-flex
                rounded-full
                border
                border-blue-500/20
                bg-blue-500/10
                px-5
                py-2
                text-sm
                font-medium
                text-blue-300
              "
            >
              OUR SERVICES
            </span>

           <h2
  className="
    mt-6
    text-4xl
    font-bold
    md:text-6xl
  "
>
  {area.services?.heading}
</h2>

           <p
  className="
    mx-auto
    mt-6
    max-w-3xl
    text-zinc-400
  "
>
  {area.services?.intro}
</p>

          </div>
                    <div className="mt-16">
  <FeaturedServicesCarousel
    services={JSON.parse(JSON.stringify(services))}
  />
</div>

<div className="mt-16">

  <div className="grid gap-4 md:grid-cols-2">

    {area.services?.items?.map((service, index) => (
      <div
        key={index}
        className="
          flex
          items-center
          gap-3
          rounded-2xl
          border
          border-white/10
          bg-white/[0.03]
          p-5
        "
      >
        <div className="h-2 w-2 rounded-full bg-blue-500" />

        <span className="text-zinc-300">
          {service}
        </span>

      </div>
    ))}

  </div>

  <p
    className="
      mx-auto
      mt-10
      max-w-3xl
      text-center
      text-zinc-400
    "
  >
    {area.services?.footer}
  </p>

</div>

          <div className="mt-16 text-center">

            <Link
              href="/services"
              className="
                inline-flex
                items-center
                gap-3
                rounded-2xl
                bg-blue-600
                px-8
                py-4
                font-semibold
                text-white
                transition-all
                duration-300
                hover:bg-blue-500
              "
            >
              View All Services

              <ArrowRight size={18} />

            </Link>

          </div>

        </div>

      </section>

      {/* Nearby Areas */}

<section
  className="
    border-t
    border-white/10
    py-24
  "
>
  <div
    className="
      mx-auto
      max-w-7xl
      px-6
      lg:px-8
    "
  >

    <div className="text-center">

      <span
        className="
          inline-flex
          rounded-full
          border
          border-blue-500/20
          bg-blue-500/10
          px-5
          py-2
          text-sm
          font-medium
          text-blue-300
        "
      >
        NEARBY AREAS
      </span>

      <h2
        className="
          mt-6
          text-4xl
          font-bold
          md:text-5xl
        "
      >
        {area.nearbyAreas?.heading}
      </h2>

      <p
        className="
          mx-auto
          mt-6
          max-w-3xl
          text-zinc-400
        "
      >
        {area.nearbyAreas?.intro}
      </p>

    </div>

    <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

      {area.nearbyAreas?.areas?.map((location, index) => {
        const nearbySlug = areaSlugByName.get(location.toLowerCase());
        const tileClass = `
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            p-5
            text-center
            font-medium
            text-white
          `;

        return nearbySlug ? (
          <Link
            key={index}
            href={`/locations/${nearbySlug}`}
            className={`${tileClass} transition hover:border-blue-500/40 hover:text-blue-300`}
          >
            Mobile mechanic {location}
          </Link>
        ) : (
          <div key={index} className={tileClass}>
            {location}
          </div>
        );
      })}

    </div>

    <p
      className="
        mx-auto
        mt-10
        max-w-3xl
        text-center
        text-zinc-400
      "
    >
      {area.nearbyAreas?.footer}
    </p>

  </div>
</section>

      <section
  className="
    border-t
    border-white/10
    py-24
  "
>
  <div
    className="
      mx-auto
      max-w-7xl
      px-6
      lg:px-8
    "
  >

    <div className="text-center">

      <span
        className="
          inline-flex
          rounded-full
          border
          border-blue-500/20
          bg-blue-500/10
          px-5
          py-2
          text-sm
          font-medium
          text-blue-300
        "
      >
        LATEST ARTICLES
      </span>

      <h2
        className="
          mt-6
          text-4xl
          font-bold
          md:text-6xl
        "
      >
        Helpful Car Care Guides
      </h2>

      <p
        className="
          mx-auto
          mt-6
          max-w-3xl
          text-zinc-400
        "
      >
        Learn expert maintenance tips,
        repair advice and helpful
        guides from our experienced
        mobile mechanics.
      </p>

    </div>

    {/* BLOG SLIDER HERE */}








    <div className="mt-16">
  <LatestBlogsCarousel
    blogs={JSON.parse(
      JSON.stringify(latestBlogs)
    )}
  />
</div>
<div className="mt-16 text-center">

  <Link
    href="/blogs"
    className="
      inline-flex
      items-center
      gap-3
      rounded-2xl
      bg-blue-600
      px-8
      py-4
      font-semibold
      text-white
      transition-all
      duration-300
      hover:bg-blue-500
    "
  >
    View All Articles

    <ArrowRight size={18} />

  </Link>

</div>
    

  </div>
</section>

{/* FAQ */}

<section
  className="
    border-t
    border-white/10
    py-24
  "
>
  <div
    className="
      mx-auto
      max-w-5xl
      px-6
      lg:px-8
    "
  >

    <div className="text-center">

      <span
        className="
          inline-flex
          rounded-full
          border
          border-blue-500/20
          bg-blue-500/10
          px-5
          py-2
          text-sm
          font-medium
          text-blue-300
        "
      >
        FAQ
      </span>

      <h2
        className="
          mt-6
          text-4xl
          font-bold
          md:text-5xl
        "
      >
        Frequently Asked Questions - {area.name}
      </h2>

    </div>

    <div className="mt-16 space-y-6">

     {area.faq?.map((item, index) => (
        <div
          key={index}
          className="
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            p-6
          "
        >
          <h3 className="text-xl font-semibold text-white">
            Q. {item.question}
          </h3>

          <p className="mt-4 leading-relaxed text-zinc-400">
            {item.answer}
          </p>

        </div>
      ))}

    </div>

  </div>
</section>

            {/* Local CTA */}

      <section
        className="
          border-t
          border-white/10
          py-24
        "
      >
        <div
          className="
            mx-auto
            max-w-6xl
            px-6
            lg:px-8
          "
        >

          <div
            className="
              overflow-hidden
              rounded-[40px]
              border
              border-blue-500/20
              bg-gradient-to-br
              from-blue-600/15
              to-black
              p-10
              md:p-16
            "
          >

            <div className="max-w-3xl">

              <span
                className="
                  inline-flex
                  rounded-full
                  bg-blue-500/15
                  px-5
                  py-2
                  text-sm
                  font-medium
                  text-blue-300
                "
              >
                BOOK TODAY
              </span>

            <h2
  className="
    mt-6
    text-4xl
    font-bold
    md:text-6xl
  "
>
  {area.cta?.heading}
</h2>

             <p
  className="
    mt-8
    max-w-2xl
    text-lg
    leading-relaxed
    text-zinc-300
  "
>
  {area.cta?.description}
</p>

              <div
                className="
                  mt-10
                  flex
                  flex-wrap
                  gap-4
                "
              >

                <Link
                  href="/book-service"
                  className="
                    rounded-2xl
                    bg-blue-600
                    px-8
                    py-4
                    font-semibold
                    text-white
                  "
                >
                  Book Service
                </Link>

                <a
                  href="tel:+61406396397"
                  className="
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    px-8
                    py-4
                    font-semibold
                    text-white
                  "
                >
                  Call +61 406 396 397
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>
      <ContactSection />

<Footer />

</main>

</>
);
}

            