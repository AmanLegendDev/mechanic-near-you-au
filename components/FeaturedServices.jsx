"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import FeaturedServicesCarousel from "@/components/FeaturedServicesCarousel";

export default function FeaturedServices({ services }) {
  if (!services?.length) {
    return null;
  }

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-black py-24"
    >
      {/* Background Effects */}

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
          absolute
          bottom-0
          right-0
          h-80
          w-80
          rounded-full
          bg-blue-600/10
          blur-[40px]
        "
      />

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.12),transparent_65%)]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}

        <div className="mx-auto max-w-4xl text-center">
          <div
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-blue-500/30
              bg-blue-500/10
              px-5
              py-2
              text-xs
              font-semibold
              tracking-[0.25em]
              text-blue-300
            "
          >
            FEATURED SERVICES
          </div>

          <h2 className="mt-5 text-4xl font-bold text-white md:text-6xl">
            Professional Automotive Services
          </h2>

          <div
            className="
              mx-auto
              mt-5
              h-px
              w-32
              bg-gradient-to-r
              from-transparent
              via-blue-500
              to-transparent
            "
          />

          <p className="mx-auto mt-5 max-w-2xl text-zinc-400 md:text-lg">
            From routine maintenance to advanced diagnostics, we deliver
            professional automotive solutions with reliability, precision and
            care.
          </p>
        </div>

        {/* Services Carousel */}

        <div className="mt-12">
          <FeaturedServicesCarousel services={services} />
        </div>

        {/* CTA */}

        <div className="mt-14 text-center">
          <Link
            href="/services"
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-gradient-to-r
              from-blue-600
              to-blue-500
              px-8
              py-4
              font-semibold
              text-white
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-[0_0_40px_rgba(37,99,235,0.45)]
            "
          >
            View All Services

            <ArrowRight
              size={18}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}