
require("dotenv").config({ path: ".env.local" });

const fs = require("fs");
const path = require("path");

const REPORT_FILE =
  "cloudinary-inventory/mechanic-asset-match-report.json";

const MAPPING_FILE =
  "cloudinary-inventory/mechanic-bunny-upload-mapping.json";

const PREFIX = "mechanic-cloudinary-migration";

const MIME_TYPES = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
  svg: "image/svg+xml",
  mov: "video/quicktime",
  mp4: "video/mp4",
  pdf: "application/pdf",
};

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

function saveMapping(mapping) {
  const tempFile = `${MAPPING_FILE}.tmp`;

  fs.writeFileSync(tempFile, JSON.stringify(mapping, null, 2));
  fs.renameSync(tempFile, MAPPING_FILE);
}

async function requestWithRetry(url, options, attempts = 3) {
  let lastError;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(90000),
      });

      if (response.ok) return response;

      const message = await response.text();

      lastError = new Error(
        `HTTP ${response.status}: ${message.slice(0, 300)}`
      );

      if (
        response.status !== 429 &&
        response.status < 500
      ) {
        throw lastError;
      }
    } catch (error) {
      lastError = error;

      if (
        error.message.startsWith("HTTP 4") &&
        !error.message.startsWith("HTTP 429")
      ) {
        throw error;
      }
    }

    if (attempt < attempts) {
      console.log(`Retry ${attempt}/${attempts}...`);
      await sleep(attempt * 2000);
    }
  }

  throw lastError;
}

function encodePath(value) {
  return value
    .split("/")
    .map(encodeURIComponent)
    .join("/");
}

async function main() {
  const endpoint = process.env.BUNNY_STORAGE_ENDPOINT?.replace(/\/+$/, "");
  const password = process.env.BUNNY_STORAGE_PASSWORD;
  const cdn = process.env.BUNNY_CDN_BASE?.replace(/\/+$/, "");

  if (!endpoint || !password || !cdn) {
    throw new Error("Bunny environment variables missing.");
  }

  if (!fs.existsSync(REPORT_FILE)) {
    throw new Error(`Asset report not found: ${REPORT_FILE}`);
  }

  const report = JSON.parse(fs.readFileSync(REPORT_FILE, "utf8"));
  const assets = report.matched;

  if (!Array.isArray(assets) || assets.length !== 739) {
    throw new Error(
      `Expected 739 matched assets. Found: ${assets?.length}`
    );
  }

  const dryRun = process.argv.includes("--dry-run");

  let mapping = {
    project: "mechanic-near-you",
    prefix: PREFIX,
    startedAt: new Date().toISOString(),
    assets: {},
  };

  if (fs.existsSync(MAPPING_FILE)) {
    mapping = JSON.parse(fs.readFileSync(MAPPING_FILE, "utf8"));
    mapping.assets ||= {};
    console.log("Existing mapping loaded. Resuming safely.");
  }

  const totalBytes = assets.reduce(
    (sum, asset) => sum + asset.bytes,
    0
  );

  console.log("\nMechanic → Bunny migration");
  console.log("Assets:", assets.length);
  console.log("Total bytes:", totalBytes);
  console.log("Total GiB:", (totalBytes / 1024 ** 3).toFixed(4));
  console.log("Mode:", dryRun ? "DRY RUN" : "LIVE UPLOAD");

  if (dryRun) {
    console.log("\nDry run complete. No files uploaded.");
    return;
  }

  let uploaded = 0;
  let skipped = 0;
  let failed = 0;
  let verified = 0;

  for (let index = 0; index < assets.length; index++) {
    const asset = assets[index];

    const key = `${asset.resource_type}:${asset.public_id}:${asset.format}`;
    const existing = mapping.assets[key];

    const folder =
      asset.resource_type === "image"
        ? "images"
        : asset.resource_type === "video"
          ? "videos"
          : "raw";

    const storagePath =
      `${PREFIX}/${folder}/${asset.public_id}.${asset.format}`;

    const encodedPath = encodePath(storagePath);
    const cdnUrl = `${cdn}/${encodedPath}`;

    console.log(
      `\n[${index + 1}/${assets.length}] ${asset.public_id}.${asset.format}`
    );

    try {
      if (existing?.uploaded && existing?.cdnVerified) {
        skipped++;
        verified++;
        console.log("Already uploaded and verified. Skipping.");
        continue;
      }

      if (!asset.secure_url || !asset.bytes || !asset.format) {
        throw new Error("Missing source URL, byte size or format.");
      }

      const mimeType =
        MIME_TYPES[asset.format.toLowerCase()] ||
        "application/octet-stream";

      if (existing?.uploaded) {
        console.log("Upload already recorded. Rechecking CDN...");
      } else {
        console.log("Downloading Cloudinary original...");

        const download = await requestWithRetry(
          asset.secure_url,
          {},
          3
        );

        const buffer = Buffer.from(await download.arrayBuffer());

        if (buffer.length !== asset.bytes) {
          throw new Error(
            `Size mismatch: expected ${asset.bytes}, received ${buffer.length}`
          );
        }

        console.log(`Original verified: ${buffer.length} bytes`);
        console.log("Uploading to Bunny...");

        const upload = await requestWithRetry(
          `${endpoint}/${encodedPath}`,
          {
            method: "PUT",
            headers: {
              AccessKey: password,
              "Content-Type": mimeType,
            },
            body: buffer,
          },
          3
        );

        if (upload.status !== 201) {
          throw new Error(
            `Unexpected Bunny upload status: ${upload.status}`
          );
        }

        uploaded++;

        mapping.assets[key] = {
          public_id: asset.public_id,
          resource_type: asset.resource_type,
          format: asset.format,
          bytes: asset.bytes,
          cloudinary_url: asset.secure_url,
          bunny_storage_path: storagePath,
          bunny_cdn_url: cdnUrl,
          references: asset.references || [],
          uploaded: true,
          upload_status: upload.status,
          cdnVerified: false,
          uploadedAt: new Date().toISOString(),
        };

        saveMapping(mapping);
        console.log("Bunny upload successful: HTTP 201");
      }

      console.log("Verifying CDN...");

      const check = await requestWithRetry(
        cdnUrl,
        { method: "HEAD" },
        3
      );

      if (!check.ok) {
        throw new Error(`CDN verification failed: HTTP ${check.status}`);
      }

      const contentLength = check.headers.get("content-length");

      if (
        contentLength &&
        Number(contentLength) !== asset.bytes
      ) {
        throw new Error(
          `CDN size mismatch: expected ${asset.bytes}, received ${contentLength}`
        );
      }

      mapping.assets[key] = {
        ...mapping.assets[key],
        cdnVerified: true,
        cdn_status: check.status,
        verifiedAt: new Date().toISOString(),
      };

      verified++;
      saveMapping(mapping);

      console.log("CDN verified: HTTP", check.status);
    } catch (error) {
      failed++;

      mapping.assets[key] = {
        ...(mapping.assets[key] || {}),
        public_id: asset.public_id,
        resource_type: asset.resource_type,
        format: asset.format,
        bytes: asset.bytes,
        cloudinary_url: asset.secure_url,
        bunny_storage_path: storagePath,
        bunny_cdn_url: cdnUrl,
        uploaded: mapping.assets[key]?.uploaded || false,
        cdnVerified: false,
        lastError: error.message,
        failedAt: new Date().toISOString(),
      };

      saveMapping(mapping);

      console.error("FAILED:", error.message);
    }

    console.log(
      `Progress: uploaded=${uploaded}, skipped=${skipped}, verified=${verified}, failed=${failed}`
    );

    await sleep(150);
  }

  mapping.completedAt = new Date().toISOString();
  mapping.summary = {
    total: assets.length,
    uploadedThisRun: uploaded,
    skipped,
    verified,
    failed,
    totalBytes,
  };

  saveMapping(mapping);

  console.log("\n========== MIGRATION SUMMARY ==========");
  console.log(mapping.summary);
  console.log("Mapping saved:", MAPPING_FILE);
  console.log("========================================");
}

main().catch((error) => {
  console.error("\nMIGRATION STOPPED:", error.message);
  process.exitCode = 1;
});
