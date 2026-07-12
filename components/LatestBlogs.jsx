import Image from "next/image";
import Link from "next/link";
import {
  formatMelbourneDate,
  formatMelbourneDateTime,
} from "@/app/lib/timezone";
import LatestBlogsCarousel from "@/components/LatestBlogsCarousel";

export default function LatestBlogs({
 blogs,
}) {

  

  if (!blogs?.length) {
  return null;
}


  return (

    <section
      className="
        bg-black
        py-24
      "
    >

      <div
        className="
          mx-auto
          max-w-7xl
          px-5
        "
      >

        {/* Header */}

        <div
          className="
            mx-auto
            max-w-3xl
            text-center
          "
        >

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
              text-blue-400
            "
          >
            Latest Automotive Insights
          </span>

          <h2
            className="
              mt-6
              text-4xl
              font-bold
              text-white
              md:text-5xl
            "
          >
            Expert Vehicle Tips &
            Maintenance Guides
          </h2>

          <p
            className="
              mt-5
              text-lg
              leading-8
              text-zinc-400
            "
          >
            Helpful vehicle maintenance
            tips, servicing guides and
            automotive advice from
            professional mobile mechanics.
          </p>

        </div>

        {/* Cards */}

       <div className="mt-16">
  <LatestBlogsCarousel
    blogs={blogs}
  />
</div>

        {/* CTA */}

        <div
          className="
            mt-14
            text-center
          "
        >

          <Link
            href="/blogs"
            className="
              inline-flex
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-r
              from-blue-600
              to-blue-500
              px-8
              py-4
              font-semibold
              text-white
              transition-all
              duration-300
              hover:scale-105
            "
          >
            View All Blogs
          </Link>

        </div>

      </div>

    </section>

  );

}   