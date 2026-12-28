import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { X } from "lucide-react";
import Nav from "@/components/Nav";

import Footer from "@/components/Footer";
import QuickCallbackForm from "@/components/QuickCallbackForm";
import RelatedLinks from "@/components/RelatedLinks";
import { blogsForService } from "@/app/lib/relatedContent";



import WebPageSchema from "@/components/seo/WebPageSchema";
import ServiceSchema from "@/components/seo/ServiceSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FAQSchema from "@/components/seo/FAQSchema";

import { connectDB } from "@/app/lib/db";
import Service from "@/models/Service";

export const dynamic = "force-dynamic";


export async function generateMetadata({ params }) {
  const { slug } = await params;

  await connectDB();

  const service = await Service.findOne({
    slug,
    status: "active",
  });

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  const metaDescription = (
    service.shortDescription ||
    `Mobile ${service.title.toLowerCase()} across Melbourne's west. Contact Mechanic Near You to confirm availability and pricing.`
  )
    .replace(/\s+/g, " ")
    .trim();

  const description =
    metaDescription.length > 155
      ? `${metaDescription.slice(0, 152).trimEnd()}...`
      : metaDescription;

  // Put the starting price in the search title: it matches "cost" and
  // "price" searches and gives people a reason to click.
  const price = Number(service.startingPrice);
  // Battery replacement price excludes the battery itself, so say so.
  const isBatteryReplacement = service.slug.includes("battery-replacement");
  const pricedTitles = !price
    ? []
    : isBatteryReplacement
    ? [`${service.title} | From $${price} + Battery`]
    : [
        `${service.title} | From $${price}, We Come to You`,
        `${service.title} | From $${price}, Mobile`,
        `${service.title} | From $${price}`,
      ];
  const seoTitle =
    pricedTitles.find((t) => t.length <= 60) ||
    `${service.title} | Mechanic Near You`;

  return {
    title: seoTitle,
    description,

    alternates: {
      canonical: `https://www.mechanicnearyou.com.au/services/${service.slug}`,
    },

    openGraph: {
      title: seoTitle,
      description,
      url: `https://www.mechanicnearyou.com.au/services/${service.slug}`,
      images: service.featuredImage
        ? [
            {
              url: service.featuredImage,
              width: 1200,
              height: 630,
              alt: service.title,
            },
          ]
        : [],
    },

    twitter: {
      card: "summary_large_image",
      title: service.title,
      description,
      ...(service.featuredImage
        ? { images: [service.featuredImage] }
        : {}),
    },
  };
}

export default async function ServiceDetailsPage({
  params,
}) {

  const { slug } =
    await params;

  await connectDB();

  const service =
    await Service.findOne({
      slug,
      status: "active",
    }).lean();

  if (!service) {
    notFound();
  }

  const guides = await blogsForService(service.slug);

  const serviceFaqs = [
    {
      question: `What does ${service.title} include?`,
      answer:
        service.shortDescription ||
        `Our ${service.title.toLowerCase()} service is carried out by a mobile mechanic at your location across Melbourne and surrounding areas.`,
    },
    {
      question: `How much does ${service.title} cost?`,
      answer: `The starting price for ${service.title.toLowerCase()} is $${service.startingPrice}. The final price may vary depending on the vehicle, location and work required.`,
    },
    {
      question: `Can a mobile mechanic provide ${service.title} at my location?`,
      answer: `Yes. Mechanic Near You provides mobile mechanic services across Melbourne and surrounding suburbs, subject to service availability and location.`,
    },
    {
      question: `How long does ${service.title} take?`,
      answer: `The estimated time for ${service.title.toLowerCase()} is ${service.estimatedTime}. Actual service time can vary depending on the vehicle and the work required.`,
    },
    {
      question: `How can I book ${service.title}?`,
      answer: `You can book ${service.title.toLowerCase()} online using the booking option on this page, or contact Mechanic Near You directly for assistance.`,
    },
  ];

  return (
   <>
  <WebPageSchema
    title={/melbourne$/i.test(service.title) ? service.title : `${service.title} Melbourne`}
    description={service.shortDescription}
    url={`https://www.mechanicnearyou.com.au/services/${service.slug}`}
  />

  <ServiceSchema
    title={service.title}
    description={service.shortDescription}
    image={service.featuredImage}
    slug={service.slug}
  />

  <BreadcrumbSchema
    items={[
      {
        name: "Home",
        url: "https://www.mechanicnearyou.com.au",
      },
      {
        name: "Services",
        url: "https://www.mechanicnearyou.com.au/services",
      },
      {
        name: service.title,
        url: `https://www.mechanicnearyou.com.au/services/${service.slug}`,
      },
    ]}
  />

  <FAQSchema faqs={serviceFaqs} />

  <Nav></Nav>

  <main className="bg-black text-white">

      {/* Hero Section */}

      <section
        className="
          relative
          overflow-hidden
        "
      >

        {/* Featured Image */}

<div
  className="
    relative
    h-[280px]
    md:h-[420px]
    lg:h-[480px]
  "
>
<div className="relative h-[280px] md:h-[420px] lg:h-[480px]">
 {service.featuredImage ? (
  <Image
    src={service.featuredImage}
    alt={`${service.title} Mobile Mechanic Melbourne`}
    fill
    priority
    sizes="100vw"
    className="object-cover object-center"
  />
) : (
  <div
    className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-black"
    aria-hidden="true"
  />
)}
</div>
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black
              via-black/70
              to-black/20
            "
          />

            <Link
    href="/services"
    className="
      absolute
      top-18
      right-4
      z-30
      flex
      h-12
      w-12
      items-center
      justify-center
      rounded-full
      border
      border-white/10
      bg-black/60
      
      transition-all
      hover:bg-blue-600
    "
  >
    <X size={20} />
  </Link>

        </div>
        

        {/* Hero Content */}

        <div
          className="
            mx-auto
            max-w-6xl
            px-6
            py-14
            lg:px-8
          "
        >

          <div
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
            Premium Automotive Service 
          </div>

          <h1
            className="
              mt-6
              text-4xl
              font-bold
              leading-tight
              md:text-6xl
            "
          >
            {service.title}
          </h1>

          <p
            className="
              mt-6
              max-w-3xl
              text-lg
              leading-relaxed
              text-zinc-400
            "
          >
            {service.shortDescription}
          </p>

          {/* Price + Time */}

          <div
            className="
              mt-10
              flex
              flex-wrap
              gap-5
            "
          >

            <div
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                px-8
                py-6
                
              "
            >
              <p
                className="
                  text-xs
                  uppercase
                  tracking-wider
                  text-zinc-400
                "
              >
                Starting From
              </p>

              <p
                className="
                  mt-2
                  text-3xl
                  font-bold
                  text-blue-400
                "
              >
                ${service.startingPrice}
              </p>
            </div>

            <div
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                px-8
                py-6
               
              "
            >
              <p
                className="
                  text-xs
                  uppercase
                  tracking-wider
                  text-zinc-400
                "
              >
                Estimated Time
              </p>

              <p
                className="
                  mt-2
                  text-3xl
                  font-bold
                  text-white
                "
              >
                {service.estimatedTime}
              </p>
            </div>

          </div>

          {/* Buttons */}

          <div
            className="
              mt-10
              flex
              flex-col
              gap-4
              sm:flex-row
            "
          >

            <Link
              href={`/book-service?service=${service._id}`}
              className="
                rounded-2xl
                bg-blue-600
                px-8
                py-4
                text-center
                font-semibold
                transition-all
                hover:bg-blue-500
                hover:shadow-[0_0_35px_rgba(37,99,235,0.4)]
              "
            >
Book {service.title}            </Link>

            <a
            aria-label={`Call for ${service.title}`}
              href="tel:+61406396397"
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-8
                py-4
                text-center
                font-semibold
                transition-all
                hover:bg-white/10
              "
            >
              Call Now
            </a>

          </div>

        </div>

      </section>

      <RelatedLinks
        heading={`Guides about ${service.title.replace(/ Melbourne$/i, "").toLowerCase()}`}
        blogs={guides}
      />

      <QuickCallbackForm
        heading={`Need ${service.title.replace(/ Melbourne$/i, "").toLowerCase()}? Get a call back`}
        defaultIssue={service.title.replace(/ Melbourne$/i, "")}
      />

      {/* PART 2 START HERE */}
            {/* About Service */}

      <section
        className="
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
              rounded-[32px]
              border
              border-white/10
              bg-white/[0.03]
              p-8
           
              md:p-12
            "
          >

            <div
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
              About This Service
            </div>

            <h2
              className="
                mt-6
                text-4xl
                font-bold
                md:text-5xl
              "
            >
              Professional Service
              Designed Around
              Your Vehicle
            </h2>

            <div
              className="
                mt-8
                h-px
                w-full
                bg-gradient-to-r
                from-blue-500/30
                via-white/10
                to-transparent
              "
            />

<div
  className="
    mt-10
    w-full
    max-w-full
    min-w-0
    overflow-hidden
    break-normal
    text-zinc-300

    [&_*]:max-w-full
    [&_*]:break-words

    [&_img]:max-w-full
    [&_img]:h-auto
    [&_img]:rounded-2xl

    [&_pre]:max-w-full
    [&_pre]:overflow-x-auto
    [&_pre]:rounded-2xl
    [&_pre]:bg-black/40
    [&_pre]:p-4

    [&_code]:break-words

    [&_table]:w-full
    [&_table]:max-w-full
    [&_table]:border-collapse
    [&_table]:border-spacing-0
    [&_table]:my-8
    [&_table]:text-left
    [&_table]:text-sm
    md:[&_table]:text-base

    [&_thead]:bg-white/10
    [&_th]:border
    [&_th]:border-white/15
    [&_th]:bg-white/10
    [&_th]:px-3
    [&_th]:py-3
    md:[&_th]:px-5
    md:[&_th]:py-4
    [&_th]:font-bold
    [&_th]:text-white
    [&_th]:align-top

    [&_td]:border
    [&_td]:border-white/10
    [&_td]:px-3
    [&_td]:py-3
    md:[&_td]:px-5
    md:[&_td]:py-4
    [&_td]:align-top
    [&_td]:leading-7

    [&_tbody_tr:nth-child(even)]:bg-white/[0.035]
    [&_tbody_tr]:transition-colors
    [&_tbody_tr:hover]:bg-white/[0.07]

    [&_h1]:text-3xl
    md:[&_h1]:text-5xl
    [&_h1]:font-black
    [&_h1]:text-white
    [&_h1]:mb-8

    [&_h2]:mt-10
    [&_h2]:mb-5
    [&_h2]:text-2xl
    md:[&_h2]:text-3xl
    [&_h2]:font-bold
    [&_h2]:text-white

    [&_h3]:mt-8
    [&_h3]:mb-4
    [&_h3]:text-2xl
    [&_h3]:font-semibold
    [&_h3]:text-white

    [&_p]:mb-5
    [&_p]:leading-8

    [&_ul]:my-6
    [&_ol]:my-6
    [&_li]:mb-2

    [&_strong]:text-white
    [&_a]:text-blue-400
    [&_a]:underline
    [&_a]:underline-offset-4
    [&_a:hover]:text-blue-300
  "
  dangerouslySetInnerHTML={{
    __html: (service.description || "").replace(/&nbsp;/g, " "),
  }}
/>

             
            

          </div>

        </div>

      </section>

      {/* What's Included */}

      <section
        className="
          pb-24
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
              rounded-[32px]
              border
              border-white/10
              bg-white/[0.03]
              p-8
              
              md:p-12
            "
          >

            <div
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
              What's Included
            </div>

            <h2
              className="
                mt-6
                text-4xl
                font-bold
                md:text-5xl
              "
            >
              Everything Included
              In This Service
            </h2>

           <p className="mt-6 max-w-3xl text-zinc-400">
  Review the work covered by this service before booking.
  The included items are listed below.
</p>

            <div
              className="
                mt-12
                grid
                gap-5
                md:grid-cols-2
              "
            >

              {service.serviceDetails?.map(
                (item, index) => (

                  <div
                    key={index}
                    className="
                      flex
                      items-start
                      gap-4
                      rounded-3xl
                      border
                      border-white/10
                      bg-black/30
                      p-6
                    "
                  >

                    <div
                      className="
                        mt-1
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        rounded-full
                        bg-blue-500/15
                        text-blue-400
                        font-bold
                      "
                    >
                      ✓
                    </div>

                    <div>

                      <p
                        className="
                          text-lg
                          font-medium
                          text-white
                        "
                      >
                        {item}
                      </p>

                    </div>

                  </div>

                )
              )}

            </div>

          </div>

        </div>

      </section>

      {/* PART 3 START HERE */}
            {/* Gallery Section */}

      {service.gallery &&
        service.gallery.length > 0 && (

        <section
          className="
            pb-24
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
                rounded-[32px]
                border
                border-white/10
                bg-white/[0.03]
                p-8
                
                md:p-12
              "
            >

              <div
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
                Service Gallery
              </div>

              <h2
                className="
                  mt-6
                  text-4xl
                  font-bold
                  md:text-5xl
                "
              >
                See Our Work
              </h2>

              <p
                className="
                  mt-6
                  max-w-3xl
                  text-zinc-400
                "
              >
                Take a closer look at
                our professional mobile
                mechanic service and
                the quality workmanship
                delivered to customers.
              </p>

              <div
                className="
                  mt-12
                  grid
                  gap-6
                  md:grid-cols-2
                "
              >

                {service.gallery.map(
                  (
                    image,
                    index
                  ) => (

                    <div
                      key={index}
                      className="
                        group
                        overflow-hidden
                        rounded-3xl
                        border
                        border-white/10
                      "
                    >

                      <div
                        className="
                          relative
                          h-[260px]
                          md:h-[320px]
                        "
                      >

                        <Image
                          src={image}
alt={`${service.title} Mobile Mechanic Melbourne Image ${index + 1}`}                          fill
                          
                          className="
                            object-cover
                            transition-all
                            duration-700
                            group-hover:scale-110
                          "
                        />

                        <div
                          className="
                            absolute
                            inset-0
                            bg-gradient-to-t
                            from-black/60
                            to-transparent
                          "
                        />

                      </div>

                    </div>

                  )
                )}

              </div>

            </div>

          </div>

        </section>

      )}

      {/* Premium Information Section */}

      <section
        className="
          pb-24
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
              rounded-[32px]
              border
              border-white/10
              bg-gradient-to-br
              from-blue-500/5
              to-white/[0.02]
              p-8
              backdrop-blur-xl
              md:p-12
            "
          >

            <div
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
              Why This Service Matters
            </div>

            <h2
              className="
                mt-6
                text-4xl
                font-bold
                md:text-5xl
              "
            >
              Protect Your Vehicle
              Investment
            </h2>

            <p
              className="
                mt-8
                text-lg
                leading-relaxed
                text-zinc-400
              "
            >
              Regular servicing and
              professional maintenance
              help reduce costly repairs,
              improve reliability and
              keep your vehicle operating
              safely and efficiently.
            </p>

            <p
              className="
                mt-6
                text-lg
                leading-relaxed
                text-zinc-400
              "
            >
              Our mobile mechanic service
              is designed to save you time
              while delivering workshop-
              quality workmanship directly
              to your location.
            </p>

          </div>

        </div>

      </section>

      {/* FAQ Section */}

      <section className="border-t border-white/10 pb-24 pt-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">

          <div className="text-center">
            <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-300">
              FAQ
            </span>

            <h2 className="mt-6 text-4xl font-bold md:text-5xl">
              Frequently Asked Questions
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
              Common questions about {service.title.toLowerCase()}, pricing,
              mobile service availability and booking.
            </p>
          </div>

          <div className="mt-14 space-y-5">
            {serviceFaqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="text-xl font-semibold text-white">
                  {faq.question}
                </h3>

                <p className="mt-4 leading-relaxed text-zinc-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PART 4 START HERE */}
            {/* Final CTA */}

      <section
        className="
          pb-24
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
              relative
              overflow-hidden
              rounded-[36px]
              border
              border-blue-500/20
              bg-gradient-to-br
              from-blue-600/10
              via-black
              to-blue-600/5
              p-8
              text-center
              md:p-16
            "
          >

            {/* Glow */}

            <div
              className="
                absolute
                left-1/2
                top-1/2
                h-[350px]
                w-[350px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-blue-600/10
                blur-[120px]
              "
            />

            <div className="relative z-10">

              <div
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
                Ready To Get Started?
              </div>

              <h2
                className="
                  mt-6
                  text-4xl
                  font-bold
                  md:text-6xl
                "
              >
                Book
                {" "}
                {service.title}
                {" "}
                Today
              </h2>

              <p
                className="
                  mx-auto
                  mt-6
                  max-w-3xl
                  text-lg
                  leading-relaxed
                  text-zinc-400
                "
              >
              Ask about availability and pricing for your vehicle.
We confirm the service details before the work begins.
              </p>

              <div
                className="
                  mt-10
                  flex
                  flex-col
                  justify-center
                  gap-4
                  sm:flex-row
                "
              >

                <Link
                  href={`/book-service?service=${service._id}`}
                  className="
                    rounded-2xl
                    bg-blue-600
                    px-10
                    py-4
                    font-semibold
                    text-white
                    transition-all
                    hover:bg-blue-500
                    hover:shadow-[0_0_40px_rgba(37,99,235,0.45)]
                  "
                >
                  Book {service.title}
                </Link>

                <a
                aria-label={`Call for ${service.title}`}
                  href="tel:+61406396397"
                  className="
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    px-10
                    py-4
                    font-semibold
                    text-white
                    transition-all
                    hover:bg-white/10
                  "
                >
                  Call Now
                </a>

              </div>

              <div className="mt-12">

                <Link
                  href="/services"
                  className="
                    inline-flex
                    min-h-[44px]
                    items-center
                    text-sm
                    font-medium
                    text-zinc-400
                    transition
                    hover:text-white
                  "
                >
                  ← Back To All Services
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
    <Footer />
    </>
  );
}