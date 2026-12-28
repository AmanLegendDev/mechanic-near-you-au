"use client";

import Image from "next/image";

import {
  useEffect,
  useState,
} from "react";
import {
  formatMelbourneDate,
  formatMelbourneDateTime,
} from "@/app/lib/timezone";
import Nav from "@/components/Nav";


import { useRouter } from "next/navigation";

import Link from "next/link";

import {
  X,
  CalendarDays,
  ArrowLeft,
} from "lucide-react";


/*
 * Route Bunny CDN, Cloudinary and local images through the built-in
 * Next.js image optimizer so blog images are resized and served as WebP/AVIF.
 */
function optimisedImageUrl(src, width) {
  if (typeof src !== "string" || !src) return src;
  const allowed =
    src.startsWith("https://mechanic-near-you-media-au.b-cdn.net/") ||
    src.startsWith("https://res.cloudinary.com/") ||
    (src.startsWith("/") && !src.startsWith("//") && !src.startsWith("/_next/"));
  if (!allowed) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}


// Inline call-to-action placed before the second section of every blog post,
// so readers who already have the answer can call or book without scrolling to the end.
const INLINE_CTA_HTML =
  '<div class="not-prose" style="margin:2rem 0;padding:1.25rem 1.5rem;border:1px solid rgba(59,130,246,0.35);border-radius:1rem;background:rgba(59,130,246,0.08)">' +
  '<p style="margin:0 0 0.5rem;font-weight:700;color:#fff;font-size:1.1rem">Need this sorted? We come to you.</p>' +
  '<p style="margin:0 0 1rem;color:#d4d4d8;line-height:1.6">Mobile mechanic across Melbourne\'s west and Geelong, 7 days, 7am to 9pm. Upfront prices, rated 4.9 on Google.</p>' +
  '<a href="tel:0406396397" style="display:inline-block;margin:0 0.75rem 0.5rem 0;padding:0.6rem 1.1rem;border-radius:0.6rem;background:#2563eb;color:#fff;font-weight:700;text-decoration:none">Call 0406 396 397</a>' +
  '<a href="/book-service" style="display:inline-block;margin:0 0 0.5rem 0;padding:0.6rem 1.1rem;border-radius:0.6rem;border:1px solid rgba(255,255,255,0.25);color:#fff;font-weight:600;text-decoration:none">Book online</a>' +
  "</div>";

// Wide tables scroll sideways on phones instead of being cut off.
function withScrollableTables(html) {
  return String(html || "")
    .replace(/<table/g, '<div class="table-scroll" style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin:2rem 0;border-radius:1rem"><table')
    .replace(/<\/table>/g, "</table></div>");
}

function withInlineCta(html) {
  const first = html.indexOf("<h2");
  if (first === -1) return html;
  const second = html.indexOf("<h2", first + 3);
  if (second === -1) return html;
  return html.slice(0, second) + INLINE_CTA_HTML + html.slice(second);
}

export default function BlogDetailsPage({ blog }) {



  const router =
    useRouter();


  const [relatedBlogs,
    setRelatedBlogs] =
    useState([]);

  const [loading,
    setLoading] =
    useState(true);

 useEffect(() => {
  const fetchRelatedBlogs = async () => {
    try {
      const relatedRes = await fetch("/api/blogs/published");

      const relatedData = await relatedRes.json();

      const filtered = relatedData
        .filter((item) => item.slug !== blog.slug)
        .slice(0, 2);

      setRelatedBlogs(filtered);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (blog?.slug) {
    fetchRelatedBlogs();
  }
}, [blog]);
  

 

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
    <>
    <Nav></Nav>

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
            right-3
            top-19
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

         <Image
  src={blog.featuredImage}
alt={`${blog.title} | Mechanic Near You Melbourne`}
  fill
  priority
  fetchPriority="high"
  sizes="100vw"
  className="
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
    blog-content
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
    [&_a]:underline
    [&_a]:underline-offset-4

    [&_table]:w-full
    [&_table]:my-0
    [&_table]:min-w-[480px]
    [&_table]:border-collapse
    [&_table]:overflow-hidden
    [&_table]:rounded-2xl
    [&_table]:border
    [&_table]:border-white/10

    [&_thead]:bg-blue-500/10

    [&_th]:border-b
    [&_th]:border-white/10
    [&_th]:px-4
    [&_th]:py-4
    [&_th]:text-left
    [&_th]:font-bold
    [&_th]:text-white

    [&_td]:border-b
    [&_td]:border-white/10
    [&_td]:px-3
    sm:[&_td]:px-4
    [&_td]:py-4
    [&_td]:text-zinc-300

    [&_tr:last-child_td]:border-b-0

    [&_blockquote]:my-8
    [&_blockquote]:border-l-4
    [&_blockquote]:border-blue-500
    [&_blockquote]:bg-blue-500/5
    [&_blockquote]:px-6
    [&_blockquote]:py-4
    [&_blockquote]:text-zinc-300
  "
  dangerouslySetInnerHTML={{
  __html: withScrollableTables(withInlineCta(blog.content || ""))
    .replace(/&nbsp;/g, " ")
    .replace(/color:\s*rgb\(17,\s*17,\s*17\);?/gi, "")
    .replace(/background-color:\s*rgb\(242,\s*242,\s*242\);?/gi, "")
    .replace(/<img\b([^>]*?)src="([^"]+)"([^>]*)>/gi, (tag, before, src, after) =>
      `<img${before}src="${optimisedImageUrl(src, 1200)}"${after.includes("loading=") ? "" : ' loading="lazy" decoding="async"'}${after}>`
    ),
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
                href="tel:0406396397"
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
                        src={optimisedImageUrl(
                          item.featuredImage,
                          640
                        )}
                        loading="lazy"
                        decoding="async"
                       alt={`${item.title} | Mechanic Near You`}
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
    </>

  );

}