"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, X } from "lucide-react";

export default function AddService() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [featured, setFeatured] = useState(false);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);

  const uploadImage = async () => {
  const formData = new FormData();

  formData.append("file", image);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  const data = await res.json();

  if (!data.url) {
    throw new Error("Image upload failed");
  }

  return data.url;
};
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (!image) {
        alert("Please select an image");
        return;
      }

      const imageUrl = await uploadImage();

      const res = await fetch("/api/services", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
          image: imageUrl,
          featured,
        }),
      });

      const data = await res.json();

      if (data.success) {
        router.push("/admin/dashboard");
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      alert("Failed to save service");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#050816] p-6">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">
            Add New Service
          </h1>

          <p className="mt-2 text-zinc-400">
            Create a new service for your website.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
        >
          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Service Title
            </label>

            <input
              type="text"
              placeholder="Battery Replacement"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="
                w-full
                rounded-xl
                border
                border-white/10
                bg-white/5
                p-4
                text-white
                outline-none
                focus:border-blue-500
              "
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Description
            </label>

            <textarea
              rows={5}
              placeholder="Service description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="
                w-full
                rounded-xl
                border
                border-white/10
                bg-white/5
                p-4
                text-white
                outline-none
                focus:border-blue-500
              "
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="mb-3 block text-sm font-medium text-white">
              Service Image
            </label>

            {!preview ? (
              <label
                htmlFor="image"
                className="
                  flex
                  h-64
                  cursor-pointer
                  flex-col
                  items-center
                  justify-center
                  rounded-2xl
                  border-2
                  border-dashed
                  border-white/10
                  bg-white/5
                  hover:border-blue-500
                "
              >
                <Upload
                  size={40}
                  className="mb-3 text-blue-500"
                />

                <span className="text-zinc-400">
                  Click to upload image
                </span>

                <input
                  id="image"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (file) {
                      setImage(file);
                      setPreview(
                        URL.createObjectURL(file)
                      );
                    }
                  }}
                />
              </label>
            ) : (
              <div className="relative">
                <img
                  src={preview}
                  alt="preview"
                  className="
                    h-64
                    w-full
                    rounded-2xl
                    object-cover
                  "
                />

                <button
                  type="button"
                  onClick={() => {
                    setImage(null);
                    setPreview("");
                  }}
                  className="
                    absolute
                    right-3
                    top-3
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-red-500
                    text-white
                  "
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>

          {/* Featured */}
          <label className="flex items-center gap-3 text-white">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) =>
                setFeatured(e.target.checked)
              }
            />

            Featured Service
          </label>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              rounded-xl
              bg-blue-600
              py-4
              font-semibold
              text-white
              transition-all
              duration-300
              hover:bg-blue-500
            "
          >
            {loading
              ? "Saving Service..."
              : "Save Service"}
          </button>
        </form>
      </div>
    </section>
  );
}