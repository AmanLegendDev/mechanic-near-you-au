
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config({ path: ".env.local" });

const OUTPUT_DIR = path.join(process.cwd(), "cloudinary-inventory");

const MAPPING_FILE = path.join(
  OUTPUT_DIR,
  "mechanic-bunny-upload-mapping.json"
);

const URL_REGEX =
  /https?:\/\/res\.cloudinary\.com\/du8kmbwz1\/(?:image|video|raw)\/upload\/[^\s"'<>]+/g;

function extractUrls(value) {
  if (typeof value !== "string") return [];

  return [
    ...new Set(
      (value.match(URL_REGEX) || []).map((url) =>
        url.replace(/[),.;]+$/, "")
      )
    )
  ];
}

function scanValue(value, location, results) {
  if (typeof value === "string") {
    const urls = extractUrls(value);

    for (const url of urls) {
      results.push({ location, url });
    }

    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) =>
      scanValue(item, `${location}[${index}]`, results)
    );
    return;
  }

  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      scanValue(child, `${location}.${key}`, results);
    }
  }
}

async function main() {
  const uri = process.env.MONGODB_URI;

  if (!uri) throw new Error("MONGODB_URI missing.");

  if (!fs.existsSync(MAPPING_FILE)) {
    throw new Error("Bunny mapping file not found.");
  }

  const mapping = JSON.parse(
    fs.readFileSync(MAPPING_FILE, "utf8")
  );

  const assets = Object.values(mapping.assets || {});

  const urlMap = new Map(
    assets.map((asset) => [
      asset.cloudinary_url,
      asset
    ])
  );

  if (assets.length !== 739) {
    throw new Error(`Expected 739 assets, found ${assets.length}`);
  }

  if (assets.some((asset) => !asset.cdnVerified)) {
    throw new Error("Some Bunny assets are not CDN verified.");
  }

  await mongoose.connect(uri);

  console.log("Connected to MongoDB.");
  console.log("READ-ONLY MODE: no database changes.");

  const db = mongoose.connection.db;
  const collections = await db.listCollections().toArray();

  const results = [];
  const unmatched = [];
  const collectionSummary = [];

  let totalOccurrences = 0;

  for (const info of collections) {
    const collection = db.collection(info.name);
    const cursor = collection.find({});

    let documents = 0;
    let references = 0;

    for await (const document of cursor) {
      documents++;

      const found = [];
      scanValue(document, "root", found);

      for (const item of found) {
        totalOccurrences++;

        const asset = urlMap.get(item.url);

        const record = {
          collection: info.name,
          documentId: String(document._id),
          location: item.location,
          cloudinaryUrl: item.url,
          bunnyUrl: asset?.bunny_cdn_url || null,
          matched: Boolean(asset?.cdnVerified)
        };

        results.push(record);
        references++;

        if (!record.matched) unmatched.push(record);
      }
    }

    collectionSummary.push({
      collection: info.name,
      documentsScanned: documents,
      cloudinaryReferences: references
    });

    console.log(
      `${info.name}: ${documents} documents, ${references} Cloudinary references`
    );
  }

  const uniqueUrls = new Set(results.map((item) => item.cloudinaryUrl));

  const report = {
    mode: "READ_ONLY",
    generatedAt: new Date().toISOString(),
    database: "mechanic-near-you",
    totalAssetsInMapping: assets.length,
    totalReferences: totalOccurrences,
    uniqueCloudinaryUrls: uniqueUrls.size,
    matchedReferences: results.filter((item) => item.matched).length,
    unmatchedReferences: unmatched.length,
    collectionSummary,
    unmatched,
    references: results
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, "mechanic-bunny-db-dry-run.json"),
    JSON.stringify(report, null, 2)
  );

  console.log("\n========== READ-ONLY AUDIT ==========");
  console.log({
    totalAssetsInMapping: assets.length,
    totalReferences: totalOccurrences,
    uniqueCloudinaryUrls: uniqueUrls.size,
    matchedReferences: report.matchedReferences,
    unmatchedReferences: unmatched.length
  });
  console.log("Report: cloudinary-inventory/mechanic-bunny-db-dry-run.json");
  console.log("No MongoDB documents were modified.");

  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error("Dry run failed:", error.message);

  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }

  process.exitCode = 1;
});
