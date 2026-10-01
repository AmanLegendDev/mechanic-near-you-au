"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useRouter,
  useParams,
} from "next/navigation";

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

const ReactQuill = dynamic(
  () => import("react-quill-new"),
  {
    ssr: false,
  }
);

export default function EditBlogPage() {
  const router = useRouter();
  const params = useParams();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    featuredImage: "",
    shortDescription: "",
    content: "",
    status: "draft",
  });

  const quillRef = useRef(null);

  // =========================================================
  // QUILL IMAGE UPLOAD
  // =========================================================

  const imageHandler = () => {
    const input = document.createElement("input");

    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");

    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];

      if (!file) return;

      try {
        setUploading(true);

        const form = new FormData();
        form.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: form,
        });

        const data = await res.json();

        if (!res.ok || !data.url) {
          throw new Error(
            data.error || "Image upload failed"
          );
        }

        const editor =
          quillRef.current?.getEditor();

        if (!editor) return;

        const range =
          editor.getSelection(true);

        editor.insertEmbed(
          range.index,
          "image",
          data.url,
          "user"
        );

        editor.setSelection(
          range.index + 1
        );
      } catch (error) {
        console.error(error);

        alert(
          error?.message ||
            "Image upload failed"
        );
      } finally {
        setUploading(false);
      }
    };
  };

  // =========================================================
  // QUILL MODULES
  // IMPORTANT: This is inside component because it uses
  // imageHandler.
  // =========================================================

  const modules = {
    toolbar: {
      container: [
        [
          {
            header: [
              1,
              2,
              3,
              4,
              5,
              6,
              false,
            ],
          },
        ],

        [{ font: [] }],

        [
          {
            size: [
              "small",
              false,
              "large",
              "huge",
            ],
          },
        ],

        [
          "bold",
          "italic",
          "underline",
          "strike",
        ],

        [
          {
            color: [],
          },
          {
            background: [],
          },
        ],

        [
          {
            script: "super",
          },
          {
            script: "sub",
          },
        ],

        [
          {
            list: "ordered",
          },
          {
            list: "bullet",
          },
        ],

        [
          {
            indent: "-1",
          },
          {
            indent: "+1",
          },
        ],

        [
          {
            align: [],
          },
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

        ["clean"],
      ],

      handlers: {
        image: imageHandler,
      },
    },
  };

  // =========================================================
  // FETCH BLOG
  // =========================================================

  const fetchBlog = async () => {
    try {
      const res = await fetch(
        `/api/blogs/admin/${params.id}`
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || "Failed to load blog"
        );
      }

      setFormData(data);
    } catch (error) {
      console.error(error);

      alert(
        error?.message ||
          "Failed to load blog"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params.id) {
      fetchBlog();
    }
  }, [params.id]);

  // =========================================================
  // SLUG GENERATOR
  // =========================================================

  const generateSlug = (value) => {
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

  // =========================================================
  // TITLE CHANGE
  // =========================================================

  const handleTitleChange = (e) => {
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      title: value,
      slug: generateSlug(value),
    }));
  };

  // =========================================================
  // FEATURED IMAGE UPLOAD
  // =========================================================

  const handleFeaturedUpload = async (e) => {
    const file =
      e.target.files?.[0];

    if (!file) return;

    setUploading(true);

    const form = new FormData();

    form.append(
      "file",
      file
    );

    try {
      const res = await fetch(
        "/api/upload",
        {
          method: "POST",
          body: form,
        }
      );

      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(
          data.error ||
            "Featured image upload failed"
        );
      }

      setFormData((prev) => ({
        ...prev,
        featuredImage:
          data.url,
      }));
    } catch (error) {
      console.error(error);

      alert(
        error?.message ||
          "Featured image upload failed"
      );
    } finally {
      setUploading(false);
    }
  };

  // =========================================================
  // CONVERT OLD BASE64 IMAGES
  // =========================================================

  const uploadBase64Images = async (html) => {
    if (!html) {
      return "";
    }

    const parser =
      new DOMParser();

    const doc =
      parser.parseFromString(
        html,
        "text/html"
      );

    const images =
      Array.from(
        doc.querySelectorAll("img")
      );

    for (const img of images) {
      const src =
        img.getAttribute("src");

      // Normal URL image
      if (
        !src ||
        !src.startsWith(
          "data:image/"
        )
      ) {
        continue;
      }

      try {
        // Convert Base64/data URL to Blob
        const response =
          await fetch(src);

        const blob =
          await response.blob();

        const mimeType =
          blob.type ||
          "image/png";

        const extension =
          mimeType.split("/")[1] ||
          "png";

        const file =
          new File(
            [blob],
            `blog-image-${Date.now()}-${Math.random()
              .toString(36)
              .slice(2)}.${extension}`,
            {
              type: mimeType,
            }
          );

        const form =
          new FormData();

        form.append(
          "file",
          file
        );

        // Upload to existing upload API
        const uploadResponse =
          await fetch(
            "/api/upload",
            {
              method: "POST",
              body: form,
            }
          );

        const uploadData =
          await uploadResponse.json();

        if (
          !uploadResponse.ok ||
          !uploadData.url
        ) {
          throw new Error(
            uploadData.error ||
              "Image upload failed"
          );
        }

        // Replace Base64 with real URL
        img.setAttribute(
          "src",
          uploadData.url
        );
      } catch (error) {
        console.error(
          "Base64 image upload failed:",
          error
        );

        throw error;
      }
    }

    return doc.body.innerHTML;
  };

  // =========================================================
  // UPDATE BLOG
  // =========================================================

  const handleUpdate = async () => {
    try {
      setSaving(true);
      setUploading(true);

      // Convert any old Base64 images first
      const cleanedContent =
        await uploadBase64Images(
          formData.content
        );

      // Only send required fields
      const payload = {
        title:
          formData.title,

        slug:
          formData.slug,

        featuredImage:
          formData.featuredImage,

        shortDescription:
          formData.shortDescription,

        content:
          cleanedContent,

        status:
          formData.status,
      };

      setUploading(false);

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
                payload
              ),
          }
        );

      const data =
        await res.json();

      if (!res.ok) {
        console.error(
          "Update error:",
          data
        );

        alert(
          data.error ||
            `Update failed (${res.status})`
        );

        return;
      }

      router.push(
        "/admin/blogs/manage"
      );

      router.refresh();
    } catch (error) {
      console.error(error);

      alert(
        error?.message ||
          "Something went wrong while updating the blog."
      );
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  // =========================================================
  // LOADING
  // =========================================================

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

  // =========================================================
  // UI
  // =========================================================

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

          {/* Title */}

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

          {/* Slug */}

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
              {formData.slug}
            </div>
          </div>

          {/* Short Description */}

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
                setFormData({
                  ...formData,
                  shortDescription:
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

          {formData.featuredImage && (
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
            ref={quillRef}
            theme="snow"
            modules={modules}
            formats={formats}
            placeholder="Start writing your article here..."
            value={
              formData.content
            }
            onChange={(value) =>
              setFormData({
                ...formData,
                content: value,
              })
            }
          />

        </div>
      </div>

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