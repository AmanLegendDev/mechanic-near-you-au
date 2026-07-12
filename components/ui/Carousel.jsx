"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Carousel({
  children,
  options = {},
  autoplay = true,
}) {
  const [emblaRef, emblaApi] =
    useEmblaCarousel(
      {
        loop: true,
        align: "start",
        ...options,
      },
      autoplay
        ? [
            Autoplay({
              delay: 3500,
              stopOnInteraction: true,
              stopOnMouseEnter: true,
            }),
          ]
        : []
    );

  const scrollPrev = () => {
    emblaApi?.scrollPrev();
  };

  const scrollNext = () => {
    emblaApi?.scrollNext();
  };
  return (
  <div className="relative">
    <div
      ref={emblaRef}
      className="overflow-hidden"
    >
      <div className="flex">
        {children}
      </div>
    </div>

    <button
      onClick={scrollPrev}
      className="
        absolute
        left-2
        top-1/2
        z-20
        -translate-y-1/2
        rounded-full
        border
        border-white/10
        bg-black/60
        p-2
        text-white
        backdrop-blur
        transition
        hover:bg-blue-600
      "
    >
      <ChevronLeft size={20} />
    </button>

    <button
      onClick={scrollNext}
      className="
        absolute
        right-2
        top-1/2
        z-20
        -translate-y-1/2
        rounded-full
        border
        border-white/10
        bg-black/60
        p-2
        text-white
        backdrop-blur
        transition
        hover:bg-blue-600
      "
    >
      <ChevronRight size={20} />
    </button>
  </div>
);
}