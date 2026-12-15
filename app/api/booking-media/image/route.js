import { uploadImageToBunny } from "@/app/lib/bunnyStorage";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const origin = req.headers.get("origin");
    const requestOrigin = new URL(req.url).origin;

    if (origin && origin !== requestOrigin) {
      return Response.json({ error: "Invalid upload origin." }, { status: 403 });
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
