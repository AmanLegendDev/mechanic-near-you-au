
"use client";

import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";

import FeaturedServicesCarousel from "@/components/FeaturedServicesCarousel";

export default function FeaturedServices({ services }) {
  if (!services?.length) {
    return null;
  }

  return (
    <section
      id="services"
      aria-labelledby="featured-services-heading"
      className="relative isolate overflow-hidden bg-black py-20 md:py-24"
    >
      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-24
          top-0
          h-80
          w-80
          rounded-full
          bg-blue-600/10
          blur-[80px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-24
          bottom-0
          h-80
          w-80
          rounded-full
          bg-blue-600/10
          blur-[80px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.10),transparent_60%)]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-4xl text-center">
          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-blue-500/30
              bg-blue-500/10
              px-5
              py-2
              text-xs
              font-semibold
              tracking-[0.2em]
              text-blue-300
            "
          >
            <MapPin size={14} aria-hidden="true" />
            MOBILE MECHANIC · MELBOURNE WEST
          </div>

          <h2
            id="featured-services-heading"
            className="
              mt-6
              text-3xl
              font-bold
              leading-tight
              tracking-tight
              text-white
              sm:text-4xl
              md:text-5xl
            "
          >
            What We Fix at Your Door
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-2xl
              text-base
              leading-7
              text-zinc-400
              md:text-lg
            "
          >
            From routine servicing and battery replacements to mechanical
            repairs and diagnostics, Mechanic Near You comes to your home,
            workplace or a suitable roadside location across Melbourne’s west.
          </p>

          {/* Trust Indicators */}
          <div
            className="
              mt-7
              flex
              flex-wrap
              items-center
              justify-center
              gap-x-6
              gap-y-3
              text-sm
              text-zinc-300
            "
          >
            <div className="flex items-center gap-2">
              <ShieldCheck
                size={17}
                className="shrink-0 text-blue-400"
                aria-hidden="true"
              />
              <span>Price confirmed before work</span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin
                size={17}
                className="shrink-0 text-blue-400"
                aria-hidden="true"
              />
              <span>Convenient on-site service</span>
            </div>
          </div>
        </div>

        {/* CMS-Driven Services */}
        <div className="mt-12 md:mt-14">
          <FeaturedServicesCarousel services={services} />
        </div>

        {/* Pricing Note */}
        <p className="mx-auto mt-7 max-w-2xl text-center text-sm leading-6 text-zinc-500">
          Prices may vary depending on your vehicle and the parts required.
          Your exact price should be confirmed before work begins.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/services"
            className="
              inline-flex
              min-h-12
              items-center
              justify-center
              gap-2
              rounded-full
              bg-gradient-to-r
              from-blue-600
              to-blue-500
              px-7
              py-3.5
              font-semibold
              text-white
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:shadow-[0_0_30px_rgba(37,99,235,0.30)]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-400
              focus-visible:ring-offset-2
              focus-visible:ring-offset-black
            "
          >
            See All Services & Prices
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

          <a
            href="tel:+61406396397"
            className="
              inline-flex
              min-h-12
              items-center
              justify-center
              rounded-full
              border
              border-white/15
              px-7
              py-3.5
              font-semibold
              text-white
              transition-colors
              duration-300
              hover:border-blue-400/50
              hover:bg-white/5
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-400
            "
          >
            Call 0406 396 397
          </a>
        </div>
      </div>
    </section>
  );
}
