import { uploadImageToBunny } from "@/app/lib/bunnyStorage";

export const runtime = "nodejs";

const recentUploads = new Map();

function allowImageUpload(req) {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const entry = recentUploads.get(ip);

  if (!entry || now - entry.startedAt > 10 * 60 * 1000) {
    recentUploads.set(ip, { startedAt: now, count: 1 });
    return true;
  }

  if (entry.count >= 10) return false;
  entry.count += 1;
  return true;
}

export async function POST(req) {
  try {
    const origin = req.headers.get("origin");
    const requestOrigin = new URL(req.url).origin;

    if (origin && origin !== requestOrigin) {
      return Response.json({ error: "Invalid upload origin." }, { status: 403 });
    }

    if (!allowImageUpload(req)) {
      return Response.json({ error: "Too many image uploads. Please wait and try again." }, { status: 429 });
    }

    const contentLength = Number(req.headers.get("content-length") || 0);
    if (contentLength > 4 * 1024 * 1024 + 64 * 1024) {
      return Response.json({ error: "Image must be smaller than 4 MB." }, { status: 413 });
    }

    const data = await req.formData();
    const file = data.get("file");

    if (!file || typeof file.arrayBuffer !== "function") {
      return Response.json({ error: "No image was provided." }, { status: 400 });
    }

    const url = await uploadImageToBunny(file, "bookings/images");
    return Response.json({ success: true, url });
  } catch (error) {
    console.error("Booking image upload error:", error);
    return Response.json(
      { error: error?.message || "Image upload failed." },
      { status: 500 }
    );
  }
}
