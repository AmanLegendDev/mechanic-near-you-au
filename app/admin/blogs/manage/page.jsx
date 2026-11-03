"use client";
import Link from "next/link";
import { Edit } from "lucide-react";
import { useEffect, useState } from "react";
import {
  formatMelbourneDate,
  formatMelbourneDateTime,
} from "@/app/lib/timezone";

import {
  Search,
  Eye,
  Trash2,
  FileText,
} from "lucide-react";

export default function ManageBlogsPage() {

  const [blogs, setBlogs] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [statusFilter,
    setStatusFilter] =
    useState("all");

  const [selectedBlog,
    setSelectedBlog] =
    useState(null);

    const [showDeleteModal,
  setShowDeleteModal] =
  useState(false);

const [showStatusModal,
  setShowStatusModal] =
  useState(false);

const [selectedBlogAction,
  setSelectedBlogAction] =
  useState(null);

  const fetchBlogs =
    async () => {

      try {

        const res =
          await fetch(
            "/api/blogs"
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

  useEffect(() => {

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchBlogs();

  }, []);

  const filteredBlogs =
    blogs.filter((blog) => {

      const matchesSearch =
        blog.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesStatus =
        statusFilter === "all"
          ? true
          : blog.status ===
            statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });

    const deleteBlog =
  async (id) => {


    try {

      await fetch(
        `/api/blogs/delete/${id}`,
        {
          method: "DELETE",
        }
      );

      setBlogs(
        blogs.filter(
          (blog) =>
            blog._id !== id
        )
      );
      setShowDeleteModal(false);

setSelectedBlogAction(
  null
);

    } catch (error) {

      console.log(error);

      alert(
        "Delete failed"
      );

    }

  };

  const changeStatus =
  async (
    id,
    currentStatus
  ) => {

    const newStatus =
      currentStatus ===
      "published"
        ? "draft"
        : "published";

    try {

      const res =
        await fetch(
          `/api/blogs/status/${id}`,
          {
            method: "PATCH",

            headers: {
              "Content-Type":
                "application/json",
            },

            body:
              JSON.stringify({
                status:
                  newStatus,
              }),
          }
        );

      const updated =
        await res.json();

      setBlogs(
        blogs.map(
          (blog) =>
            blog._id === id
              ? updated
              : blog
        )
      );
      setShowStatusModal(false);

setSelectedBlogAction(
  null
);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

  if (selectedBlog) {

    document.body.style.overflow =
      "hidden";

  } else {

    document.body.style.overflow =
      "auto";

  }

  return () => {

    document.body.style.overflow =
      "auto";

  };

}, [selectedBlog]);

  return (
    <>

    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1
          className="
            text-4xl
            font-bold
            text-white
          "
        >
          Manage Blogs
        </h1>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          Manage all automotive
          articles and insights.
        </p>

      </div>

      {/* Stats */}

      <div
        className="
          grid
          gap-6
          md:grid-cols-3
        "
      >

        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-[#0b0b0b]
            p-6
          "
        >
          <p className="text-zinc-400">
            Total Blogs
          </p>

          <h3
            className="
              mt-3
              text-4xl
              font-bold
              text-white
            "
          >
            {blogs.length}
          </h3>
        </div>

        <div
          className="
            rounded-3xl
            border
            border-green-500/20
            bg-green-500/5
            p-6
          "
        >
          <p className="text-green-300">
            Published
          </p>

          <h3
            className="
              mt-3
              text-4xl
              font-bold
              text-white
            "
          >
            {
             blogs.filter(
 (b) =>
   b &&
   b.status ===
   "published"
).length
            }
          </h3>
        </div>

        <div
          className="
            rounded-3xl
            border
            border-yellow-500/20
            bg-yellow-500/5
            p-6
          "
        >
          <p className="text-yellow-300">
            Drafts
          </p>

          <h3
            className="
              mt-3
              text-4xl
              font-bold
              text-white
            "
          >
            {
             blogs.filter(
 (b) =>
   b &&
   b.status ===
   "draft"
).length
            }
          </h3>
        </div>

      </div>

      {/* Search */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-6
        "
      >

        <div
          className="
            flex
            flex-col
            gap-4
            md:flex-row
          "
        >

          <div className="relative flex-1">

            <Search
              size={18}
              className="
                absolute
                left-4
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
              placeholder="Search blogs..."
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                py-3
                pl-11
                pr-4
                text-white
                outline-none
              "
            />

          </div>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              px-4
              py-3
              text-white
            "
          >

            <option value="all">
              All Blogs
            </option>

            <option value="published">
              Published
            </option>

            <option value="draft">
              Draft
            </option>

          </select>

        </div>

      </div>

      {/* Loading */}

      {loading && (

        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-[#0b0b0b]
            p-20
            text-center
          "
        >
          <p className="text-zinc-400">
            Loading Blogs...
          </p>
        </div>

      )}

      {/* Cards */}

      {!loading && (

        <div
          className="
            grid
            gap-6
            sm:grid-cols-2
            xl:grid-cols-3
          "
        >

          {filteredBlogs.map(
            (blog) => (

              <div
                key={blog._id}
                className="
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-[#0b0b0b]
                  transition-all
                  duration-300
                  hover:border-blue-500/30
                "
              >

                {blog.featuredImage?.trim() ? (
                  <img
                    src={blog.featuredImage.trim()}
                    alt={blog.title || "Blog featured image"}
                    loading="lazy"
                    className="
                      h-56
                      w-full
                      object-cover
                    "
                  />
                ) : (
                  <div className="flex h-56 w-full items-center justify-center bg-white/[0.04] text-sm text-zinc-500">
                    No featured image
                  </div>
                )}

                <div className="p-6">

                  <div
                    className="
                      flex
                      items-center
                      justify-between
                    "
                  >

                    <span
                      className={`
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium
                        ${
                          blog.status ===
                          "published"
                            ? "bg-green-500/10 text-green-400"
                            : "bg-yellow-500/10 text-yellow-400"
                        }
                      `}
                    >
                      {blog.status}
                    </span>

                  </div>

                  <h3
                    className="
                      mt-4
                      line-clamp-2
                      text-xl
                      font-bold
                      text-white
                    "
                  >
                    {blog.title}
                  </h3>

                  <p
                    className="
                      mt-3
                      line-clamp-3
                      text-sm
                      text-zinc-400
                    "
                  >
                    {
                      blog.shortDescription
                    }
                  </p>

                  <p
                    className="
                      mt-4
                      text-xs
                      text-zinc-500
                    "
                  >
                    {formatMelbourneDate(blog.createdAt)}
                  </p>

                 <div
  className="
    mt-6
    grid
    grid-cols-2
    gap-3
  "
>

  <button
    onClick={() =>
      setSelectedBlog(blog)
    }
    className="
      rounded-xl
      bg-blue-600
      py-3
      text-white
    "
  >
    <Eye
      size={18}
      className="mx-auto"
    />
  </button>

  <Link
    href={`/admin/blogs/edit/${blog._id}`}
    className="
      flex
      items-center
      justify-center
      rounded-xl
      bg-purple-600
      py-3
      text-white
      transition-all
      hover:bg-purple-700
    "
  >
    <Edit size={18} />
  </Link>

  <button
   onClick={() => {

  setSelectedBlogAction(
    blog
  );

  setShowStatusModal(
    true
  );

}}
    className={`
      rounded-xl
      py-3
      text-white
      transition-all

      ${
        blog.status ===
        "published"
          ? "bg-yellow-600 hover:bg-yellow-700"
          : "bg-green-600 hover:bg-green-700"
      }
    `}
  >
    {blog.status ===
    "published"
      ? "Draft"
      : "Publish"}
  </button>

  <button
   onClick={() => {

  setSelectedBlogAction(
    blog
  );

  setShowDeleteModal(
    true
  );

}}
    className="
      rounded-xl
      bg-red-600
      py-3
      text-white
      transition-all
      hover:bg-red-700
    "
  >
    <Trash2
      size={18}
      className="mx-auto"
    />
  </button>

</div>
                </div>

              </div>

            )
          )}

        </div>

      )}

      {/* PART 2 YAHAN SE START HOGA */}
            {/* View Blog Overlay */}

      {selectedBlog && (

        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "rgba(0,0,0,.94)",
            overflowY: "auto",
          }}
        >

          <div
            style={{
              maxWidth: "1100px",
              margin: "40px auto",
            }}
          >

            {/* Hero */}

            <div
              className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-blue-500/20
                bg-[#0b0b0b]
              "
            >

              <div
                className="
                  absolute
                  right-0
                  top-0
                  h-72
                  w-72
                  rounded-full
                  bg-blue-600/10
                  blur-[120px]
                "
              />

              <button
                onClick={() =>
                  setSelectedBlog(null)
                }
                className="
                  absolute
                  right-6
                  top-6
                  z-50
                  flex
                  h-12
                  w-12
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
                ✕
              </button>

              {selectedBlog.featuredImage?.trim() ? (
                <img
                  src={selectedBlog.featuredImage.trim()}
                  alt={selectedBlog.title || "Blog featured image"}
                  className="
                    h-[260px]
                    md:h-[420px]
                    w-full
                    object-cover
                  "
                />
              ) : (
                <div className="flex h-[260px] w-full items-center justify-center bg-white/[0.04] text-sm text-zinc-500 md:h-[420px]">
                  No featured image
                </div>
              )}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black
                  via-black/50
                  to-transparent
                "
              />

              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  w-full
                  p-8
                "
              >

                <span
                  className={`
                    inline-flex
                    rounded-full
                    px-4
                    py-2
                    text-sm
                    font-medium

                    ${
                      selectedBlog.status ===
                      "published"
                        ? "bg-green-500/20 text-green-300"
                        : "bg-yellow-500/20 text-yellow-300"
                    }
                  `}
                >
                  {selectedBlog.status}
                </span>

                <h2
                  className="
                    mt-5
                    text-3xl
                    md:text-5xl
                    font-bold
                    text-white
                  "
                >
                  {selectedBlog.title}
                </h2>

                <p
                  className="
                    mt-4
                    text-zinc-300
                  "
                >
                  Published :
                  {" "}
                  {formatMelbourneDate(selectedBlog.createdAt)}
                </p>

              </div>

            </div>

            {/* Description */}

            <div
              className="
                mt-6
                rounded-3xl
                border
                border-white/10
                bg-[#0b0b0b]
                p-8
              "
            >

              <h3
                className="
                  text-2xl
                  font-bold
                  text-white
                "
              >
                Blog Summary
              </h3>

              <p
                className="
                  mt-5
                  leading-8
                  text-zinc-300
                "
              >
                {
                  selectedBlog.shortDescription
                }
              </p>

            </div>

            {/* Content */}

            <div
              className="
                mt-6
                rounded-3xl
                border
                border-white/10
                bg-[#0b0b0b]
                p-8
              "
            >

              <h3
                className="
                  text-2xl
                  font-bold
                  text-white
                "
              >
                Full Blog Content
              </h3>

            <div
  className="
    mt-8
    max-w-none
    overflow-hidden
    break-words

    prose
    prose-invert
    prose-lg

    prose-headings:text-white
    prose-p:text-zinc-300
    prose-li:text-zinc-300
    prose-strong:text-white
  "
  dangerouslySetInnerHTML={{
    __html: selectedBlog.content,
  }}
/>
            </div>

            {/* Info Card */}

            <div
              className="
                mt-6
                rounded-3xl
                border
                border-blue-500/20
                bg-gradient-to-r
                from-blue-500/10
                to-transparent
                p-8
              "
            >

              <div
                className="
                  flex
                  flex-col
                  gap-5
                  md:flex-row
                  md:items-center
                  md:justify-between
                "
              >

                <div>

                  <h3
                    className="
                      text-xl
                      font-bold
                      text-white
                    "
                  >
                    Blog Information
                  </h3>

                  <p
                    className="
                      mt-2
                      text-zinc-400
                    "
                  >
                    Created :
                    {" "}
                    {formatMelbourneDateTime(selectedBlog.createdAt)}
                  </p>

                </div>

                <div
                  className="
                    rounded-2xl
                    border
                    border-blue-500/20
                    bg-blue-500/10
                    px-5
                    py-3
                    font-semibold
                    text-blue-300
                  "
                >
                  Status :
                  {" "}
                  {
                    selectedBlog.status
                  }
                </div>

              </div>

            </div>

      {/* PART 3 YAHAN SE START HOGA */}
                  {/* Bottom Close Button */}

            <div className="mt-8 mb-10">

              <button
                onClick={() =>
                  setSelectedBlog(null)
                }
                className="
                  w-full
                  rounded-2xl
                  bg-blue-600
                  py-4
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:bg-blue-700
                "
              >
                Close Blog Preview
              </button>

            </div>

          </div>

        </div>

      )}

      {/* Empty State */}

      {!loading &&
        filteredBlogs.length === 0 && (

        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-[#0b0b0b]
            p-20
            text-center
          "
        >

          <div
            className="
              mx-auto
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-full
              bg-blue-500/10
            "
          >
            <FileText
              size={34}
              className="
                text-blue-400
              "
            />
          </div>

          <h3
            className="
              mt-6
              text-2xl
              font-bold
              text-white
            "
          >
            No Blogs Found
          </h3>

          <p
            className="
              mt-3
              text-zinc-400
            "
          >
            Create your first
            automotive article.
          </p>

        </div>

      )}

    </div>
    {showDeleteModal && (

  <div
    className="
      fixed
      inset-0
      z-[99999]
      flex
      items-center
      justify-center
      bg-black/80
      backdrop-blur-sm
      p-4
    "
  >

    <div
      className="
        w-full
        max-w-md
        rounded-3xl
        border
        border-red-500/20
        bg-[#0b0b0b]
        p-8
      "
    >

      <h3
        className="
          text-2xl
          font-bold
          text-white
        "
      >
        Delete Blog?
      </h3>

      <p
        className="
          mt-3
          text-zinc-400
        "
      >
        This blog will be
        permanently removed.
      </p>

      <div
        className="
          mt-8
          flex
          gap-4
        "
      >

        <button
          onClick={() => {

            setShowDeleteModal(
              false
            );

            setSelectedBlogAction(
              null
            );

          }}
          className="
            flex-1
            rounded-2xl
            border
            border-white/10
            py-3
            text-white
          "
        >
          Cancel
        </button>

        <button
          onClick={() =>
            deleteBlog(
              selectedBlogAction._id
            )
          }
          className="
            flex-1
            rounded-2xl
            bg-red-600
            py-3
            font-semibold
            text-white
          "
        >
          Delete
        </button>

      </div>

    </div>

  </div>

)}

{showStatusModal && (

  <div
    className="
      fixed
      inset-0
      z-[99999]
      flex
      items-center
      justify-center
      bg-black/80
      backdrop-blur-sm
      p-4
    "
  >

    <div
      className="
        w-full
        max-w-md
        rounded-3xl
        border
        border-blue-500/20
        bg-[#0b0b0b]
        p-8
      "
    >

      <h3
        className="
          text-2xl
          font-bold
          text-white
        "
      >
        Change Blog Status?
      </h3>

      <p
        className="
          mt-3
          text-zinc-400
        "
      >
        {selectedBlogAction?.status ===
        "published"
          ? "Move this blog back to draft?"
          : "Publish this blog now?"}
      </p>

      <div
        className="
          mt-8
          flex
          gap-4
        "
      >

        <button
          onClick={() => {

            setShowStatusModal(
              false
            );

            setSelectedBlogAction(
              null
            );

          }}
          className="
            flex-1
            rounded-2xl
            border
            border-white/10
            py-3
            text-white
          "
        >
          Cancel
        </button>

        <button
          onClick={() =>
            changeStatus(
              selectedBlogAction._id,
              selectedBlogAction.status
            )
          }
          className="
            flex-1
            rounded-2xl
            bg-blue-600
            py-3
            font-semibold
            text-white
          "
        >
          Confirm
        </button>

      </div>

    </div>

  </div>

)}
    </>

  );

}