
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require("fs");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("path");

const DIR = path.join(process.cwd(), "cloudinary-inventory");

function parseCsv(content) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;

  for (let i = 0; i < content.length; i++) {
    const char = content[i];

    if (quoted) {
      if (char === '"' && content[i + 1] === '"') {
        value += '"';
        i++;
      } else if (char === '"') {
        quoted = false;
      } else {
        value += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(value);
      value = "";
    } else if (char === "\n") {
      row.push(value);
      rows.push(row);
      row = [];
      value = "";
    } else if (char !== "\r") {
      value += char;
    }
  }

  if (value || row.length) {
    row.push(value);
    rows.push(row);
  }

  const headers = rows.shift()?.map((header, index) =>
    index === 0 ? header.replace(/^\uFEFF/, "") : header
  );

  if (!headers) return [];

  return rows
    .filter((r) => r.length)
    .map((r) =>
      Object.fromEntries(
        headers.map((header, i) => [header, r[i] ?? ""])
      )
    );
}

function getAssetIdentity(urlString) {
  const cleanUrl = String(urlString || "").trim();
  const url = new URL(cleanUrl);

  if (url.hostname !== "res.cloudinary.com") {
    return { error: "Not a Cloudinary URL" };
  }

  const typeMatch = url.pathname.match(
    /\/(image|video|raw)\/upload\//
  );

  if (!typeMatch) {
    return { error: "Unsupported Cloudinary URL format" };
  }

  const resourceType = typeMatch[1];
  const uploadIndex = url.pathname.indexOf("/upload/");

  const parts = url.pathname
    .slice(uploadIndex + "/upload/".length)
    .split("/")
    .filter(Boolean);

  const versionIndex = parts.findIndex((part) =>
    /^v\d+$/.test(part)
  );

  if (versionIndex === -1) {
    return {
      resourceType,
      publicId: null,
      error: "Version segment not found",
    };
  }

  const publicIdWithExtension = decodeURIComponent(
    parts.slice(versionIndex + 1).join("/")
  );

  const publicId = publicIdWithExtension.replace(/\.[^/.]+$/, "");

  return { resourceType, publicId };
}

function extractCloudinaryUrls(value) {
  const text = String(value || "");

  const regex =
    /https?:\/\/res\.cloudinary\.com\/du8kmbwz1\/(?:image|video|raw)\/upload\/[^\s"'<>]+/g;

  const matches = text.match(regex) || [];

  return [
    ...new Set(
      matches.map((url) => url.replace(/[),.;]+$/, ""))
    ),
  ];
}


function loadInventory() {
  const files = [
    "image-inventory.csv",
    "video-inventory.csv",
    "raw-inventory.csv",
  ];

  return files.flatMap((file) => {
    const filePath = path.join(DIR, file);

    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing inventory file: ${file}`);
    }

    return parseCsv(fs.readFileSync(filePath, "utf8"));
  });
}

function main() {
  const referencesPath = path.join(
    DIR,
    "mechanic-db-cloudinary-references.json"
  );

  if (!fs.existsSync(referencesPath)) {
    throw new Error("Mechanic database reference report not found.");
  }

  const references = JSON.parse(
    fs.readFileSync(referencesPath, "utf8")
  );

  const inventory = loadInventory();
  const inventoryMap = new Map();

  for (const asset of inventory) {
    if (!asset.resource_type || !asset.public_id) continue;

    const key = `${asset.resource_type}|${asset.public_id}`;
    inventoryMap.set(key, asset);
  }

  const uniqueReferences = new Map();
  const extractionErrors = [];

  for (const reference of references) {
    const urls = extractCloudinaryUrls(reference.url);

    if (urls.length === 0) {
      extractionErrors.push({
        collection: reference.collection,
        documentId: reference.documentId,
        location: reference.location,
        reason: "No Cloudinary URL found in stored value",
      });
      continue;
    }

    for (const url of urls) {
      let identity;

      try {
        identity = getAssetIdentity(url);
      } catch (error) {
        extractionErrors.push({
          collection: reference.collection,
          documentId: reference.documentId,
          location: reference.location,
          url,
          reason: error.message,
        });
        continue;
      }

      if (!identity.publicId) {
        extractionErrors.push({
          collection: reference.collection,
          documentId: reference.documentId,
          location: reference.location,
          url,
          reason: identity.error || "Public ID missing",
        });
        continue;
      }

      const key = `${identity.resourceType}|${identity.publicId}`;

      if (!uniqueReferences.has(key)) {
        uniqueReferences.set(key, {
          ...identity,
          url,
          references: [],
        });
      }

      uniqueReferences.get(key).references.push({
        collection: reference.collection,
        documentId: reference.documentId,
        location: reference.location,
        url,
      });
    }
  }

  const matched = [];
  const unmatched = [];

  for (const item of uniqueReferences.values()) {
    const key = `${item.resourceType}|${item.publicId}`;
    const asset = inventoryMap.get(key);

    if (asset) {
      matched.push({
        resource_type: item.resourceType,
        public_id: item.publicId,
        bytes: Number(asset.bytes || 0),
        format: asset.format,
        asset_folder: asset.asset_folder,
        secure_url: asset.secure_url,
        referenceCount: item.references.length,
        references: item.references,
      });
    } else {
      unmatched.push(item);
    }
  }

  const uniqueStorageBytes = matched.reduce(
    (sum, asset) => sum + asset.bytes,
    0
  );

  const report = {
    generatedAt: new Date().toISOString(),
    databaseRecordsScanned: references.length,
    uniqueDatabaseAssets: uniqueReferences.size,
    matchedAssets: matched.length,
    unmatchedAssets: unmatched.length,
    extractionErrors: extractionErrors.length,
    matchedStorageBytes: uniqueStorageBytes,
    matchedStorageGiB: Number(
      (uniqueStorageBytes / 1024 ** 3).toFixed(4)
    ),
    matched,
    unmatched,
    extractionErrors,
  };

  fs.writeFileSync(
    path.join(DIR, "mechanic-asset-match-report.json"),
    JSON.stringify(report, null, 2)
  );

  fs.writeFileSync(
    path.join(DIR, "mechanic-matched-assets.json"),
    JSON.stringify(matched, null, 2)
  );

  fs.writeFileSync(
    path.join(DIR, "mechanic-unmatched-assets.json"),
    JSON.stringify(unmatched, null, 2)
  );

  fs.writeFileSync(
    path.join(DIR, "mechanic-extraction-errors.json"),
    JSON.stringify(extractionErrors, null, 2)
  );

  console.log("\nMechanic asset matching complete:");
  console.log("Database records scanned:", references.length);
  console.log("Unique database assets:", uniqueReferences.size);
  console.log("Matched assets:", matched.length);
  console.log("Unmatched assets:", unmatched.length);
  console.log("Extraction errors:", extractionErrors.length);
  console.log(
    "Matched storage (GiB):",
    report.matchedStorageGiB
  );

  console.log("\nReports generated:");
  console.log("- mechanic-asset-match-report.json");
  console.log("- mechanic-matched-assets.json");
  console.log("- mechanic-unmatched-assets.json");
  console.log("- mechanic-extraction-errors.json");
}

try {
  main();
} catch (error) {
  console.error("Matching failed:", error.message);
  process.exitCode = 1;
}
