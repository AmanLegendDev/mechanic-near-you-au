"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
  useParams,
} from "next/navigation";

const modules = {
  toolbar: [
    [{ header: [1, 2, 3, 4, 5, 6, false] }],

    [{ font: [] }],

    [{ size: ["small", false, "large", "huge"] }],

    [
      "bold",
      "italic",
      "underline",
      "strike",
    ],

    [
      { color: [] },
      { background: [] },
    ],

    [
      { script: "super" },
      { script: "sub" },
    ],

    [
      { list: "ordered" },
      { list: "bullet" },
    ],

    [
      { indent: "-1" },
      { indent: "+1" },
    ],

    [
      { align: [] },
    ],

    [
      "blockquote",
      "code-block",
    ],

    [
      "link",
      "image",
      "video",
    ],

    [
      "clean",
    ],
  ],
};

const formats = [
  "header",

  "font",

  "size",

  "bold",
  "italic",
  "underline",
  "strike",

  "color",
  "background",

  "script",

  "list",

  "indent",

  "align",

  "blockquote",

  "code-block",

  "link",

  "image",

  "video",
];

const ReactQuill =
  dynamic(
    () =>
      import(
        "react-quill-new"
      ),
    {
      ssr: false,
    }
  );

export default function EditBlogPage() {

  const router =
    useRouter();

  const params =
    useParams();

  const [loading,
    setLoading] =
    useState(true);

  const [saving,
    setSaving] =
    useState(false);

  const [uploading,
    setUploading] =
    useState(false);

  const [formData,
    setFormData] =
    useState({
      title: "",
      slug: "",
      featuredImage: "",
      shortDescription: "",
      content: "",
      status: "draft",
    });

  const fetchBlog =
    async () => {

      try {

        const res =
          await fetch(
            `/api/blogs/admin/${params.id}`
          );

        const data =
          await res.json();

        setFormData(data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

  useEffect(() => {

    if (params.id) {

      fetchBlog();

    }

  }, [params.id]);

  const generateSlug =
    (value) => {

      return value
        .toLowerCase()
        .trim()
        .replace(
          /[^a-z0-9\s-]/g,
          ""
        )
        .replace(
          /\s+/g,
          "-"
        );

    };

  const handleTitleChange =
    (e) => {

      const value =
        e.target.value;

      setFormData(
        (prev) => ({
          ...prev,

          title: value,

          slug:
            generateSlug(
              value
            ),
        })
      );

    };

  const handleFeaturedUpload =
    async (e) => {

      const file =
        e.target.files[0];

      if (!file) return;

      setUploading(true);

      const form =
        new FormData();

      form.append(
        "file",
        file
      );

      try {

        const res =
          await fetch(
            "/api/upload",
            {
              method: "POST",
              body: form,
            }
          );

        const data =
          await res.json();

        setFormData(
          (prev) => ({
            ...prev,
            featuredImage:
              data.url,
          })
        );

      } finally {

        setUploading(false);

      }

    };


    const handleUpdate =
  async () => {

    try {

      setSaving(true);

      const res =
        await fetch(
          `/api/blogs/admin/${params.id}`,
          {
            method: "PUT",

            headers: {
              "Content-Type":
                "application/json",
            },

            body:
              JSON.stringify(
                formData
              ),
          }
        );

      if (!res.ok) {

        alert(
          "Update failed"
        );

        return;

      }

    
      router.push(
        "/admin/blogs/manage"
      );

      router.refresh();

    } catch (error) {

      console.log(error);

      alert(
        "Something went wrong"
      );

    } finally {

      setSaving(false);

    }

  };
      if (loading) {

    return (

      <div
        className="
          flex
          min-h-[500px]
          items-center
          justify-center
        "
      >

        <div
          className="
            text-center
          "
        >

          <p
            className="
              text-lg
              text-zinc-400
            "
          >
            Loading Blog...
          </p>

        </div>

      </div>

    );

  }

  return (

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
          Edit Blog
        </h1>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          Update and manage your
          automotive article.
        </p>

      </div>

      {/* Blog Information */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        "
      >

        <h2
          className="
            text-xl
            font-semibold
            text-white
          "
        >
          Blog Information
        </h2>

        <div
          className="
            mt-6
            space-y-6
          "
        >

          <div>

            <label
              className="
                mb-2
                block
                text-sm
                text-zinc-300
              "
            >
              Blog Title
            </label>

            <input
              type="text"
              value={
                formData.title
              }
              onChange={
                handleTitleChange
              }
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-4
                py-3
                text-white
                outline-none
              "
            />

          </div>

          <div>

            <label
              className="
                mb-2
                block
                text-sm
                text-zinc-300
              "
            >
              Slug
            </label>

            <div
              className="
                rounded-2xl
                border
                border-blue-500/20
                bg-blue-500/5
                px-4
                py-3
                text-blue-300
              "
            >
              /blogs/
              {
                formData.slug
              }
            </div>

          </div>

          <div>

            <label
              className="
                mb-2
                block
                text-sm
                text-zinc-300
              "
            >
              Short Description
            </label>

            <textarea
              rows={4}
              value={
                formData.shortDescription
              }
              onChange={(e) =>
                setFormData(
                  {
                    ...formData,

                    shortDescription:
                      e.target
                        .value,
                  }
                )
              }
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-4
                py-3
                text-white
                outline-none
              "
            />

          </div>

        </div>

      </div>

      {/* Featured Image */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        "
      >

        <h2
          className="
            text-xl
            font-semibold
            text-white
          "
        >
          Featured Image
        </h2>

        <div className="mt-6">

          <input
            type="file"
            accept="image/*"
            onChange={
              handleFeaturedUpload
            }
            className="
              w-full
              rounded-2xl
              border
              border-dashed
              border-white/20
              bg-white/5
              p-4
              text-white
            "
          />

          {uploading && (

            <p
              className="
                mt-4
                text-blue-400
              "
            >
              Uploading...
            </p>

          )}

          {formData
            .featuredImage && (

            <img
              src={
                formData.featuredImage
              }
              alt=""
              className="
                mt-6
                h-72
                w-full
                rounded-3xl
                object-cover
              "
            />

          )}

        </div>

      </div>

      {/* Content Editor */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        "
      >

        <h2
          className="
            text-xl
            font-semibold
            text-white
          "
        >
          Blog Content
        </h2>

        <div className="mt-6">
<ReactQuill
  theme="snow"
  modules={modules}
  formats={formats}
  placeholder="Start writing your article here..."
  value={formData.content}
  onChange={(value) =>
    setFormData({
      ...formData,
      content: value,
    })
  }
/>

        </div>

      </div>

      {/* PART 3 YAHAN SE START HOGA */}
            {/* Publish Settings */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        "
      >

        <h2
          className="
            text-xl
            font-semibold
            text-white
          "
        >
          Publish Settings
        </h2>

        <div className="mt-6">

          <label
            className="
              mb-2
              block
              text-sm
              text-zinc-300
            "
          >
            Status
          </label>

          <select
            value={
              formData.status
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                status:
                  e.target.value,
              })
            }
            className="
              w-full
              rounded-2xl
              border
              border-white/10
              bg-white/5
              px-4
              py-3
              text-white
            "
          >
            <option value="draft">
              Draft
            </option>

            <option value="published">
              Published
            </option>

          </select>

        </div>

      </div>

      {/* Submit */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        "
      >

        <div
          className="
            flex
            flex-col
            gap-4
            md:flex-row
            md:items-center
            md:justify-between
          "
        >

          <div>

            <h3
              className="
                text-xl
                font-semibold
                text-white
              "
            >
              Save Changes
            </h3>

            <p
              className="
                mt-2
                text-zinc-400
              "
            >
              Update this blog and
              return to manage blogs.
            </p>

          </div>

          <button
            onClick={
              handleUpdate
            }
            disabled={
              saving ||
              uploading
            }
            className="
              rounded-2xl
              bg-gradient-to-r
              from-blue-600
              to-blue-500
              px-10
              py-4
              text-lg
              font-semibold
              text-white
              transition-all
              hover:scale-[1.02]
              disabled:opacity-50
            "
          >
            {saving
              ? "Updating..."
              : "Update Blog"}
          </button>

        </div>

      </div>

    </div>

  );

}