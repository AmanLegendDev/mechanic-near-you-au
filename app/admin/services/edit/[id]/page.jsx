"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import "quill-resizable-table/dist/quill-resizable-table.css";


const ReactQuill = dynamic(
  () => import("react-quill-new"),
  { ssr: false }
);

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


export default function EditServicePage() {
const router = useRouter();
  const { id } = useParams();

  const [loading,
    setLoading] =
    useState(true);

  const [saving,
    setSaving] =
    useState(false);

  const [uploading,
    setUploading] =
    useState(false);

  const [detailInput,
    setDetailInput] =
    useState("");

  const [formData,
    setFormData] =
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

      if (mounted) {
        setTableReady(true);
      }
    } catch (error) {
      console.error("Resizable table registration failed:", error);

      if (mounted) {
        setTableReady(false);
      }
    }
  };

  registerTable();

  return () => {
    mounted = false;
  };
}, []);
  useEffect(() => {
    fetchService();
  }, []);

  const fetchService =
    async () => {

      try {

        const res =
          await fetch(
            `/api/services/${id}`
          );

        const data =
          await res.json();

        setFormData({
          title:
            data.title || "",

          slug:
            data.slug || "",

          shortDescription:
            data.shortDescription || "",

          description:
            data.description || "",

          featuredImage:
            data.featuredImage || "",

          gallery:
            data.gallery || [],

          estimatedTime:
            data.estimatedTime || "",

          startingPrice:
            data.startingPrice || 149,

          featured:
            data.featured || false,

          status:
            data.status || "active",

          displayOrder:
            data.displayOrder || 0,

          serviceDetails:
            data.serviceDetails || [],
        });

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }
    };

  const handleChange =
    (e) => {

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

      setFormData((prev) => ({
        ...prev,

        title: value,

        slug:
          generateSlug(
            value
          ),
      }));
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

      setFormData((prev) => ({
        ...prev,

        featuredImage:
          data.url,
      }));

    } catch (error) {

      console.log(error);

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

    } catch (error) {

      console.log(error);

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

const handleUpdate =
  async () => {

    try {

      setSaving(true);

      const res =
        await fetch(
          `/api/services/${id}`,
          {
            method: "PATCH",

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

   


router.push(
  "/admin/services/manage"
);

    } catch (error) {

      console.log(error);

      alert(
        "Update Failed"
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
          text-white
        "
      >
        Loading Service...
      </div>
    );
  }

  return (
    <div className="space-y-8">

      <div>

        <h1
          className="
            text-4xl
            font-bold
            text-white
          "
        >
          Edit Service
        </h1>

        <p
          className="
            mt-2
            text-zinc-400
          "
        >
          Update service
          information,
          images and settings.
        </p>

      </div>      {/* Basic Information */}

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
              value={formData.title}
              onChange={handleTitleChange}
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
              value={formData.slug}
              readOnly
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
              value={formData.shortDescription}
              onChange={handleChange}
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

      </div>      {/* Images Section */}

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
          Service Images
        </h2>

        {/* Featured Image */}

        <div className="mt-8">

          <label
            className="
              mb-3
              block
              text-sm
              text-zinc-300
            "
          >
            Featured Image
          </label>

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

          {formData.featuredImage && (

            <img
              src={
                formData.featuredImage
              }
              alt=""
              className="
                mt-5
                h-64
                w-full
                rounded-3xl
                object-cover
              "
            />

          )}

        </div>

        {/* Gallery */}

        <div className="mt-10">

          <label
            className="
              mb-3
              block
              text-sm
              text-zinc-300
            "
          >
            Gallery Images
          </label>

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

        {uploading && (

          <p
            className="
              mt-6
              text-blue-400
            "
          >
            Uploading images...
          </p>

        )}

      </div>       {/* Service Details */}

    <div
  className="
    rounded-3xl
    border
    border-white/10
    bg-[#0b0b0b]
    p-6
    md:p-8
    overflow-hidden
  "
>

        <h2 className="text-xl font-semibold text-white">
          Service Details
        </h2>

        <div
  className="
    mt-6
    flex
    flex-col
    gap-3
    sm:flex-row
  "
>

          <input
            type="text"
            value={detailInput}
            onChange={(e) =>
              setDetailInput(
                e.target.value
              )
            }
            placeholder="Brake Inspection Included"
            className="
              flex-1
              rounded-2xl
              border
              border-white/10
              bg-white/5
              px-4
              py-3
              text-white
            "
          />

          <button
            type="button"
            onClick={addServiceDetail}
         className="
  rounded-2xl
  bg-blue-600
  px-6
  py-3
  text-white
  sm:w-auto
  w-full
"
          >
            Add
          </button>

        </div>

      <div
  className="
    mt-6
    flex
   flex-col
    gap-3
    overflow-hidden
  "
>

          {formData.serviceDetails.map(
            (item, index) => (

          <div
  key={index}
  className="
    flex
    items-center
    justify-between
    rounded-2xl
    border
    border-blue-500/20
    bg-blue-500/10
    px-4
    py-3
    text-blue-300
  "
>
                {item}

                <button
                  type="button"
                  onClick={() =>
                    removeServiceDetail(
                      index
                    )
                  }
                  className="text-red-400"
                >
                  ✕
                </button>

              </div>

            )
          )}

        </div>

      </div>

      {/* Settings */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        "
      >

        <h2 className="text-xl font-semibold text-white">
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

          <input
            type="text"
            name="estimatedTime"
            value={formData.estimatedTime}
            onChange={handleChange}
            placeholder="Estimated Time"
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              px-4
              py-3
              text-white
            "
          />

          <input
            type="number"
            name="startingPrice"
            value={formData.startingPrice}
            onChange={handleChange}
            placeholder="Starting Price"
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              px-4
              py-3
              text-white
            "
          />

          <input
            type="number"
            name="displayOrder"
            value={formData.displayOrder}
            onChange={handleChange}
            placeholder="Display Order"
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              px-4
              py-3
              text-white
            "
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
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
            <option value="active">
              Active
            </option>

            <option value="inactive">
              Inactive
            </option>

          </select>

        </div>

        <div className="mt-6">

          <label className="flex items-center gap-3 text-white">

            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
            />

            Featured Service

          </label>

        </div>

      </div>

      {/* Update Button */}

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        "
      >

        <button
          onClick={handleUpdate}
          disabled={saving}
          className="
            w-full
            rounded-2xl
            bg-gradient-to-r
            from-blue-600
            to-blue-500
            py-4
            text-lg
            font-semibold
            text-white
          "
        >
          {saving
            ? "Updating Service..."
            : "Update Service"}
        </button>

      </div>

    </div>
  );
}