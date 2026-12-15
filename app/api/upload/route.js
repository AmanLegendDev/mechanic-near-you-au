import { uploadImageToBunny } from "@/app/lib/bunnyStorage";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = 4 * 1024 * 1024;

export async function POST(req) {
  try {
    const contentLength = Number(req.headers.get("content-length") || 0);
    if (contentLength > MAX_REQUEST_BYTES + 64 * 1024) {
      return Response.json(
        { success: false, message: "Image must be smaller than 4 MB." },
        { status: 413 }
      );
    }

    const data = await req.formData();
    const file = data.get("file");

    if (!file || typeof file.arrayBuffer !== "function") {
      return Response.json(
        { success: false, message: "No file uploaded." },
        { status: 400 }
      );
    }

    const url = await uploadImageToBunny(file, "admin");
    return Response.json({ success: true, url });
  } catch (error) {
    console.error("Admin Bunny upload error:", error);
    return Response.json(
      { success: false, message: error?.message || "Upload failed." },
      { status: 500 }
    );
  }
}
