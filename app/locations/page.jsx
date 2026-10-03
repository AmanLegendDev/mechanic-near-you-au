import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";

import WebPageSchema from "@/components/seo/WebPageSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { serviceAreas } from "@/data/serviceAreas";
export const dynamic = "force-static";
export const revalidate = 3600;

export const metadata = {
  title:
    "Service Areas | Mobile Mechanic Melbourne",

  description:
    "Mechanic Near You proudly provides professional mobile mechanic services across Melbourne including Wyndham Vale, Werribee, Tarneit, Point Cook, Hoppers Crossing and Eynesbury.",

  alternates: {
    canonical:
      "https://mechanicnearyou.com.au/locations",
  },

  openGraph: {
    title:
      "Service Areas | Mechanic Near You",

    description:
      "Explore all Melbourne locations where our mobile mechanic services are available.",

    url:
      "https://mechanicnearyou.com.au/locations",

    images: [
      {
        url:
          "https://mechanicnearyou.com.au/og-image.jpg",

        width: 1200,

        height: 630,

        alt:
          "Mechanic Near You Service Areas",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Mechanic Near You Service Areas",

    description:
      "Explore every suburb we currently service across Melbourne.",

    images: [
      "https://mechanicnearyou.com.au/og-image.jpg",
    ],
  },
};

export default function LocationsPage() {
  return (
    <>
      <WebPageSchema
        title="Service Areas"

        description="Professional mobile mechanic services across Melbourne."

        url="https://mechanicnearyou.com.au/locations"
      />

      <BreadcrumbSchema
        items={[
          {
            name: "Home",

            url:
              "https://mechanicnearyou.com.au",
          },
          {
            name: "Locations",

            url:
              "https://mechanicnearyou.com.au/locations",
          },
        ]}
      />

      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What areas does Mechanic Near You service?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Mechanic Near You provides mobile mechanic services across Melbourne, including Wyndham Vale, Werribee, Tarneit, Point Cook, Hoppers Crossing, Eynesbury and surrounding suburbs.",
          },
        },
        {
          "@type": "Question",
          name: "Does the mobile mechanic come to my home?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. Our mobile mechanics can come directly to your home, workplace or suitable roadside location within our service areas.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide same-day mobile mechanic services?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Same-day service may be available depending on your location, the type of repair required and mechanic availability. Contact us to check availability for your vehicle.",
          },
        },
        {
          "@type": "Question",
          name: "What mobile mechanic services are available?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Services include vehicle servicing, battery replacement, diagnostics, brake repairs, engine-related repairs, cooling system repairs and roadside assistance.",
          },
        },
        {
          "@type": "Question",
          name: "Do you service suburbs outside the listed locations?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "We primarily service the Melbourne suburbs listed on this page. If your suburb is not listed, contact Mechanic Near You and we can confirm whether mobile assistance is available for your location.",
          },
        },
        {
          "@type": "Question",
          name: "How can I book a mobile mechanic?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "You can book a mobile mechanic through the Book Service page or contact Mechanic Near You directly to discuss your vehicle and service requirements.",
          },
        },
      ],
    }),
  }}
/>

      <main className="bg-[#050505] text-white">

        <Nav />

        {/* Hero */}

        <section
          className="
            relative
            overflow-hidden
            pt-40
            pb-28
          "
        >          <div
            className="
              absolute
              left-0
              top-0
              h-96
              w-96
              rounded-full
              bg-blue-600/10
              blur-[60px]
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
              blur-[60px]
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

            <div className="mx-auto max-w-4xl text-center">

              <span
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

                Melbourne Service Areas

              </span>

              <h1
                className="
                  mt-8
                  text-5xl
                  font-bold
                  leading-tight
                  md:text-7xl
                "
              >
                Mobile Mechanic
                Service Areas
              </h1>

              <p
                className="
                  mx-auto
                  mt-8
                  max-w-3xl
                  text-lg
                  leading-relaxed
                  text-zinc-400
                "
              >
                Mechanic Near You proudly
                provides professional mobile
                mechanic services across
                Melbourne. Choose your suburb
                below to discover our local
                automotive services,
                roadside assistance,
                diagnostics and repairs.
              </p>

            </div>

          </div>

        </section>
              {/* Why Choose Us */}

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
            blur-[50px]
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

            {/* Left */}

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
                  md:text-6xl
                "
              >
                Trusted Mobile
                Mechanics Across
                Melbourne
              </h2>

              <p
                className="
                  mt-8
                  text-lg
                  leading-relaxed
                  text-zinc-400
                "
              >
                Whether you're dealing
                with a breakdown,
                battery issue, engine
                warning light or routine
                servicing, our fully
                mobile mechanics come
                directly to your home,
                workplace or roadside
                location.
              </p>

              <p
                className="
                  mt-6
                  text-lg
                  leading-relaxed
                  text-zinc-400
                "
              >
                We proudly serve
                multiple suburbs across
                Melbourne with reliable,
                transparent and
                professional automotive
                services designed around
                your convenience.
              </p>

            </div>
                        {/* Right */}

            <div
              className="
                grid
                gap-5
                sm:grid-cols-2
              "
            >

              <div
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-zinc-900/50
                  p-6
                "
              >
                <h3 className="text-xl font-bold text-white">
                  🚗 Fully Mobile
                </h3>

                <p className="mt-3 text-zinc-400 leading-relaxed">
                  We come directly to
                  your location anywhere
                  within our Melbourne
                  service areas.
                </p>

              </div>

              <div
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-zinc-900/50
                  p-6
                "
              >
                <h3 className="text-xl font-bold text-white">
                  ⚡ Same Day Service
                </h3>

                <p className="mt-3 text-zinc-400 leading-relaxed">
                  Fast response times
                  for urgent repairs,
                  diagnostics and
                  roadside assistance.
                </p>

              </div>

              <div
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-zinc-900/50
                  p-6 "
                >
                  <h3 className="text-xl font-bold text-white">
                    🔧 Qualified Mechanics
                  </h3>

                  <p className="mt-3 text-zinc-400 leading-relaxed">
                    Experienced
                    technicians using
                    quality parts and
                    professional tools.
                  </p>

              </div>

              <div
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-zinc-900/50
                  p-6
                "
              >
                <h3 className="text-xl font-bold text-white">
                  ⭐ Honest Pricing
                </h3>

                <p className="mt-3 text-zinc-400 leading-relaxed">
                  Transparent pricing,
                  no hidden costs and
                  quality workmanship on
                  every visit.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>
            {/* Service Areas */}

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
            right-0
            top-0
            h-80
            w-80
            rounded-full
            bg-blue-600/10
            blur-[50px]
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
              OUR LOCATIONS
            </span>

            <h2
              className="
                mt-6
                text-4xl
                font-bold
                md:text-6xl
              "
            >
              Areas We Proudly Serve
            </h2>

            <p
              className="
                mx-auto
                mt-6
                max-w-3xl
                text-zinc-400
              "
            >
              Select your suburb below to
              learn more about our local
              mobile mechanic services,
              roadside assistance and
              vehicle repairs.
            </p>

          </div>

          <div
            className="
              mt-16
              grid
              gap-8
              md:grid-cols-2
              xl:grid-cols-3
            "
          >
                        {serviceAreas.map((area) => (

              <div
                key={area.slug}
                className="
                  group
                  overflow-hidden
                  rounded-[32px]
                  border
                  border-white/10
                  bg-zinc-900/50
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:border-blue-500/30
                  hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)]
                "
              >

                <div className="p-8">

                  <div
                    className="
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-2xl
                      bg-blue-500/10
                      text-blue-400
                    "
                  >
                    <MapPin size={26} />
                  </div>

                  <h3
                    className="
                      mt-8
                      text-2xl
                      font-bold
                      text-white
                    "
                  >
                    {area.name}
                  </h3>

                  <p
                    className="
                      mt-2
                      text-blue-400
                      font-medium
                    "
                  >
                    {area.state}, {area.country}
                  </p>

                  <p
                    className="
                      mt-5
                      leading-relaxed
                      text-zinc-400
                    "
                  >
                    {area.description}
                  </p>
                                    <div
                    className="
                      mt-8
                      grid
                      gap-3
                    "
                  >

                    <Link
                      href={`/locations/${area.slug}`}
                      className="
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/5
                        py-3
                        text-center
                        font-medium
                        text-white
                        transition-all
                        duration-300
                        hover:bg-white/10
                      "
                    >
                      View Area
                    </Link>

                    <Link
                      href="/book-service"
                      className="
                        flex
                        items-center
                        justify-center
                        gap-2
                        rounded-2xl
                        bg-blue-600
                        py-3
                        font-semibold
                        text-white
                        transition-all
                        duration-300
                        hover:bg-blue-500
                      "
                    >
                      Book Service

                      <ArrowRight size={18} />

                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>
            {/* Why We Serve These Areas */}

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
            h-96
            w-96
            rounded-full
            bg-blue-600/10
            blur-[60px]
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

          <div className="mx-auto max-w-4xl text-center">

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
              LOCAL EXPERTISE
            </span>

            <h2
              className="
                mt-6
                text-4xl
                font-bold
                leading-tight
                md:text-6xl "
              >
                Trusted Mobile Mechanics
                Across Melbourne's West
            </h2>

            <p
              className="
                mt-8
                text-lg
                leading-relaxed
                text-zinc-400
              "
            >
              At Mechanic Near You, we understand
              that vehicle problems can happen
              anywhere and at any time. That's why
              we provide fully mobile mechanic
              services across Melbourne's western
              suburbs, bringing professional repairs,
              diagnostics and servicing directly to
              your home, workplace or roadside
              location.
            </p>

          </div>
                    <div
            className="
              mt-20
              grid
              gap-10
              lg:grid-cols-3
            "
          >

            <div
              className="
                rounded-[32px]
                border
                border-white/10
                bg-zinc-900/50
                p-8
              "
            >

              <h3
                className="
                  text-2xl
                  font-bold
                  text-white
                "
              >
                Local Knowledge
              </h3>

              <p
                className="
                  mt-5
                  leading-relaxed
                  text-zinc-400
                "
              >
                Our mechanics regularly work
                throughout Wyndham Vale,
                Werribee, Tarneit, Point Cook,
                Hoppers Crossing and surrounding
                suburbs, allowing faster response
                times and reliable local support.
              </p>

            </div>
                        <div
              className="
                rounded-[32px]
                border
                border-white/10
                bg-zinc-900/50
                p-8
              "
            >

              <h3
                className="
                  text-2xl
                  font-bold
                  text-white
                "
              >
                Complete Vehicle Care
              </h3>

              <p
                className="
                  mt-5
                  leading-relaxed
                  text-zinc-400
                "
              >
                From routine servicing and oil
                changes to battery replacement,
                brake repairs, engine diagnostics,
                cooling system repairs and roadside
                assistance, we provide complete
                automotive solutions wherever your
                vehicle is located.
              </p>

            </div>
                        <div
              className="
                rounded-[32px]
                border
                border-white/10
                bg-zinc-900/50
                p-8
              "
            >

              <h3
                className="
                  text-2xl
                  font-bold
                  text-white
                "
              >
                Convenient & Reliable
              </h3>

              <p
                className="
                  mt-5
                  leading-relaxed
                  text-zinc-400
                "
              >
                Our goal is to save you time,
                reduce stress and keep your
                vehicle running safely without
                requiring you to organise towing
                or visit a workshop. Professional
                mobile mechanic services are only
                a phone call away.
              </p>

            </div>

          </div>

        </div>

      </section>
            {/* Call To Action */}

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
            inset-0
            bg-gradient-to-br
            from-blue-600/10
            via-transparent
            to-blue-500/5
          "
        />

        <div
          className="
            relative
            z-10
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
              from-zinc-900
              to-[#050505]
              p-10
              md:p-16
            "
          >

            <div className="mx-auto max-w-4xl text-center">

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
                AVAILABLE 7 DAYS
              </span>

              <h2
                className="
                  mt-8
                  text-4xl
                  font-bold
                  leading-tight
                  md:text-6xl
                "
              >
                Need a Mobile Mechanic
                Today?
              </h2>

              <p
                className="
                  mx-auto
                  mt-8
                  max-w-3xl
                  text-lg
                  leading-relaxed
                  text-zinc-400
                "
              >
                Whether your vehicle won't
                start, needs a battery
                replacement, brake repairs,
                diagnostics or scheduled
                servicing, our experienced
                mobile mechanics are ready
                to come directly to your
                location anywhere across
                Melbourne.
              </p>

              <div
                className="
                  mt-12
                  flex
                  flex-col
                  justify-center
                  gap-4
                  sm:flex-row
                "
              >

                <Link
                  href="/book-service"
                  className="
                    rounded-2xl
                    bg-blue-600
                    px-10
                    py-4
                    font-semibold
                    text-white
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:bg-blue-500
                    hover:shadow-[0_0_40px_rgba(37,99,235,0.4)]
                  "
                >
                  Book Mobile Mechanic
                </Link>

                <a
                  href="tel:+61406396397"
                  className="
                    flex
                    items-center
                    justify-center
                    gap-3
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    px-10
                    py-4
                    font-semibold
                    text-white
                    transition-all
                    duration-300
                    hover:bg-white/10
                  "
                >
                  Call +61 406 396 397
                </a>

              </div>

              <div
                className="
                  mt-12
                  grid
                  gap-6
                  text-left
                  md:grid-cols-3
                "
              >

                <div>

                  <h3
                    className="
                      text-xl
                      font-bold
                      text-white
                    "
                  >
                    Same-Day Service
                  </h3>

                  <p
                    className="
                      mt-3
                      text-zinc-400
                    "
                  >
                    Fast response across
                    Melbourne and nearby
                    suburbs.
                  </p>

                </div>

                <div>

                  <h3
                    className="
                      text-xl
                      font-bold
                      text-white
                    "
                  >
                    Transparent Pricing
                  </h3>

                  <p
                    className="
                      mt-3
                      text-zinc-400
                    "
                  >
                    Honest quotes before
                    work begins with no
                    hidden surprises.
                  </p>

                </div>

                <div>

                  <h3
                    className="
                      text-xl
                      font-bold
                      text-white
                    "
                  >
                    Trusted Mechanics
                  </h3>

                  <p
                    className="
                      mt-3
                      text-zinc-400
                    "
                  >
                    Reliable mobile
                    mechanics delivering
                    quality workmanship.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FAQ */}
<section
  id="location-faq"
  aria-labelledby="location-faq-heading"
  className="border-t border-white/10 bg-[#050505] py-24"
>
  <div className="mx-auto max-w-5xl px-6 lg:px-8">
    <div className="mx-auto max-w-3xl text-center">
      <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-300">
        SERVICE AREA FAQ
      </span>

      <h2
        id="location-faq-heading"
        className="mt-6 text-4xl font-bold md:text-6xl"
      >
        Mobile Mechanic Service Area FAQs
      </h2>

      <p className="mt-6 text-lg leading-relaxed text-zinc-400">
        Find answers to common questions about our mobile mechanic service
        areas across Melbourne.
      </p>
    </div>

    <div className="mt-14 divide-y divide-white/10 rounded-[32px] border border-white/10 bg-zinc-900/50">
      {[
        {
          question: "What areas does Mechanic Near You service?",
          answer:
            "Mechanic Near You provides mobile mechanic services across Melbourne, including Wyndham Vale, Werribee, Tarneit, Point Cook, Hoppers Crossing, Eynesbury and surrounding suburbs.",
        },
        {
          question: "Does the mobile mechanic come to my home?",
          answer:
            "Yes. Our mobile mechanics can come directly to your home, workplace or suitable roadside location within our service areas.",
        },
        {
          question: "Do you provide same-day mobile mechanic services?",
          answer:
            "Same-day service may be available depending on your location, the type of repair required and mechanic availability. Contact us to check availability for your vehicle.",
        },
        {
          question: "What mobile mechanic services are available?",
          answer:
            "Services include vehicle servicing, battery replacement, diagnostics, brake repairs, engine-related repairs, cooling system repairs and roadside assistance.",
        },
        {
          question: "Do you service suburbs outside the listed locations?",
          answer:
            "We primarily service the Melbourne suburbs listed on this page. If your suburb is not listed, contact Mechanic Near You and we can confirm whether mobile assistance is available for your location.",
        },
        {
          question: "How can I book a mobile mechanic?",
          answer:
            "You can book a mobile mechanic through the Book Service page or contact Mechanic Near You directly to discuss your vehicle and service requirements.",
        },
      ].map((item) => (
        <details
          key={item.question}
          className="group px-6 md:px-8"
        >
          <summary className="cursor-pointer list-none py-6 text-lg font-semibold text-white marker:hidden">
            <span className="flex items-center justify-between gap-6">
              {item.question}

              <span className="text-blue-400 transition-transform duration-300 group-open:rotate-45">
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
            {/* Contact */}

      <ContactSection />

      <Footer />

    </main>

    </>
  );
}