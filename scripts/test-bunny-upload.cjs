
require("dotenv").config({ path: ".env.local" });

const ASSET = {
  public_id: "mechanic-bookings/fqz7hn393yheu6aeq51z",
  resource_type: "image",
  format: "jpg",
  bytes: 23664,
  secure_url:
    "https://res.cloudinary.com/du8kmbwz1/image/upload/v1795071411/mechanic-bookings/fqz7hn393yheu6aeq51z.jpg",
};

async function main() {
  const endpoint = process.env.BUNNY_STORAGE_ENDPOINT?.replace(/\/+$/, "");
  const password = process.env.BUNNY_STORAGE_PASSWORD;
  const cdn = process.env.BUNNY_CDN_BASE?.replace(/\/+$/, "");

  if (!endpoint || !password || !cdn) {
    throw new Error("Bunny environment variables are missing.");
  }

  // Separate test folder: no collision with existing files.
  const storagePath =
    `_migration-test/images/${ASSET.public_id}.${ASSET.format}`;

  const encodedPath = storagePath
    .split("/")
    .map(encodeURIComponent)
    .join("/");

  console.log("Downloading original from Cloudinary...");

  const download = await fetch(ASSET.secure_url);

  if (!download.ok) {
    throw new Error(`Cloudinary download failed: HTTP ${download.status}`);
  }

  const file = Buffer.from(await download.arrayBuffer());

  if (file.length !== ASSET.bytes) {
    throw new Error(
      `File size mismatch. Expected ${ASSET.bytes}, received ${file.length}`
    );
  }

  console.log(`Downloaded and size verified: ${file.length} bytes`);
  console.log("Uploading test image to Bunny...");

  const upload = await fetch(`${endpoint}/${encodedPath}`, {
    method: "PUT",
    headers: {
      AccessKey: password,
      "Content-Type": "image/jpeg",
    },
    body: file,
  });

  if (!upload.ok) {
    const errorText = await upload.text();
    throw new Error(
      `Bunny upload failed: HTTP ${upload.status} - ${errorText}`
    );
  }

  const cdnUrl = `${cdn}/${encodedPath}`;

  console.log("\nUpload successful!");
  console.log("HTTP status:", upload.status);
  console.log("Storage path:", storagePath);
  console.log("CDN URL:", cdnUrl);

  console.log("\nChecking CDN availability...");

  const check = await fetch(cdnUrl, { method: "HEAD" });

  console.log("CDN HTTP status:", check.status);

  if (!check.ok) {
    console.log(
      "Upload succeeded, but CDN is not serving the file yet. Check Pull Zone origin/configuration before proceeding."
    );
    return;
  }

  console.log("CDN verification successful!");
}

main().catch((error) => {
  console.error("\nTEST FAILED:", error.message);
  process.exitCode = 1;
});
