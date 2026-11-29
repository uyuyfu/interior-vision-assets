import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const warnings = [];
const readJson = (relativePath) => {
  const fullPath = path.resolve(root, relativePath);
  if (!fullPath.startsWith(root + path.sep)) throw new Error(`Path escapes repository: ${relativePath}`);
  return JSON.parse(fs.readFileSync(fullPath, "utf8"));
};

const categories = readJson("catalog/categories.json");
const categoryIds = new Set(categories.categories.map((item) => item.id));
const catalog = readJson("catalog/assets.json");
const seenIds = new Set();

if (!Array.isArray(catalog.assets)) {
  errors.push("catalog/assets.json: assets must be an array");
} else {
  for (const entry of catalog.assets) {
    if (!entry || typeof entry.id !== "string" || typeof entry.manifest !== "string") {
      errors.push("Catalog entry must include string id and manifest");
      continue;
    }
    if (seenIds.has(entry.id)) errors.push(`Duplicate asset id: ${entry.id}`);
    seenIds.add(entry.id);

    let manifest;
    try {
      manifest = readJson(path.relative(root, path.resolve(root, "catalog", entry.manifest)));
    } catch (error) {
      errors.push(`${entry.id}: cannot read manifest ${entry.manifest}: ${error.message}`);
      continue;
    }

    for (const field of ["schema_version", "id", "slug", "category", "usage", "source", "license", "files", "validation"]) {
      if (!(field in manifest)) errors.push(`${entry.id}: missing required field ${field}`);
    }
    if (manifest.id !== entry.id) errors.push(`${entry.id}: catalog id does not match manifest id ${manifest.id}`);
    if (!categoryIds.has(manifest.category)) errors.push(`${entry.id}: unknown category ${manifest.category}`);
    if (!["generic-sample", "manufacturer-authorized", "user-provided", "internal-test"].includes(manifest.usage)) {
      errors.push(`${entry.id}: invalid usage value`);
    }
    if (!manifest.license || typeof manifest.license.name !== "string" || typeof manifest.license.redistribution_verified !== "boolean") {
      errors.push(`${entry.id}: license name and redistribution_verified are required`);
    }
    if (manifest.validation?.status === "passed" && manifest.license?.redistribution_verified !== true) {
      errors.push(`${entry.id}: cannot be passed while redistribution rights are unverified`);
    }
    if (/CC[- ]?BY/i.test(manifest.license?.name ?? "") && !manifest.license?.attribution?.trim()) {
      errors.push(`${entry.id}: CC BY asset is missing attribution text`);
    }
    if (!Array.isArray(manifest.files)) {
      errors.push(`${entry.id}: files must be an array`);
      continue;
    }
    for (const file of manifest.files) {
      if (!file?.path || !file?.role || !file?.format) {
        errors.push(`${entry.id}: each file needs path, role and format`);
        continue;
      }
      const fullPath = path.resolve(root, file.path);
      if (!fullPath.startsWith(root + path.sep)) {
        errors.push(`${entry.id}: file path escapes repository: ${file.path}`);
      } else if (!fs.existsSync(fullPath)) {
        errors.push(`${entry.id}: missing file ${file.path}`);
      }
    }
    if (manifest.validation?.status !== "passed") {
      warnings.push(`${entry.id}: status is ${manifest.validation?.status ?? "unset"}; do not expose as production-ready`);
    }
  }
}

for (const warning of warnings) console.warn(`WARN: ${warning}`);
for (const error of errors) console.error(`ERROR: ${error}`);
console.log(`Checked ${seenIds.size} catalog entries; ${errors.length} error(s), ${warnings.length} warning(s).`);
if (errors.length) process.exitCode = 1;
