"use client";

import {
  useEffect,
  useState,
} from "react";
import {
  formatMelbourneDate,
  formatMelbourneDateTime,
} from "@/app/lib/timezone";

import {
  useParams,
  useRouter,
} from "next/navigation";

import Link from "next/link";

import {
  X,
  CalendarDays,
  ArrowLeft,
} from "lucide-react";

export default function BlogDetailsPage() {

  const params =
    useParams();

  const router =
    useRouter();

  const [blog,
    setBlog] =
    useState(null);

  const [relatedBlogs,
    setRelatedBlogs] =
    useState([]);

  const [loading,
    setLoading] =
    useState(true);

  useEffect(() => {

    const fetchBlog =
      async () => {

        try {

          const res =
            await fetch(
              `/api/blogs/slug/${params.slug}`
            );

          const data =
            await res.json();

          setBlog(data);

          const relatedRes =
            await fetch(
              "/api/blogs/published"
            );

          const relatedData =
            await relatedRes.json();

          const filtered =
            relatedData
              .filter(
                (item) =>
                  item.slug !==
                  data.slug
              )
              .slice(0, 2);

          setRelatedBlogs(
            filtered
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    if (
      params.slug
    ) {
      fetchBlog();
    }

  }, [params.slug]);
  

  if (loading) {

    return (

      <div
        className="
          flex
          min-h-screen
          items-center
          justify-center
          bg-black
        "
      >

        <div
          className="
            text-center
          "
        >

          <div
            className="
              mx-auto
              h-14
              w-14
              animate-spin
              rounded-full
              border-4
              border-blue-600
              border-t-transparent
            "
          />

          <p
            className="
              mt-6
              text-zinc-400
            "
          >
            Loading Article...
          </p>

        </div>

      </div>

    );

  }

  if (!blog) {

    return (

      <div
        className="
          flex
          min-h-screen
          items-center
          justify-center
          bg-black
        "
      >

        <div
          className="
            text-center
          "
        >

          <h2
            className="
              text-4xl
              font-bold
              text-white
            "
          >
            Blog Not Found
          </h2>

          <button
            onClick={() =>
              router.push(
                "/blogs"
              )
            }
            className="
              mt-6
              rounded-2xl
              bg-blue-600
              px-8
              py-4
              text-white
            "
          >
            Back To Blogs
          </button>

        </div>

      </div>

    );

  }

  return (

    <div
      className="
        min-h-screen
        bg-black
      "
    >

      {/* Hero */}

      <section
        className="
          relative
          overflow-hidden
        "
      >

        {/* Close Button */}

        <button
          onClick={() =>
            router.push(
              "/blogs"
            )
          }
          className="
            fixed
            right-6
            top-6
            z-50
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            bg-black/60
            text-white
            backdrop-blur-xl
            transition-all
            duration-300
            hover:bg-red-500
            hover:scale-110
          "
        >
          <X size={24} />
        </button>

        {/* Image */}

        <div
          className="
            relative
            h-[420px]
            md:h-[650px]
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
              h-full
              w-full
              object-cover
            "
          />

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black
              via-black/60
              to-transparent
            "
          />

          <div
            className="
              absolute
              bottom-0
              left-0
              w-full
              p-6
              md:p-12
            "
          >

           

            <h1
              className="
                mt-6
                max-w-5xl
                text-4xl
                font-black
                text-white
                md:text-6xl
              "
            >
              {blog.title}
            </h1>

            <div
              className="
                mt-6
                flex
                items-center
                gap-3
                text-zinc-300
              "
            >

              <CalendarDays
                size={18}
              />

              {formatMelbourneDate(blog.createdAt)}

            </div>

          </div>

        </div>

      </section>

      {/* PART 2 YAHAN SE START HOGA */}
            {/* Article Content */}

      <section
        className="
          py-16
        "
      >

        <div
          className="
            mx-auto
            max-w-5xl
            px-5
          "
        >

          {/* Summary */}

          <div
            className="
              rounded-[32px]
              border
              border-blue-500/20
              bg-gradient-to-r
              from-blue-500/10
              to-transparent
              p-8
              md:p-10
            "
          >

            <span
              className="
                inline-flex
                rounded-full
                border
                border-blue-500/20
                bg-blue-500/10
                px-4
                py-2
                text-sm
                font-medium
                text-blue-400
              "
            >
              Article Summary
            </span>

            <p
              className="
                mt-6
                text-lg
                leading-9
                text-zinc-300
              "
            >
              {blog.shortDescription}
            </p>

          </div>

          {/* Content */}
 

          <div
            className="
              mt-10
              rounded-[32px]
              border
              border-white/10
              bg-[#0b0b0b]
              p-5
sm:p-6
md:p-12
            "
          >

      <div
  className="
    w-full
    max-w-full
    overflow-hidden
    break-normal

    [&_*]:max-w-full
    [&_*]:break-words
    

    [&_img]:max-w-full
    [&_img]:h-auto
    [&_img]:rounded-2xl

    [&_pre]:overflow-x-auto
    [&_pre]:rounded-2xl
    [&_pre]:bg-black/40
    [&_pre]:p-4

    [&_code]:break-words

    text-zinc-300

    [&_h1]:text-3xl
md:[&_h1]:text-5xl
    [&_h1]:font-black
    [&_h1]:text-white
    [&_h1]:mb-8

    [&_h2]:mt-10
    [&_h2]:mb-5
    [&_h2]:text-2xl
    md:[&_h2]:text-3xl
    [&_h2]:font-bold
    [&_h2]:text-white

    [&_h3]:mt-8
    [&_h3]:mb-4
    [&_h3]:text-2xl
    [&_h3]:font-semibold
    [&_h3]:text-white

    [&_p]:mb-5
    [&_p]:leading-8

    [&_ul]:my-6
    [&_ol]:my-6

    [&_li]:mb-2

    [&_strong]:text-white
    [&_a]:text-blue-400
  "
  dangerouslySetInnerHTML={{
    __html: blog.content,
  }}
/>

          </div>

          {/* CTA Card */}

          <div
            className="
              mt-10
              overflow-hidden
              rounded-[32px]
              border
              border-blue-500/20
              bg-gradient-to-r
              from-blue-600/10
              via-blue-500/5
              to-transparent
              p-8
              md:p-12
            "
          >

            <h2
              className="
                text-3xl
                font-black
                text-white
                md:text-4xl
              "
            >
              Need Professional
              Vehicle Assistance?
            </h2>

            <p
              className="
                mt-5
                max-w-2xl
                text-lg
                leading-8
                text-zinc-400
              "
            >
              Our trusted mobile
              mechanics come directly
              to your location for
              repairs, diagnostics,
              maintenance and emergency
              roadside assistance.
            </p>

            <div
              className="
                mt-8
                flex
                flex-wrap
                gap-4
              "
            >

              <Link
                href="/book-service"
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
                Book Service
              </Link>

              <Link
                href="/contact"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-8
                  py-4
                  font-semibold
                  text-white
                "
              >
                Call Now
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* PART 3 YAHAN SE START HOGA */}

            {/* Related Blogs */}

      {relatedBlogs.length > 0 && (

        <section
          className="
            border-t
            border-white/10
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

            <div
              className="
                mb-12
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
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-blue-400
                "
              >
                Continue Reading
              </span>

              <h2
                className="
                  mt-6
                  text-4xl
                  font-black
                  text-white
                "
              >
                Related Articles
              </h2>

              <p
                className="
                  mt-4
                  text-zinc-400
                "
              >
                More automotive tips,
                repair guides and
                maintenance insights.
              </p>

            </div>

            <div
              className="
                grid
                gap-8
                lg:grid-cols-2
              "
            >

              {relatedBlogs.map(
                (item) => (

                  <Link
                    key={item._id}
                    href={`/blogs/${item.slug}`}
                    className="
                      group
                      overflow-hidden
                      rounded-[32px]
                      border
                      border-white/10
                      bg-white/5
                      backdrop-blur-xl
                      transition-all
                      duration-500
                      hover:-translate-y-2
                      hover:border-blue-500/30
                    "
                  >

                    <div
                      className="
                        overflow-hidden
                      "
                    >

                      <img
                        src={
                          item.featuredImage
                        }
                        alt={
                          item.title
                        }
                        className="
                          h-64
                          w-full
                          object-cover
                          transition-all
                          duration-700
                          group-hover:scale-110
                        "
                      />

                    </div>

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
                        {new Date(
                          item.createdAt
                        ).toLocaleDateString()}
                      </p>

                      <h3
                        className="
                          mt-4
                          line-clamp-2
                          text-2xl
                          font-bold
                          text-white
                        "
                      >
                        {item.title}
                      </h3>

                      <p
                        className="
                          mt-4
                          line-clamp-3
                          text-zinc-400
                        "
                      >
                        {
                          item.shortDescription
                        }
                      </p>

                    </div>

                  </Link>

                )
              )}

            </div>

          </div>

        </section>

      )}

      {/* Bottom Close */}

      <section
        className="
          pb-20
        "
      >

        <div
          className="
            mx-auto
            max-w-5xl
            px-5
          "
        >

          <button
            onClick={() =>
              router.push(
                "/blogs"
              )
            }
            className="
              w-full
              rounded-[24px]
              bg-gradient-to-r
              from-blue-600
              to-blue-500
              py-5
              text-lg
              font-semibold
              text-white
              transition-all
              duration-300
              hover:scale-[1.01]
            "
          >
            Close Article
          </button>

        </div>

      </section>

    </div>

  );

}