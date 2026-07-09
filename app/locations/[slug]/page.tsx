import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, ArrowRight } from "lucide-react";

import { connectDB } from "@/app/lib/db";
import Service from "@/models/Service";
import Image from "next/image";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";

import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { serviceAreas } from "@/data/serviceAreas";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return serviceAreas.map((area) => ({
    slug: area.slug,
  }));
}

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
    title: `${area.title} | Mechanic Near You`,

    description: area.description,

    alternates: {
      canonical: `https://mechanicnearyou.com.au/locations/${area.slug}`,
    },

    openGraph: {
      title: area.title,

      description: area.description,

      url: `https://mechanicnearyou.com.au/locations/${area.slug}`,

      images: [
        {
          url: "https://mechanicnearyou.com.au/og-image.jpg",
          width: 1200,
          height: 630,
          alt: area.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",

      title: area.title,

      description: area.description,

      images: [
        "https://mechanicnearyou.com.au/og-image.jpg",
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

  const pageUrl = `https://mechanicnearyou.com.au/locations/${area.slug}`;

  await connectDB();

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
        title={area.title}
        description={area.description}
        url={pageUrl}
      />

      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "https://mechanicnearyou.com.au",
          },
          {
            name: "Locations",
            url: "https://mechanicnearyou.com.au/locations",
          },
          {
            name: area.name,
            url: pageUrl,
          },
        ]}
      />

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
                {area.title}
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
                {area.description}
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
                Trusted Mobile Mechanic
                Services in {area.name}
              </h2>

              <p
                className="
                  mt-8
                  text-lg
                  leading-relaxed
                  text-zinc-400
                "
              >
                Whether you're at home,
                at work or stranded on
                the roadside, our mobile
                mechanics deliver
                professional automotive
                repairs directly to your
                location throughout
                {` ${area.name}`}.
              </p>
                            <p
                className="
                  mt-6
                  text-lg
                  leading-relaxed
                  text-zinc-400
                "
              >
                From routine servicing
                and diagnostics to
                emergency roadside
                assistance and battery
                replacement, our team
                provides reliable
                solutions designed to
                get you safely back on
                the road.
              </p>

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
              Services Available
              in {area.name}
            </h2>

            <p
              className="
                mx-auto
                mt-6
                max-w-3xl
                text-zinc-400
              "
            >
              Our experienced mobile mechanics
              provide a complete range of
              automotive services throughout
              {` ${area.name}`} and nearby areas.
            </p>

          </div>
                    <div
            className="
              mt-16
              grid
              gap-6
              md:grid-cols-2
              xl:grid-cols-3
            "
          >
                 

              
              {services.map((service: any) => (

  <Link
    key={service.slug}
    href={`/services/${service.slug}`}
    className="
      group
      overflow-hidden
      rounded-[32px]
      border
      border-white/10
      bg-zinc-900/50
      transition-all
      duration-300
      hover:-translate-y-2
      hover:border-blue-500/30
    "
  >

    <div className="relative h-60 overflow-hidden">

      <Image
  src={service.featuredImage || "/placeholder.jpg"}
        alt={service.title}
        fill
        className="
          object-cover
          transition-transform
          duration-500
          group-hover:scale-110
        "
      />

    </div>

    <div className="p-7">

      <h3
        className="
          text-2xl
          font-bold
          text-white
        "
      >
        {service.title}
      </h3>

      <p
        className="
          mt-4
          line-clamp-3
          text-zinc-400
        "
      >
        {service.shortDescription}
      </p>
            <div
        className="
          mt-8
          flex
          items-center
          justify-between
        "
      >

        <div>

          <p
            className="
              text-sm
              text-zinc-500
            "
          >
            Starting From
          </p>

          <p
            className="
              mt-1
              text-xl
              font-bold
              text-blue-400
            "
          >
            ${service.startingPrice}
          </p>

        </div>

        <div
          className="
            flex
            items-center
            gap-2
            font-semibold
            text-blue-400
          "
        >

          View Service

          <ArrowRight
            size={18}
            className="
              transition-transform
              duration-300
              group-hover:translate-x-2
            "
          />

        </div>

      </div>

    </div>

  </Link>

))}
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
                Need a Mobile Mechanic
                in {area.name}?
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
                Whether your vehicle
                needs servicing,
                diagnostics,
                roadside assistance
                or emergency repairs,
                our experienced
                mechanics are ready
                to help across
                {` ${area.name}`}.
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

            