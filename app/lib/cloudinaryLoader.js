/*
 * next/image loader.
 *
 * Cloudinary images get resized and converted to WebP/AVIF by Cloudinary
 * itself (f_auto, q_auto, w_<width>), so phones download a small image
 * instead of the full-size upload. Other images (files in /public) are
 * served as they are.
 */
export default function cloudinaryLoader({ src, width, quality }) {
  if (typeof src === "string" && src.includes("res.cloudinary.com") && src.includes("/upload/")) {
    const params = ["f_auto", `q_${quality || "auto"}`, "c_limit", `w_${width}`].join(",");

    return src.replace("/upload/", `/upload/${params}/`);
  }

  // Local or other images: unchanged (width param keeps Next.js happy)
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}

/*
 * Same transformation for plain <img> tags inside blog HTML.
 */
export function optimiseCloudinaryUrl(src, width = 1200) {
  if (typeof src === "string" && src.includes("res.cloudinary.com") && src.includes("/upload/") && !/\/upload\/[^/]*f_auto/.test(src)) {
    return src.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);
  }

  return src;
}
