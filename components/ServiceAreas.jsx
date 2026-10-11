
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
} from "lucide-react";

import { serviceAreas } from "@/data/serviceAreas";

const featuredSuburbs = [
  "Wyndham Vale",
  "Manor Lakes",
  "Werribee",
  "Hoppers Crossing",
  "Tarneit",
  "Point Cook",
  "Williams Landing",
  "Altona",
  "Melton",
  "Caroline Springs",
  "Lara",
  "Geelong",
];

export default function ServiceAreas() {
  const featuredAreas = featuredSuburbs
    .map((name) =>
      serviceAreas.find(
        (area) => area.name.toLowerCase() === name.toLowerCase()
      )
    )
    .filter(Boolean);

  const areasToShow = featuredAreas.length
    ? featuredAreas.slice(0, 12)
    : serviceAreas.slice(0, 12);

  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="relative overflow-hidden py-20 md:py-24"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-0
          top-0
          h-80
          w-80
          rounded-full
          bg-blue-600/10
          blur-[60px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          bottom-0
          right-0
          h-80
          w-80
          rounded-full
          bg-blue-600/10
          blur-[60px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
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
            <MapPin size={15} aria-hidden="true" />
            SERVICE AREAS
          </span>

          <h2
            id="service-areas-heading"
            className="
              mt-6
              text-3xl
              font-bold
              leading-tight
              text-white
              sm:text-4xl
              md:text-5xl
            "
          >
            Where We Come to You
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-zinc-400">
            Based in Wyndham Vale, Mechanic Near You provides mobile
            car servicing and repairs across Melbourne’s west and down
            to Geelong. We come to your home, workplace or a suitable
            roadside location.
          </p>
        </div>

        {/* Coverage Card */}
        <div
          className="
            mt-12
            overflow-hidden
            rounded-[32px]
            border
            border-white/10
            bg-zinc-900/50
            p-6
            md:mt-16
            md:p-10
          "
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
            {/* Introduction */}
            <div className="lg:w-[35%]">
              <h3 className="text-2xl font-bold leading-snug text-white md:text-3xl">
                Mobile Mechanic Across Melbourne’s West
              </h3>

              <p className="mt-5 leading-7 text-zinc-400">
                Need a mechanic without taking your car to a workshop?
                Explore our service areas to find your suburb and learn
                more about local mobile mechanic services.
              </p>

              <div className="mt-7 flex items-start gap-3">
                <MapPin
                  size={20}
                  className="mt-0.5 shrink-0 text-blue-400"
                  aria-hidden="true"
                />

                <div>
                  <p className="font-semibold text-white">
                    Based in Wyndham Vale
                  </p>
                  <p className="mt-1 text-sm leading-6 text-zinc-400">
                    Servicing Melbourne’s west and Geelong, subject to
                    location and appointment availability.
                  </p>
                </div>
              </div>
            </div>

            {/* Featured Locations */}
            <div className="grid flex-1 gap-3 sm:grid-cols-2">
              {areasToShow.map((area) => (
                <Link
                  key={area.slug}
                  href={`/locations/${area.slug}`}
                  className="
                    group
                    flex
                    min-w-0
                    items-center
                    gap-3
                    rounded-2xl
                    border
                    border-white/10
                    bg-black/30
                    p-4
                    transition-all
                    duration-300
                    hover:border-blue-500/30
                    hover:bg-blue-500/5
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-blue-400
                  "
                >
                  <span
                    className="
                      flex
                      h-10
                      w-10
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-blue-500/10
                      text-blue-400
                    "
                  >
                    <MapPin size={18} aria-hidden="true" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-white">
                      {area.name}
                    </span>

                    <span className="mt-1 block text-xs text-zinc-500">
                      View service area
                    </span>
                  </span>

                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="
                      shrink-0
                      text-zinc-500
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                      group-hover:text-blue-400
                    "
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 border-t border-white/10 pt-8 text-center">
            <p className="mx-auto mb-5 max-w-2xl text-sm leading-6 text-zinc-400">
              Check the full list of locations we cover and find the
              relevant service-area page for your suburb.
            </p>

            <Link
              href="/locations"
              className="
                inline-flex
                min-h-12
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-blue-600
                px-7
                py-3.5
                font-semibold
                text-white
                transition-colors
                duration-300
                hover:bg-blue-700
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-blue-400
                focus-visible:ring-offset-2
                focus-visible:ring-offset-black
              "
            >
              See All Service Areas
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
