
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require("fs");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("path");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { v2: cloudinary } = require("cloudinary");

// eslint-disable-next-line @typescript-eslint/no-require-imports
require("dotenv").config({ path: ".env.local" });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const OUTPUT_DIR = path.join(process.cwd(), "cloudinary-inventory");

async function fetchAll(resourceType) {
  const assets = [];
  let nextCursor;

  do {
    const response = await cloudinary.api.resources({
      resource_type: resourceType,
      type: "upload",
      max_results: 500,
      ...(nextCursor ? { next_cursor: nextCursor } : {}),
    });

    assets.push(...response.resources);
    nextCursor = response.next_cursor;

    console.log(`${resourceType}: fetched ${assets.length} assets`);
  } while (nextCursor);

  return assets;
}

function toCsv(assets) {
  const columns = [
    "public_id",
    "asset_id",
    "asset_folder",
    "folder",
    "filename",
    "display_name",
    "resource_type",
    "format",
    "bytes",
    "width",
    "height",
    "tags",
    "context",
    "secure_url",
    "created_at",
  ];

  const escape = (value) => {
    const normalized =
      value && typeof value === "object"
        ? JSON.stringify(value)
        : String(value ?? "");

    return `"${normalized.replace(/"/g, '""')}"`;
  };

  return [
    columns.join(","),
    ...assets.map((asset) =>
      columns.map((key) => escape(asset[key])).join(",")
    ),
  ].join("\n");
}

async function main() {
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    throw new Error("Cloudinary environment variables are missing.");
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const allAssets = [];

  for (const type of ["image", "video", "raw"]) {
    const assets = await fetchAll(type);
    allAssets.push(...assets);

    fs.writeFileSync(
      path.join(OUTPUT_DIR, `${type}-inventory.csv`),
      toCsv(assets),
      "utf8"
    );
  }

  // Group assets by Cloudinary folder.
  const folderMap = new Map();

  for (const asset of allAssets) {
    const folder =
      asset.asset_folder || asset.folder || "(root / unspecified)";

    if (!folderMap.has(folder)) {
      folderMap.set(folder, {
        folder,
        images: 0,
        videos: 0,
        raw: 0,
        totalAssets: 0,
        totalBytes: 0,
      });
    }

    const entry = folderMap.get(folder);

    entry.totalAssets++;
    entry.totalBytes += Number(asset.bytes || 0);

    if (asset.resource_type === "image") entry.images++;
    if (asset.resource_type === "video") entry.videos++;
    if (asset.resource_type === "raw") entry.raw++;
  }

  const folderSummary = [...folderMap.values()].sort(
    (a, b) => b.totalBytes - a.totalBytes
  );

  const folderCsv = [
    "folder,images,videos,raw,totalAssets,totalBytes",
    ...folderSummary.map((item) =>
      [
        `"${item.folder.replace(/"/g, '""')}"`,
        item.images,
        item.videos,
        item.raw,
        item.totalAssets,
        item.totalBytes,
      ].join(",")
    ),
  ].join("\n");

  fs.writeFileSync(
    path.join(OUTPUT_DIR, "folder-summary.csv"),
    folderCsv,
    "utf8"
  );

  // Separate root assets for ownership investigation.
  const rootAssets = allAssets.filter(
    (asset) => !asset.asset_folder && !asset.folder
  );

  fs.writeFileSync(
    path.join(OUTPUT_DIR, "root-assets.csv"),
    toCsv(rootAssets),
    "utf8"
  );

  const summary = {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    totalAssets: allAssets.length,
    totalBytes: allAssets.reduce(
      (sum, asset) => sum + Number(asset.bytes || 0),
      0
    ),
    resourceCounts: {
      image: allAssets.filter((a) => a.resource_type === "image").length,
      video: allAssets.filter((a) => a.resource_type === "video").length,
      raw: allAssets.filter((a) => a.resource_type === "raw").length,
    },
    rootAssets: rootAssets.length,
    folderCount: folderSummary.length,
    generatedAt: new Date().toISOString(),
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, "summary.json"),
    JSON.stringify(summary, null, 2),
    "utf8"
  );

  console.log("\nInventory complete:");
  console.log(JSON.stringify(summary, null, 2));

  console.log("\nGenerated files:");
  console.log("- image-inventory.csv");
  console.log("- video-inventory.csv");
  console.log("- raw-inventory.csv");
  console.log("- folder-summary.csv");
  console.log("- root-assets.csv");
  console.log("- summary.json");
}

main().catch((error) => {
  console.error("Inventory failed:", error.message);
  process.exitCode = 1;
});
