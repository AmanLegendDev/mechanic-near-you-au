import cloudinary from "../../lib/cloudinary";
export async function POST(req) {
  try {
    console.time("Cloudinary Upload");
    const data = await req.formData();

    const file = data.get("file");

    if (!file) {
      return Response.json(
        {
          success: false,
          message: "No file uploaded",
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);

    const uploadResult = await new Promise(
      (resolve, reject) => {
      cloudinary.uploader.upload_stream(
  {
    folder: "mechanic-bookings",
    resource_type:
  file.type.startsWith("video")
    ? "video"
    : "image",
  },
  
            (error, result) => {
              if (error) {
                reject(error);
              } else {
                resolve(result);
              }
            }
          )
          .end(buffer);
      }
    );
    console.timeEnd("Cloudinary Upload");
    console.log(file.type);
console.log(file.size);

    return Response.json({
      success: true,
      url: uploadResult.secure_url,
    });
  } catch (error) {
    console.log(error);

    return Response.json(
      {
        success: false,
        message: "Upload failed",
      },
      { status: 500 }
    );
  }
}