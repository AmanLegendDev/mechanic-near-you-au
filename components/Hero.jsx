import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";

import Nav from "./Nav";
import { cinzel } from "@/app/fonts";

export default function Hero() {
  return (
    <>
      <Nav />

      <section
        id="home"
        className="
          relative
          min-h-[90vh]
          overflow-hidden
          md:min-h-screen
        "
      >
        {/* Hero Background */}
        <Image
          src="/hero-bg.jpg"
          alt="Mobile mechanic servicing a vehicle in Melbourne"
          fill
          priority
          sizes="100vw"
          quality={70}
          className="object-cover"
        />

        {/* Overlay */}
        <div
          aria-hidden="true"
          className="
            absolute
            inset-0
            bg-black/30
            md:bg-black/40
          "
        />

        {/* Hero Content */}
        <div
          className="
            relative
            z-10
            mx-auto
            flex
            min-h-[90vh]
            max-w-7xl
            items-start
            px-4
            pb-4
            pt-20
            md:min-h-screen
            md:pb-20
            lg:px-8
          "
        >
          <div className="max-w-3xl">

            {/* Badge */}
            <div
              className="
                mt-10
                inline-flex
                items-center
                rounded-full
                border
                border-blue-500/30
                bg-blue-500/15
                px-4
                py-2
                text-[10px]
                font-semibold
                tracking-[0.25em]
                text-blue-300
                md:text-[11px]
              "
            >
              MELBOURNE MOBILE MECHANIC
            </div>

            {/* Heading */}
            <h1
              className="
                mt-3
                text-3xl
                font-bold
                leading-[0.95]
                tracking-tight
                text-white
                sm:text-5xl
                lg:text-6xl
              "
            >
              MOBILE MECHANIC

              <span className="block text-blue-400">
                AT YOUR
              </span>

              DOORSTEP
            </h1>

            {/* Description */}
            <p
              className="
                mt-3
                max-w-xl
                text-sm
                leading-6
                text-zinc-200
                sm:text-base
                lg:text-lg
              "
            >
              Melbourne&apos;s trusted mobile mechanic. We come to your home,
              workplace, or roadside location across Wyndham Vale, Werribee,
              Hoppers Crossing, Tarneit, Point Cook, and Eynesbury.
            </p>

            {/* Buttons */}
            <div
              className="
                mt-5
                flex
                flex-col
                gap-3
                sm:flex-row
              "
            >
              <Link
                href="/book-service"
                aria-label="Book Mobile Mechanic"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  bg-blue-600
                  px-6
                  py-3
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:bg-blue-500
                  hover:shadow-[0_0_40px_rgba(37,99,235,0.45)]
                "
              >
                Book Service

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />
              </Link>

              <a
                href="tel:+61406396397"
                aria-label="Call Mechanic Near You"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                  px-6
                  py-3
                  font-semibold
                  text-white
                "
              >
                <Phone
                  size={18}
                  aria-hidden="true"
                />

                Call Now
              </a>
            </div>

          </div>
        </div>

        {/* Bottom Services Strip */}
        <div
          className="
            absolute
            bottom-0
            left-0
            z-20
            w-full
            border-t
            border-white/5
            bg-black/95
          "
        >
          <div
            className="
              mx-auto
              grid
              max-w-7xl
              grid-cols-2
              md:grid-cols-4
            "
          >

            {/* Service */}
            <div className="py-3 text-center">
              <p
                className={`${cinzel.className} text-xl text-blue-400/70 md:text-2xl`}
              >
                Service
              </p>

              <p
                className={`${cinzel.className} text-xl text-white md:text-2xl`}
              >
                Car Servicing
              </p>
            </div>

            {/* Repairs */}
            <div className="py-3 text-center">
              <p
                className={`${cinzel.className} text-xl text-blue-400 md:text-2xl`}
              >
                Repairs
              </p>

              <p
                className={`${cinzel.className} text-xl text-white md:text-2xl`}
              >
                Fault Check
              </p>
            </div>

            {/* Electrical */}
            <div className="py-3 text-center">
              <p
                className={`${cinzel.className} text-lg tracking-wider text-blue-400/70 md:text-2xl`}
              >
                Electrical
              </p>

              <p
                className={`${cinzel.className} line-clamp-1 text-lg tracking-wider text-white md:text-2xl`}
              >
                Battery Replace
              </p>
            </div>

            {/* Emergency */}
            <div className="py-3 text-center">
              <p
                className={`${cinzel.className} text-base text-blue-400/70 md:text-xl`}
              >
                Emergency
              </p>

              <p
                className={`${cinzel.className} text-base text-white md:text-xl`}
              >
                Roadside Assistance
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}