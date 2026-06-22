"use client";

import {
  formatMelbourneDate,
  formatMelbourneDateTime,
} from "@/app/lib/timezone";

import { useEffect, useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";


import Link from "next/link";

import {
  Search,
  BookOpen,
  ArrowRight,
} from "lucide-react";

export default function BlogsPage() {

  const [blogs, setBlogs] =
    useState([]);

  const [loading,
    setLoading] =
    useState(true);

  const [search,
    setSearch] =
    useState("");

  useEffect(() => {

    const fetchBlogs =
      async () => {

        try {

          const res =
            await fetch(
              "/api/blogs/published"
            );

          const data =
            await res.json();

          setBlogs(data);

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    fetchBlogs();

  }, []);

  const filteredBlogs =
    blogs.filter((blog) => {

      return (
        blog.title
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        blog.shortDescription
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )
      );

    });

  return (
<>

<Nav />

    <div className="bg-black">

      {/* Hero */}

      <section
        className="
          relative
          overflow-hidden
          border-b
          border-white/10
          py-24
          md:py-32
        "
      >

        {/* Glow */}

        <div
          className="
            absolute
            left-1/2
            top-0
            h-[450px]
            w-[450px]
            -translate-x-1/2
            rounded-full
            bg-blue-600/10
            blur-[140px]
          "
        />

        <div
          className="
            relative
            mx-auto
            max-w-7xl
            px-5
          "
        >

          {/* Badge */}

          <div
            className="
              flex
              justify-center
            "
          >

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
                text-blue-400
              "
            >
              <BookOpen
                size={16}
              />
              Automotive Knowledge Hub
            </span>

          </div>

          {/* Title */}

          <h1
            className="
              mx-auto
              mt-8
              max-w-5xl
              text-center
              text-5xl
              font-black
              leading-tight
              text-white
              md:text-7xl
            "
          >
            Automotive
            Tips &
            Insights
          </h1>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-8
              max-w-3xl
              text-center
              text-lg
              leading-8
              text-zinc-400
            "
          >
            Expert vehicle maintenance
            advice, repair guides,
            troubleshooting tips and
            professional automotive
            insights from experienced
            mobile mechanics.
          </p>

          {/* Search */}

          <div
            className="
              mx-auto
              mt-12
              max-w-2xl
            "
          >

            <div
              className="
                relative
              "
            >

              <Search
                size={20}
                className="
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-zinc-500
                "
              />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                placeholder="Search automotive articles..."
                className="
                  h-16
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  pl-14
                  pr-5
                  text-white
                  backdrop-blur-xl
                  outline-none
                  transition-all
                  focus:border-blue-500/40
                "
              />

            </div>

          </div>

          {/* Stats */}

          <div
            className="
              mt-14
              flex
              flex-wrap
              justify-center
              gap-4
            "
          >

            <div
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-6
                py-4
              "
            >
              <p
                className="
                  text-sm
                  text-zinc-400
                "
              >
                Published Articles
              </p>

              <h3
                className="
                  mt-1
                  text-2xl
                  font-bold
                  text-white
                "
              >
                {blogs.length}
              </h3>
            </div>

            <div
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-6
                py-4
              "
            >
              <p
                className="
                  text-sm
                  text-zinc-400
                "
              >
                Vehicle Guides
              </p>

              <h3
                className="
                  mt-1
                  text-2xl
                  font-bold
                  text-white
                "
              >
                Expert
              </h3>
            </div>

          </div>

        </div>

      </section>

      {/* PART 2 YAHAN SE START HOGA */}
            {/* Featured Articles Grid */}

      <section
        className="
          py-20
        "
      >

        <div
          className="
            mx-auto
            max-w-7xl
            px-5
          "
        >

          {loading && (

            <div
              className="
                grid
                gap-8
                lg:grid-cols-2
              "
            >

              {[1, 2, 3, 4].map(
                (item) => (

                  <div
                    key={item}
                    className="
                      overflow-hidden
                      rounded-[32px]
                      border
                      border-white/10
                      bg-white/5
                    "
                  >

                    <div
                      className="
                        h-72
                        animate-pulse
                        bg-white/5
                      "
                    />

                    <div className="p-8">

                      <div
                        className="
                          h-4
                          w-32
                          animate-pulse
                          rounded
                          bg-white/5
                        "
                      />

                      <div
                        className="
                          mt-5
                          h-8
                          w-full
                          animate-pulse
                          rounded
                          bg-white/5
                        "
                      />

                      <div
                        className="
                          mt-4
                          h-20
                          animate-pulse
                          rounded
                          bg-white/5
                        "
                      />

                    </div>

                  </div>

                )
              )}

            </div>

          )}

          {!loading && (

            <div
              className="
                grid
                gap-8
                lg:grid-cols-2
              "
            >

              {filteredBlogs.map(
                (blog) => (

                  <Link
                    key={blog._id}
                    href={`/blogs/${blog.slug}`}
                    className="
                      group
                      overflow-hidden
                      rounded-[32px]
                      border
                      border-white/10
                      bg-gradient-to-b
                      from-white/[0.05]
                      to-white/[0.02]
                      backdrop-blur-xl
                      transition-all
                      duration-500
                      hover:-translate-y-2
                      hover:border-blue-500/30
                    "
                  >

                    {/* Image */}

                    <div
                      className="
                        relative
                        overflow-hidden
                      "
                    >

                      <img
                        src={
                          blog.featuredImage
                        }
                        alt={
                          blog.title
                        }
                        className="
                          h-72
                          w-full
                          object-cover
                          transition-all
                          duration-700
                          group-hover:scale-110
                        "
                      />

                      <div
                        className="
                          absolute
                          inset-0
                          bg-gradient-to-t
                          from-black
                          via-black/20
                          to-transparent
                        "
                      />

                      <div
                        className="
                          absolute
                          bottom-5
                          left-5
                        "
                      >

                        <span
                          className="
                            rounded-full
                            border
                            border-blue-500/20
                            bg-blue-500/10
                            px-4
                            py-2
                            text-xs
                            font-semibold
                            text-blue-300
                          "
                        >
                          Automotive Article
                        </span>

                      </div>

                    </div>

                    {/* Content */}

                    <div
                      className="
                        p-8
                      "
                    >

                      <p
                        className="
                          text-sm
                          text-blue-400
                        "
                      >
                        {formatMelbourneDate(blog.createdAt)}
                      </p>

                      <h2
                        className="
                          mt-4
                          line-clamp-2
                          text-3xl
                          font-bold
                          text-white
                          transition-all
                          duration-300
                          group-hover:text-blue-400
                        "
                      >
                        {blog.title}
                      </h2>

                      <p
                        className="
                          mt-5
                          line-clamp-3
                          text-base
                          leading-8
                          text-zinc-400
                        "
                      >
                        {
                          blog.shortDescription
                        }
                      </p>

                      <div
                        className="
                          mt-8
                          flex
                          items-center
                          gap-3
                          font-semibold
                          text-blue-400
                        "
                      >

                        Continue Reading

                        <ArrowRight
                          size={18}
                          className="
                            transition-all
                            duration-300
                            group-hover:translate-x-2
                          "
                        />

                      </div>

                    </div>

                  </Link>

                )
              )}

            </div>

          )}

      {/* PART 3 YAHAN SE START HOGA */}

                {!loading &&
            filteredBlogs.length === 0 && (

            <div
              className="
                rounded-[32px]
                border
                border-white/10
                bg-white/5
                p-16
                text-center
              "
            >

              <div
                className="
                  mx-auto
                  flex
                  h-24
                  w-24
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-blue-500/20
                  bg-blue-500/10
                "
              >

                <BookOpen
                  size={36}
                  className="
                    text-blue-400
                  "
                />

              </div>

              <h3
                className="
                  mt-8
                  text-3xl
                  font-bold
                  text-white
                "
              >
                No Articles Found
              </h3>

              <p
                className="
                  mt-4
                  text-zinc-400
                "
              >
                Try a different keyword
                or check back later for
                new automotive insights.
              </p>

            </div>

          )}

        </div>

      </section>

      {/* Bottom CTA */}

      <section
        className="
          border-t
          border-white/10
          py-24
        "
      >

        <div
          className="
            mx-auto
            max-w-5xl
            px-5
          "
        >

          <div
            className="
              overflow-hidden
              rounded-[40px]
              border
              border-blue-500/20
              bg-gradient-to-r
              from-blue-600/10
              via-blue-500/5
              to-transparent
              p-10
              md:p-16
            "
          >

            <div
              className="
                mx-auto
                max-w-3xl
                text-center
              "
            >

              <h2
                className="
                  text-4xl
                  font-black
                  text-white
                  md:text-5xl
                "
              >
                Need Professional
                Vehicle Assistance?
              </h2>

              <p
                className="
                  mt-6
                  text-lg
                  leading-8
                  text-zinc-400
                "
              >
                Get trusted mobile
                mechanic services at
                your location. Fast,
                reliable and convenient
                vehicle repairs when
                you need them most.
              </p>

              <Link
                href="/book-service"
                className="
                  mt-10
                  inline-flex
                  items-center
                  gap-3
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
                Book Service Now

                <ArrowRight
                  size={18}
                />

              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
    <Footer/>
</>
  );

}