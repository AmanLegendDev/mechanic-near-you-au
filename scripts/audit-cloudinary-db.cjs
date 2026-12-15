
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require("fs");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("path");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const mongoose = require("mongoose");
// eslint-disable-next-line @typescript-eslint/no-require-imports
require("dotenv").config({ path: ".env.local" });

const OUTPUT_DIR = path.join(process.cwd(), "cloudinary-inventory");

function findCloudinaryUrls(value, results = [], location = "root") {
  if (typeof value === "string") {
    if (value.includes("res.cloudinary.com/")) {
      results.push({
        location,
        url: value,
      });
    }
    return results;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) =>
      findCloudinaryUrls(item, results, `${location}[${index}]`)
    );
    return results;
  }

  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      findCloudinaryUrls(child, results, `${location}.${key}`);
    }
  }

  return results;
}

async function main() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI missing from .env.local");
  }

  await mongoose.connect(uri);

  console.log("Connected to MongoDB.");

  const db = mongoose.connection.db;
  const collections = await db.listCollections().toArray();

  const report = [];
  const collectionSummary = [];

  for (const collectionInfo of collections) {
    const collection = db.collection(collectionInfo.name);

    const documents = await collection.find({}).toArray();

    let collectionUrls = 0;

    for (const document of documents) {
      const found = findCloudinaryUrls(document);

      for (const item of found) {
        report.push({
          collection: collectionInfo.name,
          documentId: String(document._id),
          location: item.location,
          url: item.url,
        });
      }

      collectionUrls += found.length;
    }

    collectionSummary.push({
      collection: collectionInfo.name,
      documents: documents.length,
      cloudinaryUrlReferences: collectionUrls,
    });

    console.log(
      `${collectionInfo.name}: ${documents.length} documents, ${collectionUrls} Cloudinary references`
    );
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  fs.writeFileSync(
    path.join(OUTPUT_DIR, "mechanic-db-cloudinary-references.json"),
    JSON.stringify(report, null, 2),
    "utf8"
  );

  fs.writeFileSync(
    path.join(OUTPUT_DIR, "mechanic-db-collection-summary.json"),
    JSON.stringify(collectionSummary, null, 2),
    "utf8"
  );

  console.log("\nAudit complete.");
  console.log("Total Cloudinary URL references:", report.length);
  console.log("Collections scanned:", collections.length);

  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error("Audit failed:", error.message);

  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }

  process.exitCode = 1;
});
