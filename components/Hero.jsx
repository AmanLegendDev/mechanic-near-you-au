
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Phone,
  CheckCircle2,
  Star,
  CalendarDays,
} from "lucide-react";

import Nav from "./Nav";
import { cinzel } from "@/app/fonts";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/data/googleReviews";

const trustPoints = [
  "Price agreed before work starts",
  "No tow truck or waiting room",
  "Home, workplace or roadside",
];

const services = [
  {
    label: "Service",
    title: "Car Servicing",
  },
  {
    label: "Repairs",
    title: "Fault Check",
  },
  {
    label: "Electrical",
    title: "Battery Replace",
  },
  {
    label: "Emergency",
    title: "Roadside Assistance",
  },
];

export default function Hero() {
  return (
    <>
      <Nav />

      <section
        id="home"
        className="
          relative
          isolate
          min-h-[820px]
          overflow-hidden
          bg-black
          sm:min-h-[850px]
          lg:min-h-[850px]
        "
      >
        {/* Hero Background */}
        <Image
          src="/hero-bg.jpg"
          alt="Mobile mechanic inspecting a vehicle beside a service van in Melbourne"
          fill
          priority
          sizes="100vw"
          quality={85}
          className="
            -z-20
            object-cover
            object-[62%_center]
            md:object-center
          "
        />

        {/* Cinematic Overlay */}
        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            -z-10
            bg-gradient-to-r
            from-black/90
            via-black/65
            to-black/30
          "
        />

        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            -z-10
            bg-gradient-to-t
            from-black
            via-transparent
            to-black/20
          "
        />

        {/* Hero Content */}
        <div
          className="
            relative
            z-10
            mx-auto
            flex
            min-h-[820px]
            max-w-7xl
            items-start
            px-5
            pb-48
            pt-28
            sm:min-h-[850px]
            sm:px-8
            sm:pt-32
            lg:min-h-[850px]
            lg:items-center
            lg:px-10
            lg:pb-44
            lg:pt-24
          "
        >
          <div className="w-full max-w-3xl">
            {/* Location Badge */}
            <div
              className="
                inline-flex
                items-center
                gap-2.5
                rounded-full
                border
                border-blue-400/30
                bg-blue-950/60
                px-4
                py-2.5
                text-[10px]
                font-bold
                uppercase
                tracking-[0.22em]
                text-blue-200
                shadow-lg
                backdrop-blur-md
                sm:text-xs
              "
            >
              <span
                aria-hidden="true"
                className="
                  h-2
                  w-2
                  rounded-full
                  bg-blue-400
                  shadow-[0_0_12px_rgba(96,165,250,0.8)]
                "
              />
              Melbourne Mobile Mechanic
            </div>

            {/* Main SEO Heading */}
            <h1
              className={`
                ${cinzel.className}
                mt-6
                max-w-3xl
                text-[2.2rem]
                font-bold
                uppercase
                leading-[1.12]
                tracking-[-0.045em]
                text-white
                drop-shadow-2xl
                sm:text-5xl
                sm:leading-[1.1]
                md:text-6xl
                lg:text-[4rem]
                xl:text-[4.5rem]
              `}
            >
              Mobile Mechanic{" "}
              <span className="mt-1 block text-blue-400">
                in Melbourne&apos;s West.
              </span>{" "}
              <span className="mt-1 block">
                We Come to You.
              </span>
            </h1>

            {/* Homepage Introduction */}
            <p
              className="
                mt-6
                max-w-2xl
                text-sm
                leading-7
                text-zinc-200
                sm:text-base
                sm:leading-8
                lg:text-lg
              "
            >
              Mechanic Near You is a mobile mechanic based in Wyndham Vale.
              We service and repair cars at your home, workplace or roadside
              across Melbourne&apos;s west, 7 days a week from 7 am to 9 pm.
              You get the price before we start, and same-day visits are
              often available.
            </p>

            {/* Primary Actions */}
            <div
              className="
                mt-8
                flex
                flex-col
                gap-3
                sm:flex-row
                sm:items-center
              "
            >
              <Link
                href="/book-service"
                aria-label="Book a mobile mechanic"
                className="
                  group
                  inline-flex
                  min-h-14
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  bg-blue-600
                  px-7
                  py-4
                  text-sm
                  font-bold
                  text-white
                  shadow-[0_8px_30px_rgba(37,99,235,0.3)]
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:bg-blue-500
                  hover:shadow-[0_12px_40px_rgba(37,99,235,0.45)]
                  sm:text-base
                "
              >
                Book a Mechanic
                <ArrowRight
                  size={19}
                  aria-hidden="true"
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                />
              </Link>

              <a
                href="tel:+61406396397"
                aria-label="Call Mechanic Near You on 0406 396 397"
                className="
                  inline-flex
                  min-h-14
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  border
                  border-white/20
                  bg-black/40
                  px-7
                  py-4
                  text-sm
                  font-bold
                  text-white
                  backdrop-blur-md
                  transition-all
                  duration-300
                  hover:border-white/40
                  hover:bg-white/10
                  sm:text-base
                "
              >
                <Phone size={18} aria-hidden="true" />
                Call 0406 396 397
              </a>
            </div>

            {/* Trust Indicators */}
            <div
              className="
                mt-7
                flex
                flex-wrap
                gap-x-5
                gap-y-3
                border-t
                border-white/15
                pt-5
                sm:gap-x-6
              "
            >
              {trustPoints.map((point) => (
                <div
                  key={point}
                  className="
                    inline-flex
                    items-center
                    gap-2
                    text-xs
                    text-zinc-200
                    sm:text-sm
                  "
                >
                  <CheckCircle2
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-blue-400"
                  />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* Google Rating */}
            <a
              href="https://www.google.com/maps/place/Mechanic+near+you+auto+services/@-37.874555,144.617586,17z/data=!4m6!3m5!1s0x6ad6851da650ded3:0xd65462cb862a772b!8m2!3d-37.8745555!4d144.6175857!16s%2Fg%2F11z5yw39r2?hl=en&entry=ttu&g_ep=EgoyMDI2MTAwNy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Mechanic Near You Google reviews"
              className="
                mt-6
                inline-flex
                items-center
                gap-3
                rounded-2xl
                border
                border-white/10
                bg-black/40
                px-4
                py-3
                backdrop-blur-md
                transition-colors
                hover:border-blue-400/40
                hover:bg-black/60
              "
            >
              <span
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  bg-blue-500/15
                  text-blue-300
                "
              >
                <Star
                  size={21}
                  fill="currentColor"
                  aria-hidden="true"
                />
              </span>

              <span>
                <span className="flex items-center gap-2">
                  <span className="text-lg font-bold text-white">
                    {GOOGLE_RATING}/5
                  </span>
                  <span
                    className="
                      flex
                      items-center
                      gap-0.5
                      text-amber-400
                    "
                    aria-label="Google rating"
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={12}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                </span>
                <span className="mt-0.5 block text-xs text-zinc-400">
                  Based on {GOOGLE_REVIEW_COUNT} Google reviews
                </span>
              </span>

              <ArrowRight
                size={16}
                aria-hidden="true"
                className="ml-1 text-zinc-400"
              />
            </a>
          </div>
        </div>

        {/* Service Hours Card */}
        <a
          href="tel:+61406396397"
          aria-label="Call Mechanic Near You between 7 am and 9 pm"
          className="
            absolute
            bottom-36
            right-5
            z-20
            hidden
            items-center
            gap-3
            rounded-2xl
            border
            border-white/15
            bg-zinc-950/85
            px-4
            py-3
            shadow-xl
            backdrop-blur-xl
            transition-colors
            hover:border-blue-400/50
            sm:flex
            lg:bottom-40
            lg:right-10
          "
        >
          <span
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-blue-500/15
              text-blue-400
            "
          >
            <CalendarDays size={20} aria-hidden="true" />
          </span>

          <span>
            <span className="block text-xs font-bold text-white">
              Call Us
            </span>
            <span className="mt-1 block text-xs text-zinc-400">
              7 days · 7 am–9 pm
            </span>
          </span>
        </a>

        {/* Bottom Services Strip */}
        <div
          className="
            absolute
            bottom-0
            left-0
            z-20
            w-full
            border-t
            border-white/10
            bg-black/95
            shadow-[0_-15px_50px_rgba(0,0,0,0.35)]
            backdrop-blur-xl
          "
        >
          <div
            className="
              mx-auto
              grid
              max-w-7xl
              grid-cols-2
              divide-x
              divide-y
              divide-white/10
              sm:divide-y-0
              md:grid-cols-4
              md:px-4
              lg:px-8
            "
          >
            {services.map((service) => (
              <div
                key={service.label}
                className="
                  flex
                  min-h-[76px]
                  flex-col
                  items-center
                  justify-center
                  gap-1
                  px-2
                  py-3
                  text-center
                  sm:min-h-[86px]
                "
              >
                <p
                  className={`
                    ${cinzel.className}
                    text-sm
                    uppercase
                    tracking-wider
                    text-blue-400
                    sm:text-base
                    lg:text-lg
                  `}
                >
                  {service.label}
                </p>

                <p
                  className={`
                    ${cinzel.className}
                    text-sm
                    font-bold
                    text-white
                    sm:text-base
                    lg:text-lg
                  `}
                >
                  {service.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
