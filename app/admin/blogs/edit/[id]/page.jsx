"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import "quill-resizable-table/dist/quill-resizable-table.css";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  useRouter,
  useParams,
} from "next/navigation";

/* =========================================================
   REACT QUILL
========================================================= */

const ReactQuill = dynamic(
  () => import("react-quill-new"),
  {
    ssr: false,
  }
);

/* =========================================================
   QUILL FORMATS
========================================================= */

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
  "alt",
  "video",
  "table",
];

/* =========================================================
   PAGE
========================================================= */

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

  // Content-image upload state: select file, enter alt text, then upload.
  const [pendingImageFile, setPendingImageFile] = useState<File | null>(null);
  const [imageAltText, setImageAltText] = useState("");
  const [imageInsertIndex, setImageInsertIndex] = useState<number | null>(null);

  /* =========================================================
     REGISTER TABLE PLUGIN
  ========================================================= */

  const [tableReady, setTableReady] =
    useState(false);

  useEffect(() => {
    let mounted = true;

    const registerTable = async () => {
      try {
        const [
          quillModule,
          tableModule,
        ] = await Promise.all([
          import("quill"),
          import("quill-resizable-table"),
        ]);

        const Quill =
          quillModule.default;

        if (!Quill) {
          throw new Error("Quill could not be loaded.");
        }

        // Preserve image alt attributes in Quill's document format.
        const BaseImage = Quill.import("formats/image");

        class AltImage extends BaseImage {
          static formats(domNode) {
            const formats = super.formats(domNode) || {};
            const alt = domNode.getAttribute("alt");

            if (alt) formats.alt = alt;

            return formats;
          }

          format(name, value) {
            if (name === "alt") {
              if (value) {
                this.domNode.setAttribute("alt", value);
              } else {
                this.domNode.removeAttribute("alt");
              }
              return;
            }

            super.format(name, value);
          }
        }

        Quill.register("formats/image", AltImage, true);

        const ResizableTable =
          tableModule.ResizableTable;

        if (!ResizableTable) {
          throw new Error(
            "Quill table module could not be loaded."
          );
        }

        const icons =
          Quill.import("ui/icons");

        icons.table =
          ResizableTable.TABLE_ICON;

        Quill.register(
          "modules/resizableTable",
          ResizableTable
        );

        if (mounted) {
          setTableReady(true);
        }
      } catch (error) {
        console.error(
          "Resizable table registration failed:",
          error
        );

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

  /* =========================================================
     QUILL CONTENT IMAGE: SELECT -> ALT TEXT -> UPLOAD -> INSERT
  ========================================================= */

  const imageHandler = () => {
    const editor = quillRef.current?.getEditor();

    if (!editor) return;

    const range = editor.getSelection(true);

    if (!range) {
      alert(
        "Please click inside the content editor where you want to insert the image."
      );
      return;
    }

    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";

    input.onchange = () => {
      const file = input.files?.[0];

      if (!file) return;

      // Upload is deliberately postponed until alt text is submitted.
      setPendingImageFile(file);
      setImageAltText("");
      setImageInsertIndex(range.index);
    };

    input.click();
  };

  const handleInsertContentImage = async () => {
    if (!pendingImageFile || imageInsertIndex === null) return;

    const altText = imageAltText.trim();

    if (!altText) {
      alert("Please enter image alt text before uploading.");
      return;
    }

    try {
      setUploading(true);

      const form = new FormData();
      form.append("file", pendingImageFile);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: form,
      });

      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error || "Image upload failed");
      }

      const editor = quillRef.current?.getEditor();

      if (!editor) {
        throw new Error("The content editor is not available.");
      }

      const insertIndex = Math.min(
        imageInsertIndex,
        Math.max(0, editor.getLength() - 1)
      );

      editor.insertEmbed(insertIndex, "image", data.url, "user");
      editor.formatText(insertIndex, 1, "alt", altText, "user");

      // Keep the actual image DOM attribute synchronized as a safeguard.
      const [imageBlot] = editor.getLeaf(insertIndex);

      if (imageBlot?.domNode instanceof HTMLImageElement) {
        imageBlot.domNode.setAttribute("alt", altText);
      }

      editor.setSelection(insertIndex + 1, 0, "user");

      setFormData((prev) => ({
        ...prev,
        content: editor.root.innerHTML,
      }));

      setPendingImageFile(null);
      setImageAltText("");
      setImageInsertIndex(null);
    } catch (error) {
      console.error("Content image upload error:", error);
      alert(error?.message || "Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleCancelContentImage = () => {
    if (uploading) return;

    setPendingImageFile(null);
    setImageAltText("");
    setImageInsertIndex(null);
  };

  /* =========================================================
     QUILL MODULES
  ========================================================= */

  const modules = useMemo(
    () => ({
      resizableTable: {
        handleSize: 8,
        minColumnWidth: 50,
        minRowHeight: 30,
      },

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

          [
            {
              font: [],
            },
          ],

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
            "table",
          ],

          [
            "clean",
          ],
        ],

        handlers: {
          image: imageHandler,
        },
      },
    }),
    []
  );

/* =========================================================
   FETCH BLOG
========================================================= */

useEffect(() => {
  if (!params.id) return;

  let cancelled = false;

  const loadBlog = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `/api/blogs/admin/${params.id}`,
        {
          method: "GET",
          cache: "no-store",
        }
      );

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));

        throw new Error(
          data.error || "Failed to load blog"
        );
      }

      const data = await res.json();

      if (!cancelled) {
        setFormData({
          title: data.title || "",
          slug: data.slug || "",
          featuredImage: data.featuredImage || "",
          shortDescription: data.shortDescription || "",
          content: data.content || "",
          status: data.status || "draft",
        });
      }
    } catch (error) {
      if (!cancelled) {
        console.error("Fetch blog error:", error);

        alert(
          error?.message ||
            "Failed to load blog"
        );
      }
    } finally {
      if (!cancelled) {
        setLoading(false);
      }
    }
  };

  loadBlog();

  return () => {
    cancelled = true;
  };
}, [params.id]);


  /* =========================================================
     SLUG GENERATOR
  ========================================================= */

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
      )
      .replace(
        /-+/g,
        "-"
      );
  };

  /* =========================================================
     TITLE CHANGE
  ========================================================= */

  const handleTitleChange = (e) => {
    const value =
      e.target.value;

    setFormData((prev) => ({
      ...prev,
      title: value,
      slug:
        generateSlug(value),
    }));
  };

  /* =========================================================
     FEATURED IMAGE UPLOAD
  ========================================================= */

  const handleFeaturedUpload =
    async (e) => {
      const file =
        e.target.files?.[0];

      if (!file) return;

      try {
        setUploading(true);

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

        if (
          !res.ok ||
          !data.url
        ) {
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
        console.error(
          "Featured image upload error:",
          error
        );

        alert(
          error?.message ||
            "Featured image upload failed"
        );
      } finally {
        setUploading(false);
      }
    };

  /* =========================================================
     CONVERT OLD BASE64 IMAGES

     Prevents large Base64 images from being sent
     inside the blog PUT request and fixes 413 issue.
  ========================================================= */

  const uploadBase64Images =
    async (html) => {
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

        if (
          !src ||
          !src.startsWith(
            "data:image/"
          )
        ) {
          continue;
        }

        try {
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

  /* =========================================================
     UPDATE BLOG
  ========================================================= */

  const handleUpdate =
    async () => {
      try {
        setSaving(true);
        setUploading(true);

        const cleanedContent =
          await uploadBase64Images(
            formData.content
          );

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
        console.error(
          "Update blog error:",
          error
        );

        alert(
          error?.message ||
            "Something went wrong while updating the blog."
        );
      } finally {
        setSaving(false);
        setUploading(false);
      }
    };

  /* =========================================================
     LOADING
  ========================================================= */

  if (loading) {
    return (
      <div
        className={`
          flex
          min-h-[500px]
          items-center
          justify-center
        `}
      >
        <div className={`text-center`}>
          <p
            className={`
              text-lg
              text-zinc-400
            `}
          >
            Loading Blog...
          </p>
        </div>
      </div>
    );
  }

  /* =========================================================
     UI
  ========================================================= */

  return (
    <div className={`space-y-8`}>

      {/* HEADER */}

      <div>
        <h1
          className={`
            text-4xl
            font-bold
            text-white
          `}
        >
          Edit Blog
        </h1>

        <p
          className={`
            mt-2
            text-zinc-400
          `}
        >
          Update and manage your
          automotive article.
        </p>
      </div>

      {/* BLOG INFORMATION */}

      <div
        className={`
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        `}
      >
        <h2
          className={`
            text-xl
            font-semibold
            text-white
          `}
        >
          Blog Information
        </h2>

        <div
          className={`
            mt-6
            space-y-6
          `}
        >

          {/* TITLE */}

          <div>
            <label
              className={`
                mb-2
                block
                text-sm
                text-zinc-300
              `}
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
              className={`
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-4
                py-3
                text-white
                outline-none
              `}
            />
          </div>

          {/* SLUG */}

          <div>
            <label
              className={`
                mb-2
                block
                text-sm
                text-zinc-300
              `}
            >
              Slug
            </label>

            <div
              className={`
                rounded-2xl
                border
                border-blue-500/20
                bg-blue-500/5
                px-4
                py-3
                text-blue-300
              `}
            >
              /blogs/
              {formData.slug}
            </div>
          </div>

          {/* SHORT DESCRIPTION */}

          <div>
            <label
              className={`
                mb-2
                block
                text-sm
                text-zinc-300
              `}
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
                  (prev) => ({
                    ...prev,
                    shortDescription:
                      e.target.value,
                  })
                )
              }
              className={`
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-4
                py-3
                text-white
                outline-none
              `}
            />
          </div>

        </div>
      </div>

      {/* FEATURED IMAGE */}

      <div
        className={`
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        `}
      >
        <h2
          className={`
            text-xl
            font-semibold
            text-white
          `}
        >
          Featured Image
        </h2>

        <div className={`mt-6`}>

          <input
            type="file"
            accept="image/*"
            onChange={
              handleFeaturedUpload
            }
            className={`
              w-full
              rounded-2xl
              border
              border-dashed
              border-white/20
              bg-white/5
              p-4
              text-white
            `}
          />

          {uploading && (
            <p
              className={`
                mt-4
                text-blue-400
              `}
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
              className={`
                mt-6
                h-72
                w-full
                rounded-3xl
                object-cover
              `}
            />
          )}

        </div>
      </div>

      {/* CONTENT EDITOR */}

      <style jsx global>{`

        .ql-toolbar.ql-snow {
          border:
            1px solid
            rgba(255, 255, 255, 0.12);

          background:
            rgba(255, 255, 255, 0.03);

          border-radius:
            16px 16px 0 0;
        }

        .ql-container.ql-snow {
          border:
            1px solid
            rgba(255, 255, 255, 0.12);

          border-top:
            0;

          background:
            #0b0b0b;

          border-radius:
            0 0 16px 16px;
        }

        .ql-editor {
          min-height:
            600px;

          color:
            #f8fafc;

          font-size:
            16px;

          line-height:
            1.8;
        }

        .ql-editor p {
          margin-bottom:
            12px;
        }

        .ql-editor h1,
        .ql-editor h2,
        .ql-editor h3 {
          color:
            #ffffff;

          font-weight:
            700;
        }

        .ql-editor table {
          width:
            100%;

          border-collapse:
            collapse;

          margin:
            20px 0;
        }

        .ql-editor table td,
        .ql-editor table th {
          border:
            1px solid
            rgba(255, 255, 255, 0.16);

          padding:
            10px 12px;

          min-width:
            100px;

          vertical-align:
            top;

          color:
            #f8fafc;
        }

        .ql-editor table tr:first-child td,
        .ql-editor table tr:first-child th {
          font-weight:
            600;

          background:
            rgba(255, 255, 255, 0.06);
        }

        .ql-editor table td:focus,
        .ql-editor table th:focus {
          outline:
            1px solid
            rgba(59, 130, 246, 0.6);
        }

        .ql-editor img {
          max-width:
            100%;

          height:
            auto;

          border-radius:
            12px;
        }

        .ql-snow .ql-picker {
          color:
            #d4d4d8;
        }

        .ql-snow .ql-picker-options {
          background:
            #111827;

          border:
            1px solid
            rgba(255, 255, 255, 0.12);
        }

        .ql-snow .ql-picker-item {
          color:
            #f8fafc;
        }

        .ql-snow .ql-picker-label {
          color:
            #d4d4d8;
        }

        .ql-snow .ql-stroke {
          stroke:
            currentColor;
        }

        .ql-snow .ql-fill {
          fill:
            currentColor;
        }

      `}</style>

      <div
        className={`
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        `}
      >
        <div
          className={`
            flex
            items-center
            justify-between
          `}
        >
          <h2
            className={`
              text-xl
              font-semibold
              text-white
            `}
          >
            Blog Content
          </h2>

          {!tableReady && (
            <span
              className={`
                text-sm
                text-zinc-500
              `}
            >
              Loading editor...
            </span>
          )}
        </div>

        <div className={`mt-6`}>

          {tableReady && (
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
                setFormData(
                  (prev) => ({
                    ...prev,
                    content:
                      value,
                  })
                )
              }
            />
          )}

        </div>
      </div>

      {/* PUBLISH SETTINGS */}

      <div
        className={`
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        `}
      >
        <h2
          className={`
            text-xl
            font-semibold
            text-white
          `}
        >
          Publish Settings
        </h2>

        <div className={`mt-6`}>

          <label
            className={`
              mb-2
              block
              text-sm
              text-zinc-300
            `}
          >
            Status
          </label>

          <select
            value={
              formData.status
            }
            onChange={(e) =>
              setFormData(
                (prev) => ({
                  ...prev,
                  status:
                    e.target.value,
                })
              )
            }
            className={`
              w-full
              rounded-2xl
              border
              border-white/10
              bg-white/5
              px-4
              py-3
              text-white
              outline-none
            `}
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

      {/* SAVE CHANGES */}

      <div
        className={`
          rounded-3xl
          border
          border-white/10
          bg-[#0b0b0b]
          p-8
        `}
      >
        <div
          className={`
            flex
            flex-col
            gap-4
            md:flex-row
            md:items-center
            md:justify-between
          `}
        >

          <div>
            <h3
              className={`
                text-xl
                font-semibold
                text-white
              `}
            >
              Save Changes
            </h3>

            <p
              className={`
                mt-2
                text-zinc-400
              `}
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
            className={`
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
            `}
          >
            {saving
              ? "Updating..."
              : "Update Blog"}
          </button>

        </div>
      </div>

      {/* CONTENT IMAGE ALT TEXT MODAL */}

      {pendingImageFile && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="content-image-alt-title"
            className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#111827] p-6 shadow-2xl"
          >
            <h3
              id="content-image-alt-title"
              className="text-xl font-bold text-white"
            >
              Add Image Alt Text
            </h3>

            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Describe what this image shows. The image will upload only
              after you click the button below.
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="break-all text-sm font-medium text-white">
                {pendingImageFile.name}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                {(pendingImageFile.size / 1024).toFixed(1)} KB
              </p>
            </div>

            <label
              htmlFor="content-image-alt"
              className="mb-2 mt-5 block text-sm font-medium text-zinc-300"
            >
              Image Alt Text *
            </label>

            <input
              id="content-image-alt"
              type="text"
              value={imageAltText}
              onChange={(e) => setImageAltText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && imageAltText.trim() && !uploading) {
                  e.preventDefault();
                  void handleInsertContentImage();
                }
              }}
              placeholder="e.g. Mechanic inspecting a car battery in Melbourne"
              maxLength={250}
              autoFocus
              disabled={uploading}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b0b] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:opacity-60"
            />

            <p className="mt-2 text-xs text-zinc-500">
              Write a natural description of the image, not a list of keywords.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={uploading}
                onClick={handleCancelContentImage}
                className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={uploading || !imageAltText.trim()}
                onClick={handleInsertContentImage}
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {uploading ? "Uploading..." : "Upload & Insert Image"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}