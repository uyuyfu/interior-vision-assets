 # Upload workflow

## For each new model

1. Create a unique lowercase slug; never reuse another model's folder.
2. Upload the original archive or original GLB into the category folder as `source/` or `source-original.ext`. Do not replace it with an optimized derivative.
3. Add `asset-manifest.json` using `docs/ASSET_MANIFEST_TEMPLATE.json`.
4. Record the canonical source page, author, download timestamp, exact license name, license URL, and evidence. A download link alone is not license evidence.
5. If dimensions or triangle counts are unknown, leave them absent; do not estimate.
6. Open a pull request for review. Keep new assets in `draft` until checks pass.

## Assistant handoff

When requesting processing, provide the repository link, model slug, original source page, and intended use. The processing review should inspect the actual bytes, verify the license, calculate SHA-256 and file sizes, inspect dimensions/geometry/materials, create optimized derivatives, and update the catalog. No derivative should overwrite the source.

## Delivery targets

- `master.glb`: conservative standard glTF/GLB for broad compatibility and native AR handoff.
- `web.glb`: browser delivery variant; compression/extensions must have a compatible pinned decoder.
- `mobile.glb`: reduced texture/geometry budget for mobile web, tested on target devices.
- `ios/model.usdz`: only when an actual conversion and Quick Look test have passed.
- `preview.webp`: lightweight thumbnail; not a substitute for the model.

A successful browser render does not prove Android Scene Viewer or iOS Quick Look compatibility.
