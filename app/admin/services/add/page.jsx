"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import "quill-resizable-table/dist/quill-resizable-table.css";

const modules = {
  toolbar: [
    [{ header: [1, 2, 3, 4, 5, 6, false] }],
    [{ font: [] }],
    [{ size: ["small", false, "large", "huge"] }],
    ["bold", "italic", "underline", "strike"],
    [{ color: [] }, { background: [] }],
    [{ script: "super" }, { script: "sub" }],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ indent: "-1" }, { indent: "+1" }],
    [{ align: [] }],
    ["blockquote", "code-block"],
    ["link", "image", "video"],
    ["table"],
    ["clean"],
  ],

  resizableTable: {
    handleSize: 8,
    minColumnWidth: 50,
    minRowHeight: 30,
  },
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
  "table",
];



const ReactQuill = dynamic(
  () => import("react-quill-new"),
  {
    ssr: false,
  }
);
export default function AddServicePage() {



  



const router = useRouter();
  const [formData, setFormData] =
    useState({
      title: "",
      slug: "",
      shortDescription: "",
      description: "",

      featuredImage: "",

      gallery: [],

      estimatedTime: "",

      startingPrice: 149,

      featured: false,

      status: "active",

      displayOrder: 0,

      serviceDetails: [],
    });

  const [uploading,
    setUploading] =
    useState(false);

  const [saving,
    setSaving] =
    useState(false);

  const [detailInput,
    setDetailInput] =
    useState("");

  const handleChange = (
    e
  ) => {
    const {
      name,
      value,
      checked,
      type,
    } = e.target;

    setFormData((prev) => ({
      ...prev,

      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const generateSlug = (
    value
  ) => {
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

  const handleTitleChange = (
    e
  ) => {
    const value =
      e.target.value;

    setFormData((prev) => ({
      ...prev,

      title: value,

      slug:
        generateSlug(
          value
        ),
    }));
  };

  const handleFeaturedUpload = async (
  e
) => {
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

    setFormData((prev) => ({
      ...prev,
      featuredImage:
        data.url,
    }));
  } finally {
    setUploading(false);
  }
};

const handleGalleryUpload =
  async (e) => {
    const files =
      Array.from(
        e.target.files
      );

    if (!files.length)
      return;

    setUploading(true);

    try {
      const uploaded =
        [];

      for (const file of files) {
        const form =
          new FormData();

        form.append(
          "file",
          file
        );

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

        uploaded.push(
          data.url
        );
      }

      setFormData((prev) => ({
        ...prev,
        gallery: [
          ...prev.gallery,
          ...uploaded,
        ],
      }));
    } finally {
      setUploading(false);
    }
  };   

  const removeGalleryImage =
  (index) => {
    setFormData((prev) => ({
      ...prev,
      gallery:
        prev.gallery.filter(
          (_, i) =>
            i !== index
        ),
    }));
  };

  const addServiceDetail =
  () => {
    if (
      !detailInput.trim()
    )
      return;

    setFormData((prev) => ({
      ...prev,
      serviceDetails: [
        ...prev.serviceDetails,
        detailInput,
      ],
    }));

    setDetailInput("");
  };

  const removeServiceDetail =
  (index) => {
    setFormData((prev) => ({
      ...prev,
      serviceDetails:
        prev.serviceDetails.filter(
          (_, i) =>
            i !== index
        ),
    }));
  };

const handleSubmit =
  async (e) => {

    e.preventDefault();

    try {

      setSaving(true);

      const res =
        await fetch(
          "/api/services",
          {
            method: "POST",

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

      const data =
        await res.json();

      if (!res.ok) {

        alert(
          data.error
        );

        return;
      }
;router.push(
  "/admin/services/manage"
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


  const [tableReady, setTableReady] = useState(false);

useEffect(() => {
  let mounted = true;

  const registerTable = async () => {
    try {
      const [quillModule, tableModule] = await Promise.all([
        import("quill"),
        import("quill-resizable-table"),
      ]);

      const Quill = quillModule.default;
      const ResizableTable = tableModule.ResizableTable;

      if (!Quill || !ResizableTable) {
        throw new Error("Quill table module could not be loaded.");
      }

      const icons = Quill.import("ui/icons");
      icons.table = ResizableTable.TABLE_ICON;

      Quill.register("modules/resizableTable", ResizableTable);

      if (mounted) setTableReady(true);
    } catch (error) {
      console.error("Resizable table registration failed:", error);

      if (mounted) setTableReady(false);
    }
  };

  registerTable();

  return () => {
    mounted = false;
  };
}, []);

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
          Add Service
        </h1>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          Create and manage
          premium mechanic
          services.
        </p>

      </div>

      {/* Basic Information */}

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
          Basic Information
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
              Service Name
            </label>

            <input
              type="text"
              value={
                formData.title
              }
              onChange={
                handleTitleChange
              }
              placeholder="Brake Repair"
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

            <input
              type="text"
              readOnly
              value={
                formData.slug
              }
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-4
                py-3
                text-zinc-400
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
              Short Description
            </label>

            <textarea
              rows={3}
              name="shortDescription"
              value={
                formData.shortDescription
              }
              onChange={
                handleChange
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
              Full Description
            </label>

   {tableReady ? (
  <ReactQuill
    theme="snow"
    placeholder="Write full service description..."
    modules={modules}
    formats={formats}
    value={formData.description}
    onChange={(value) =>
      setFormData((prev) => ({
        ...prev,
        description: value,
      }))
    }
  />
) : (
  <p className="text-sm text-zinc-400">
    Loading description editor...
  </p>
)}

          </div>

        </div>

      </div>      {/* Service Settings */}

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
          Service Settings
        </h2>

        <div
          className="
            mt-6
            grid
            gap-6
            md:grid-cols-2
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
              Estimated Time
            </label>

            <select
              name="estimatedTime"
              value={
                formData.estimatedTime
              }
              onChange={
                handleChange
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
            >
              <option value="">
                Select Time
              </option>

              <option value="30 Minutes">
                30 Minutes
              </option>

              <option value="1 Hour">
                1 Hour
              </option>

              <option value="2 Hours">
                2 Hours
              </option>

              <option value="3 Hours">
                3 Hours
              </option>

              <option value="4 Hours">
                4 Hours
              </option>

              <option value="Half Day">
                Half Day
              </option>

              <option value="Full Day">
                Full Day
              </option>

            </select>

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
              Starting Price
            </label>

            <input
              type="number"
              name="startingPrice"
              value={
                formData.startingPrice
              }
              onChange={
                handleChange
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
              Display Order
            </label>

            <input
              type="number"
              name="displayOrder"
              value={
                formData.displayOrder
              }
              onChange={
                handleChange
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
              Status
            </label>

            <select
              name="status"
              value={
                formData.status
              }
              onChange={
                handleChange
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
            >
              <option value="active">
                Active
              </option>

              <option value="inactive">
                Inactive
              </option>

            </select>

          </div>

        </div>

        <div
          className="
            mt-8
            rounded-3xl
            border
            border-yellow-500/20
            bg-yellow-500/5
            p-6
          "
        >

          <div
            className="
              flex
              items-center
              justify-between
            "
          >

            <div>

              <h3
                className="
                  text-lg
                  font-semibold
                  text-white
                "
              >
                Featured Service
              </h3>

              <p
                className="
                  mt-1
                  text-sm
                  text-zinc-400
                "
              >
                Show on homepage.
              </p>

            </div>

            <input
              type="checkbox"
              name="featured"
              checked={
                formData.featured
              }
              onChange={
                handleChange
              }
              className="
                h-6
                w-6
                accent-yellow-500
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
                h-64
                w-full
                rounded-3xl
                object-cover
              "
            />
          )}

        </div>

      </div>      {/* Gallery Images */}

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
          Gallery Images
        </h2>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          Optional images for
          service detail page.
        </p>

        <div className="mt-6">

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={
              handleGalleryUpload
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

        </div>

        {formData.gallery.length >
          0 && (
          <div
            className="
              mt-6
              grid
              gap-4
              sm:grid-cols-2
              lg:grid-cols-4
            "
          >
            {formData.gallery.map(
              (
                image,
                index
              ) => (
                <div
                  key={index}
                  className="
                    relative
                    overflow-hidden
                    rounded-2xl
                    border
                    border-white/10
                  "
                >

                  <img
                    src={image}
                    alt=""
                    className="
                      h-40
                      w-full
                      object-cover
                    "
                  />

                  <button
                    type="button"
                    onClick={() =>
                      removeGalleryImage(
                        index
                      )
                    }
                    className="
                      absolute
                      right-2
                      top-2
                      flex
                      h-8
                      w-8
                      items-center
                      justify-center
                      rounded-full
                      bg-red-500
                      text-white
                    "
                  >
                    ✕
                  </button>

                </div>
              )
            )}
          </div>
        )}

      </div>

      {/* Service Details */}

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
          Service Details
        </h2>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          Add included features,
          benefits and work items.
        </p>

        <div
          className="
            mt-6
            flex
            flex-col
            gap-3
            md:flex-row
          "
        >

          <input
            type="text"
            value={
              detailInput
            }
            onChange={(e) =>
              setDetailInput(
                e.target.value
              )
            }
            placeholder="Brake inspection included"
            className="
              flex-1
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

          <button
            type="button"
            onClick={
              addServiceDetail
            }
            className="
              rounded-2xl
              bg-blue-600
              px-8
              py-3
              font-medium
              text-white
            "
          >
            Add Detail
          </button>

        </div>

        {formData.serviceDetails
          .length > 0 && (
          <div
            className="
              mt-6
              flex
              flex-wrap
              gap-3
            "
          >
            {formData.serviceDetails.map(
              (
                item,
                index
              ) => (
                <div
                  key={index}
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-full
                    border
                    border-blue-500/20
                    bg-blue-500/10
                    px-4
                    py-2
                    text-blue-300
                  "
                >

                  <span>
                    {item}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      removeServiceDetail(
                        index
                      )
                    }
                    className="
                      text-red-400
                    "
                  >
                    ✕
                  </button>

                </div>
              )
            )}
          </div>
        )}

      </div>      {/* Submit Section */}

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
            gap-6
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
              Ready To Publish
            </h3>

            <p
              className="
                mt-2
                text-zinc-400
              "
            >
              Service will be saved
              in database and available
              for bookings instantly.
            </p>

          </div>

          <button
            type="submit"
            onClick={handleSubmit}
            disabled={
              saving || uploading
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
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {saving
              ? "Creating Service..."
              : "Create Service"}
          </button>

        </div>

      </div>

    </div>
  );
}