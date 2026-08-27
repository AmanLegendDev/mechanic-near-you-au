"use client";

import { useRef, useState } from "react";

const CLOUDINARY_CLOUD_NAME = "du8kmbwz1";
const UPLOAD_PRESET = "mechanic-bookings";

const MAX_IMAGES = 5;
const MAX_VIDEO_SIZE = 100 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const ALLOWED_VIDEO_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
];

export default function MediaUpload({ formData, setFormData }) {
  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const [imageError, setImageError] = useState("");
  const [videoError, setVideoError] = useState("");

  const [uploadingImages, setUploadingImages] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);

  const images = formData?.images || [];
  const video = formData?.video || "";

  const uploadFile = async (file, type) => {
    const data = new FormData();

    data.append("file", file);
    data.append("upload_preset", UPLOAD_PRESET);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${type}/upload`,
      {
        method: "POST",
        body: data,
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result?.error?.message || "Upload failed"
      );
    }

    if (!result?.secure_url) {
      throw new Error("Upload completed but no URL was returned.");
    }

    return result.secure_url;
  };

  const handleImages = async (e) => {
    const files = Array.from(e.target.files || []);

    if (!files.length) {
      return;
    }

    setImageError("");

    const currentImages = formData?.images || [];

    if (currentImages.length + files.length > MAX_IMAGES) {
      setImageError(
        `Maximum ${MAX_IMAGES} images allowed.`
      );

      e.target.value = "";
      return;
    }

    const invalidFile = files.find(
      (file) => !ALLOWED_IMAGE_TYPES.includes(file.type)
    );

    if (invalidFile) {
      setImageError(
        "Only JPG, PNG and WEBP images are allowed."
      );

      e.target.value = "";
      return;
    }

    try {
      setUploadingImages(true);

      const uploadedUrls = await Promise.all(
        files.map((file) => uploadFile(file, "image"))
      );

      setFormData((previous) => ({
        ...previous,
        images: [
          ...(previous.images || []),
          ...uploadedUrls,
        ],
      }));
    } catch (error) {
      console.error("Image upload error:", error);

      setImageError(
        error?.message ||
          "Image upload failed. Please try again."
      );
    } finally {
      setUploadingImages(false);

      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }
    }
  };

  const handleVideo = async (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    setVideoError("");

    if (!ALLOWED_VIDEO_TYPES.includes(file.type)) {
      setVideoError(
        "Invalid video format. Please upload MP4, MOV or WEBM."
      );

      e.target.value = "";
      return;
    }

    if (file.size > MAX_VIDEO_SIZE) {
      setVideoError(
        "Video is larger than 100MB. Please upload a smaller video."
      );

      e.target.value = "";
      return;
    }

    try {
      setUploadingVideo(true);

      const uploadedUrl = await uploadFile(
        file,
        "video"
      );

      setFormData((previous) => ({
        ...previous,
        video: uploadedUrl,
      }));
    } catch (error) {
      console.error("Video upload error:", error);

      setVideoError(
        error?.message ||
          "Video upload failed. Please try again."
      );
    } finally {
      setUploadingVideo(false);

      if (videoInputRef.current) {
        videoInputRef.current.value = "";
      }
    }
  };

  const removeImage = (index) => {
    setFormData((previous) => ({
      ...previous,
      images: (previous.images || []).filter(
        (_, imageIndex) => imageIndex !== index
      ),
    }));
  };

  const removeVideo = () => {
    setFormData((previous) => ({
      ...previous,
      video: null,
    }));

    setVideoError("");

    if (videoInputRef.current) {
      videoInputRef.current.value = "";
    }
  };

  return (
    <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      {/* Header */}

      <div>
        <h3 className="text-lg font-semibold text-white">
          Vehicle Photos & Video
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          Upload photos or a short video to help our
          mechanic understand the issue before arriving.
        </p>
      </div>

      {/* Images */}

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h4 className="font-medium text-white">
            {uploadingImages
              ? "Uploading images..."
              : "📷 Vehicle Photos"}
          </h4>

          <span className="text-xs text-slate-500">
            {images.length}/{MAX_IMAGES}
          </span>
        </div>

        <input
          ref={imageInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={handleImages}
          disabled={
            uploadingImages || uploadingVideo
          }
        />

        <button
          type="button"
          disabled={
            uploadingImages ||
            uploadingVideo ||
            images.length >= MAX_IMAGES
          }
          onClick={() =>
            imageInputRef.current?.click()
          }
          className={`w-full rounded-2xl border border-dashed p-6 text-center transition-all ${
            uploadingImages ||
            uploadingVideo ||
            images.length >= MAX_IMAGES
              ? "cursor-not-allowed border-white/10 bg-white/[0.02] opacity-50"
              : "border-blue-500/50 bg-blue-500/10 hover:border-blue-400 hover:bg-blue-500/20"
          }`}
        >
          <div className="text-lg font-semibold text-white">
            {uploadingImages
              ? "Uploading..."
              : images.length >= MAX_IMAGES
              ? "Maximum Images Uploaded"
              : "📷 Select Images"}
          </div>

          <p className="mt-2 text-sm text-slate-400">
            JPG, PNG or WEBP • Maximum 5 images
          </p>
        </button>

        {imageError && (
          <p
            role="alert"
            className="mt-3 text-sm font-medium text-red-400"
          >
            {imageError}
          </p>
        )}
      </div>

      {/* Image Preview */}

      {images.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={`${image}-${index}`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111827]"
            >
              <img
                src={image}
                alt={`Vehicle photo ${index + 1}`}
                className="h-36 w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <button
                type="button"
                aria-label={`Remove vehicle photo ${
                  index + 1
                }`}
                onClick={() => removeImage(index)}
                disabled={uploadingImages}
                className="absolute right-2 top-2 rounded-full bg-red-500/90 px-2.5 py-1 text-xs font-semibold text-white shadow-lg transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Video */}

      <div className="mt-10">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h4 className="font-medium text-white">
            {uploadingVideo
              ? "Uploading video..."
              : "🎥 Vehicle Video"}
          </h4>

          {video && (
            <span className="text-xs text-emerald-400">
              Video uploaded
            </span>
          )}
        </div>

        <input
          ref={videoInputRef}
          type="file"
          accept="video/mp4,video/webm,video/quicktime"
          className="hidden"
          onChange={handleVideo}
          disabled={
            uploadingVideo || uploadingImages
          }
        />

        <button
          type="button"
          disabled={
            uploadingVideo || uploadingImages
          }
          onClick={() =>
            videoInputRef.current?.click()
          }
          className={`w-full rounded-2xl border border-dashed p-6 text-center transition-all ${
            uploadingVideo || uploadingImages
              ? "cursor-not-allowed border-white/10 bg-white/[0.02] opacity-50"
              : "border-blue-500/50 bg-blue-500/10 hover:border-blue-400 hover:bg-blue-500/20"
          }`}
        >
          <div className="text-lg font-semibold text-white">
            {uploadingVideo
              ? "Uploading..."
              : video
              ? "🎥 Replace Video"
              : "🎥 Select Video"}
          </div>

          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-400">
            MP4, MOV or WEBM{"\n"}
            Maximum size: 100MB
          </p>
        </button>

        {videoError && (
          <p
            role="alert"
            className="mt-3 text-sm font-medium text-red-400"
          >
            {videoError}
          </p>
        )}
      </div>

      {/* Video Preview */}

      {video && (
        <div className="mt-6">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black">
            <video
              controls
              preload="metadata"
              playsInline
              className="max-h-[420px] w-full rounded-2xl object-contain"
            >
              <source src={video} />
              Your browser does not support video playback.
            </video>

            <button
              type="button"
              onClick={removeVideo}
              disabled={uploadingVideo}
              className="absolute right-3 top-3 rounded-full bg-red-500/90 px-3 py-1.5 text-sm font-medium text-white shadow-lg transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Remove
            </button>
          </div>
        </div>
      )}
    </div>
  );
}