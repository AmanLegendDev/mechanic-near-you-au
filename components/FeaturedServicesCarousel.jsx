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

  const scrollPrev = () => {
    emblaApi?.scrollPrev();
  };

  const scrollNext = () => {
    emblaApi?.scrollNext();
  };

  if (!services?.length) {
    return null;
  }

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
        "
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>

      {/* Carousel */}
      <div
        ref={emblaRef}
        className="overflow-hidden"
      >
        <div className="flex">
          {services.map((service) => (
            <div
              key={service.slug}
              className="
                min-w-[88%]
                px-3
                sm:min-w-[50%]
                xl:min-w-[33.333%]
              "
            >
              <Link
                href={`/services/${service.slug}`}
                className="
                  group
                  block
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
                {/* Service Image */}
                <div className="relative h-60 overflow-hidden">
                  <Image
                    src={
                      service.featuredImage ||
                      "/placeholder.jpg"
                    }
                    alt={service.title}
                    fill
                    sizes="
                      (max-width: 639px) 88vw,
                      (max-width: 1279px) 50vw,
                      33vw
                    "
                    quality={70}
                    loading="lazy"
                    className="
                      object-cover
                      transition-transform
                      duration-500
                      group-hover:scale-110
                    "
                  />
                </div>

                {/* Content */}
                <div className="p-7">
                  <h3 className="text-2xl font-bold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-4 line-clamp-3 text-zinc-400">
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
                      <p className="text-sm text-zinc-500">
                        Starting From
                      </p>

                      <p className="mt-1 text-xl font-bold text-blue-400">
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
                        aria-hidden="true"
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
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}