"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import { useRouter } from "next/navigation";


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

const ReactQuill = dynamic(
  () => import("react-quill-new"),
  {
    ssr: false,
  }
);

export default function AddBlogPage() {
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    featuredImage: "",
    shortDescription: "",
    content: "",
    status: "draft",
  });
  const router = useRouter();

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
  };

  const handleTitleChange = (e) => {
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      title: value,
      slug: generateSlug(value),
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFeaturedUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setUploading(true);

    const form = new FormData();
    form.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: form,
      });

      const data = await res.json();

      setFormData((prev) => ({
        ...prev,
        featuredImage: data.url,
      }));
    } catch (error) {
      console.log(error);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      setSaving(true);

      const res = await fetch("/api/blogs/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error);
        return;
      }

      router.push(
  "/admin/blogs/manage"
);

router.refresh();

      setFormData({
        title: "",
        slug: "",
        featuredImage: "",
        shortDescription: "",
        content: "",
        status: "draft",
      });
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-4xl font-bold text-white">
          Add Blog
        </h1>

        <p className="mt-2 text-zinc-400">
          Create professional automotive articles.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0b0b0b] p-8">

        <h2 className="text-xl font-semibold text-white">
          Blog Information
        </h2>

        <div className="mt-6 space-y-6">

          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Blog Title
            </label>

            <input
              type="text"
              value={formData.title}
              onChange={handleTitleChange}
              placeholder="10 Signs Your Car Needs Immediate Service"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Slug
            </label>

            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-blue-300">
              /blogs/{formData.slug || "your-blog-slug"}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Short Description
            </label>

            <textarea
              rows={4}
              name="shortDescription"
              value={formData.shortDescription}
              onChange={handleChange}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
            />
          </div>

        </div>

      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0b0b0b] p-8">

        <h2 className="text-xl font-semibold text-white">
          Featured Image
        </h2>

        <div className="mt-6">

          <input
            type="file"
            accept="image/*"
            onChange={handleFeaturedUpload}
            className="w-full rounded-2xl border border-dashed border-white/20 bg-white/5 p-4 text-white"
          />

          {uploading && (
            <p className="mt-4 text-blue-400">
              Uploading image...
            </p>
          )}

          {formData.featuredImage && (
            <img
              src={formData.featuredImage}
              alt=""
              className="mt-6 h-72 w-full rounded-3xl object-cover"
            />
          )}

        </div>

      </div>

    <div className="rounded-3xl border border-white/10 bg-[#0b0b0b] p-8">

  <h2 className="text-xl font-semibold text-white">
    Content
  </h2>

  <div className="mt-6">

    <ReactQuill
      placeholder="Start writing your article here..."
      theme="snow"
      modules={modules}
      formats={formats}
      value={formData.content}
      onChange={(value) =>
        setFormData((prev) => ({
          ...prev,
          content: value,
        }))
      }
    />

  </div>

</div>

      <div className="rounded-3xl border border-white/10 bg-[#0b0b0b] p-8">

        <h2 className="text-xl font-semibold text-white">
          Publish Settings
        </h2>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="mt-6 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
        >
          <option value="draft">
            Draft
          </option>

          <option value="published">
            Published
          </option>
        </select>

      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0b0b0b] p-8">

        <button
          onClick={handleSubmit}
          disabled={saving || uploading}
          className="
            w-full
            rounded-2xl
            bg-gradient-to-r
            from-blue-600
            to-blue-500
            px-10
            py-4
            text-lg
            font-semibold
            text-white
          "
        >
          {saving
            ? "Publishing..."
            : "Publish Blog"}
        </button>

      </div>

    </div>
  );
}