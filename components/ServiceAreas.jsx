import Link from "next/link";
import {
  MapPin,
  CheckCircle2,
} from "lucide-react";

import { serviceAreas } from "@/data/serviceAreas";

export default function ServiceAreas() {
  return (
    <section
      className="
        relative
        overflow-hidden
        py-24
      "
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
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
        aria-hidden="true"
        className="
          absolute
          right-0
          bottom-0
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
        {/* Header */}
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
            SERVICE AREAS
          </span>

          <h2
            className="
              mt-6
              text-4xl
              font-bold
              text-white
              md:text-6xl
            "
          >
            Areas We Serve
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-2xl
              text-zinc-400
            "
          >
            Professional mobile mechanic
            services delivered directly
            to your home, workplace or
            roadside location across
            Melbourne West.
          </p>
        </div>

        {/* Main Card */}
        <div
          className="
            mt-16
            overflow-hidden
            rounded-[36px]
            border
            border-white/10
            bg-zinc-900/50
            p-8
            md:p-12
          "
        >
          <div
            className="
              grid
              gap-8
              lg:grid-cols-[1.2fr_1fr]
              lg:items-center
            "
          >
            {/* Left */}
            <div>
              <h3
                className="
                  text-3xl
                  font-bold
                  text-white
                "
              >
                Mobile Mechanic
                Coverage Area
              </h3>

              <p
                className="
                  mt-5
                  leading-relaxed
                  text-zinc-400
                "
              >
                We proudly provide
                professional mobile
                mechanic services
                throughout Melbourne
                West with fast response
                times and reliable
                automotive support.
              </p>

              <div
                className="
                  mt-8
                  inline-flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-green-500/20
                  bg-green-500/10
                  px-5
                  py-3
                  text-green-300
                "
              >
                <CheckCircle2
                  size={18}
                  aria-hidden="true"
                />

                Same Day Service
                Available
              </div>
            </div>

            {/* Right */}
            <div
              className="
                grid
                gap-4
                sm:grid-cols-2
              "
            >
              {serviceAreas.slice(0, 10).map((area) => (
                <Link
                  key={area.slug}
                  href={`/locations/${area.slug}`}
                  className="
                    group
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    border
                    border-white/10
                    bg-black/30
                    p-4
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-blue-500/30
                    hover:bg-blue-500/5
                  "
                >
                  <div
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
                    <MapPin
                      size={18}
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="font-medium text-white">
                      {area.name}
                    </h3>

                    <p className="text-xs text-zinc-500">
                      View Location →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div
            className="
              mt-12
              flex
              flex-col
              items-center
              text-center
            "
          >
            <p className="mb-5 max-w-2xl text-sm text-zinc-400">
              Explore every suburb where our mobile mechanics
              provide professional on-site repairs and servicing
              across Melbourne West.
            </p>

            <Link
              href="/locations"
              className="
                inline-flex
                cursor-pointer
                items-center
                justify-center
                rounded-xl
                bg-blue-600
                px-8
                py-4
                font-semibold
                text-white
                transition-all
                duration-300
                hover:bg-blue-700
              "
            >
              View All Service Locations
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}