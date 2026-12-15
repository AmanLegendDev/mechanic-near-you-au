
require("dotenv").config({ path: ".env.local" });

const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const mongodump = path.join(
  process.env.USERPROFILE,
  "Downloads",
  "mongodb-database-tools-windows-x86_64-100.20.1",
  "mongodb-database-tools-windows-x86_64-100.20.1",
  "bin",
  "mongodump.exe"
);

const uri = process.env.MONGODB_URI;
const database = "mechanic-near-you";

const backupRoot = "C:\\MongoDB-Backups";
const backupDir = path.join(
  backupRoot,
  `${database}-${new Date().toISOString().replace(/[:.]/g, "-")}`
);

function main() {
  if (!uri) throw new Error("MONGODB_URI is missing.");
  if (!fs.existsSync(mongodump)) {
    throw new Error("mongodump.exe not found.");
  }

  fs.mkdirSync(backupDir, { recursive: true });

  console.log("Starting MongoDB backup...");
  console.log("Database:", database);
  console.log("Backup destination:", backupDir);
  console.log("MongoDB URI: loaded (hidden)");

  const result = spawnSync(
    mongodump,
    [
      "--uri", uri,
      "--db", database,
      "--gzip",
      "--out", backupDir
    ],
    {
      stdio: "inherit",
      windowsHide: true
    }
  );

  if (result.error) throw result.error;

  if (result.status !== 0) {
    throw new Error(`mongodump failed with exit code ${result.status}`);
  }

  const databaseFolder = path.join(backupDir, database);

  if (!fs.existsSync(databaseFolder)) {
    throw new Error("Backup folder was not created.");
  }

  const files = fs.readdirSync(databaseFolder);

  if (files.length === 0) {
    throw new Error("Backup folder is empty.");
  }

  const totalBytes = files.reduce(
    (sum, file) =>
      sum + fs.statSync(path.join(databaseFolder, file)).size,
    0
  );

  console.log("\nBACKUP SUCCESSFUL");
  console.log("Collections/files:", files.length);
  console.log("Backup size (MB):", (totalBytes / 1024 / 1024).toFixed(2));
  console.log("Backup location:", backupDir);
}

try {
  main();
} catch (error) {
  console.error("\nBACKUP FAILED:", error.message);
  process.exitCode = 1;
}
