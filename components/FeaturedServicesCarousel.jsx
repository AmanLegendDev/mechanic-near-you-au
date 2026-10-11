
"use client";

import Link from "next/link";
import Image from "next/image";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function FeaturedServicesCarousel({ services }) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
    },
    [
      Autoplay({
        delay: 4000,
        stopOnInteraction: true,
      }),
    ]
  );

  if (!services?.length) {
    return null;
  }

  const scrollPrev = () => {
    emblaApi?.scrollPrev();
  };

  const scrollNext = () => {
    emblaApi?.scrollNext();
  };

  return (
    <div className="relative">
      {/* Previous */}
      <button
        type="button"
        onClick={scrollPrev}
        aria-label="Previous services"
        className="
          absolute
          left-0
          top-1/2
          z-20
          -translate-y-1/2
          rounded-full
          border
          border-white/10
          bg-black/70
          p-3
          text-white
          transition
          hover:bg-blue-600
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-blue-400
        "
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>

      {/* Next */}
      <button
        type="button"
        onClick={scrollNext}
        aria-label="Next services"
        className="
          absolute
          right-0
          top-1/2
          z-20
          -translate-y-1/2
          rounded-full
          border
          border-white/10
          bg-black/70
          p-3
          text-white
          transition
          hover:bg-blue-600
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-blue-400
        "
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>

      {/* Carousel */}
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {services.map((service) => {
            const hasPrice =
              service.startingPrice !== null &&
              service.startingPrice !== undefined &&
              service.startingPrice !== "";

            const imageSrc =
              service.featuredImage || "/placeholder.jpg";

            return (
              <div
                key={service.slug}
                className="
                  min-w-0
                  flex-[0_0_88%]
                  px-3
                  sm:flex-[0_0_50%]
                  xl:flex-[0_0_33.333333%]
                "
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="
                    group
                    block
                    h-full
                    overflow-hidden
                    rounded-[32px]
                    border
                    border-white/10
                    bg-zinc-900/50
                    transition-all
                    duration-300
                    hover:-translate-y-2
                    hover:border-blue-500/30
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-blue-400
                  "
                >
                  {/* Service Image */}
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={imageSrc}
                      alt={service.title}
                      fill
                      sizes="
                        (max-width: 639px) 88vw,
                        (max-width: 1279px) 50vw,
                        33vw
                      "
                      quality={70}
                      className="
                        object-cover
                        transition-transform
                        duration-500
                        group-hover:scale-110
                      "
                    />
                  </div>

                  {/* Content */}
                  <div className="flex h-[calc(100%-15rem)] flex-col p-7">
                    <h3 className="text-2xl font-bold text-white">
                      {service.title}
                    </h3>

                    <p className="mt-4 line-clamp-3 leading-relaxed text-zinc-400">
                      {service.shortDescription}
                    </p>

                    <div className="mt-auto flex items-end justify-between gap-4 pt-8">
                      <div>
                        {hasPrice ? (
                          <>
                            <p className="text-sm text-zinc-500">
                              Starting from
                            </p>

                            <p className="mt-1 text-xl font-bold text-blue-400">
                              $
                              {Number(
                                service.startingPrice
                              ).toLocaleString("en-AU")}
                            </p>
                          </>
                        ) : (
                          <p className="text-sm text-zinc-400">
                            Request a quote
                          </p>
                        )}
                      </div>

                      <span
                        className="
                          inline-flex
                          shrink-0
                          items-center
                          gap-2
                          font-semibold
                          text-blue-400
                        "
                      >
                        View Service

                        <ArrowRight
                          size={18}
                          aria-hidden="true"
                          className="
                            transition-transform
                            duration-300
                            group-hover:translate-x-2
                          "
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
