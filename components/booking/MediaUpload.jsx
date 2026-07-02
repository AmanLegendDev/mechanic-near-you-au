"use client";

import { useRef, useState } from "react";

export default function MediaUpload({formData,
  setFormData,}){
const imageInputRef = useRef(null);

const videoInputRef = useRef(null);

const [imageError, setImageError] =
  useState("");

const [videoError, setVideoError] =
  useState("");

const [uploadingImages, setUploadingImages] =
  useState(false);

const [uploadingVideo, setUploadingVideo] =
  useState(false);

 const handleImages = async (e) => {
  const files = Array.from(e.target.files);

  if (files.length === 0) return;

  setImageError("");

  if ((formData.images?.length || 0) + files.length > 5) {
    setImageError("Maximum 5 images allowed.");
    return;
  }

  const allowed = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
  ];

  for (const file of files) {
    if (!allowed.includes(file.type)) {
      setImageError("Only JPG, PNG and WEBP allowed.");
      return;
    }
  }

  try {
    setUploadingImages(true);

  const uploadedUrls = await Promise.all(
  files.map(uploadFile)
);
    setFormData({
      ...formData,
      images: [
        ...(formData.images || []),
        ...uploadedUrls,
      ],
    });
  } catch (error) {
    console.error(error);

    setImageError("Image upload failed.");
  } finally {
    setUploadingImages(false);
  }
};
const handleVideo = async (e) => {
  const file = e.target.files[0];

  if (!file) return;

  setVideoError("");

  const allowed = [
    "video/mp4",
    "video/webm",
    "video/quicktime",
  ];

  if (!allowed.includes(file.type)) {
    setVideoError("Invalid video format.");
    return;
  }
const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100MB
if (file.size > MAX_VIDEO_SIZE) {
  setVideoError(
    "Video is larger than 100MB. Please upload a smaller video."
  );

  if (videoInputRef.current) {
    videoInputRef.current.value = "";
  }

  return;
}

  try {
    setUploadingVideo(true);

    const url = await uploadFile(file);

    setFormData({
      ...formData,
      video: url,
    });
  } catch (error) {
    console.error(error);

    setVideoError("Video upload failed.");
  } finally {
    setUploadingVideo(false);
  }
};
const removeImage = (index) => {
 const updated = [...(formData.images || [])];

  updated.splice(index, 1);

  setFormData({
    ...formData,

    images: updated,
  });
};

const removeVideo = () => {
  setFormData({
    ...formData,

    video: null,
  });
};

const uploadFile = async (file) => {
  const data = new FormData();

  data.append("file", file);

  data.append(
    "upload_preset",
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
  );

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/auto/upload`,
    {
      method: "POST",
      body: data,
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error?.message || "Upload failed"
    );
  }

  return result.secure_url;
};

 return (
<div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">

<h3 className="text-lg font-semibold text-white">
Vehicle Photos & Video
</h3>

<p className="mt-2 text-sm text-slate-400">
Upload photos or a short video to help our mechanic understand the issue before arriving.
</p>

{/* Image Upload */}

<div className="mt-8">

<h4 className="mb-3 font-medium text-white">
{uploadingImages ? "Uploading..." : "📷 Select Images"}
</h4>

<input
ref={imageInputRef}
type="file"
multiple
accept="image/*"
className="hidden"
onChange={handleImages}
/>

<button
type="button"
onClick={() => imageInputRef.current.click()}
className="w-full rounded-2xl border border-dashed border-blue-500 bg-blue-500/10 p-6 transition hover:bg-blue-500/20"
>

<div className="text-lg font-semibold">
📷 Select Images
</div>

<p className="mt-2 text-sm text-slate-400">
Maximum 5 Images
</p>

</button>

{imageError && (

<p className="mt-3 text-sm text-red-400">

{imageError}

</p>

)}

</div>
{formData.images?.length > 0 && (

<div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">

{formData.images.map((image,index)=>(

<div
key={index}
className="relative overflow-hidden rounded-2xl border border-white/10"
>

<img
src={image}
alt=""
className="h-36 w-full object-cover"
/>

<button
type="button"
onClick={()=>removeImage(index)}
className="absolute right-2 top-2 rounded-full bg-red-500 px-2 py-1 text-xs text-white"
>

✕

</button>

</div>

))}

</div>

)}
{/* Video Upload */}

<div className="mt-10">

  <h4 className="mb-3 font-medium text-white">
    {uploadingVideo ? "Uploading..." : "🎥 Select Video"}
  </h4>

  <input
    ref={videoInputRef}
    type="file"
    accept="video/mp4,video/webm,video/quicktime"
    className="hidden"
    onChange={handleVideo}
  />

  <button
  disabled={uploadingVideo}
    type="button"
    onClick={() => videoInputRef.current.click()}
    className=" w-full rounded-2xl border border-dashed border-blue-500 bg-blue-500/10 p-6 transition hover:bg-blue-500/20"
  >
    <div className="text-lg font-semibold">
      🎥 Select Video
    </div>

    <p className="mt-2 text-sm text-slate-400">
   Supported: MP4, MOV, WEBM

Maximum Size: 100MB
    </p>
  </button>

  {videoError && (
    <p className="mt-3 text-sm text-red-400">
      {videoError}
    </p>
  )}

</div>
{formData.video && (

<div className="mt-6">

<div className="relative overflow-hidden rounded-2xl border border-white/10">

<video
controls
preload="metadata"
className="w-full rounded-2xl"
>
<source
src={formData.video}
/>
</video>

<button
type="button"
onClick={removeVideo}
className="absolute right-3 top-3 rounded-full bg-red-500 px-3 py-1 text-sm text-white"
>

Remove

</button>

</div>

</div>

)}</div>
);
  }