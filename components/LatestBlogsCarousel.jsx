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

export default function LatestBlogsCarousel({
  blogs,
}) {

  const [emblaRef, emblaApi] =
    useEmblaCarousel(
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

  const scrollPrev = () =>
    emblaApi?.scrollPrev();

  const scrollNext = () =>
    emblaApi?.scrollNext();
    return (
    <div className="relative">

      <button
        onClick={scrollPrev}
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
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={scrollNext}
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
        <ChevronRight size={20} />
      </button>

      <div
        ref={emblaRef}
        className="overflow-hidden"
      >

        <div className="flex">
            {blogs.map((blog) => (

  <div
    key={blog.slug}
    className="
      min-w-[88%]
      sm:min-w-[50%]
      xl:min-w-[33.333%]
      px-3
    "
  >

    <Link
      href={`/blogs/${blog.slug}`}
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

      <div className="relative h-60 overflow-hidden">

        <Image
          src={blog.featuredImage || "/placeholder.jpg"}
          alt={blog.title}
          fill
          className="
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
          "
        />

      </div>

      <div className="p-7">

        <h3
          className="
            text-2xl
            font-bold
            text-white
          "
        >
          {blog.title}
        </h3>

        <p
          className="
            mt-4
            line-clamp-3
            text-zinc-400
          "
        >
          {blog.shortDescription}
        </p>

        <div
          className="
            mt-8
            flex
            items-center
            gap-2
            font-semibold
            text-blue-400
          "
        >

          Read Article

          <ArrowRight
            size={18}
            className="
              transition-transform
              duration-300
              group-hover:translate-x-2
            "
          />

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