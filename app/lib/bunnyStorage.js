import { randomUUID } from "node:crypto";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

const EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

export async function uploadImageToBunny(file, folder) {
  if (!file || typeof file.arrayBuffer !== "function") {
    throw new Error("A valid image file is required.");
  }

  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error("Only JPG, PNG, WEBP, GIF and AVIF images are allowed.");
  }

  if (file.size <= 0 || file.size > 4 * 1024 * 1024) {
    throw new Error("Image must be smaller than 4 MB.");
  }

  const endpoint = process.env.BUNNY_STORAGE_ENDPOINT?.replace(/\/+$/, "");
  const accessKey = process.env.BUNNY_STORAGE_PASSWORD;
  const cdnBase = process.env.BUNNY_CDN_BASE?.replace(/\/+$/, "");

  if (!endpoint || !accessKey || !cdnBase) {
    throw new Error("Bunny Storage is not configured on the server.");
  }

  const fileName = `${randomUUID()}.${EXTENSIONS[file.type]}`;
  const storagePath = `${folder}/${fileName}`;
  const encodedPath = storagePath.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(`${endpoint}/${encodedPath}`, {
    method: "PUT",
    headers: {
      AccessKey: accessKey,
      "Content-Type": file.type,
    },
    body: Buffer.from(await file.arrayBuffer()),
    cache: "no-store",
  });

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    console.error("Bunny Storage upload failed:", response.status, details);
    throw new Error("Image upload to Bunny Storage failed.");
  }

  return `${cdnBase}/${storagePath}`;
}
