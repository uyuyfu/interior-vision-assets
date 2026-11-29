# Interior Vision — category taxonomy and asset intake

## Purpose
This is the canonical category map for the asset library. It is intentionally independent from the live product catalog: adding a category does not create a product, imply a downloadable model exists, or grant redistribution rights.

## Canonical categories
See [../catalog/categories.json](../catalog/categories.json) for stable IDs, Persian and English labels, subcategories, priorities, supported asset types, and intended interactions.

## Asset acceptance rules
1. Every uploaded asset receives a unique slug folder and a manifest based on the repository schema.
2. Keep the original download/archive unchanged in `source/`; place inspected GLB/glTF masters in `model/`; put optimized derivatives in `delivery/`; previews in `preview/`.
3. Never invent dimensions, triangle counts, file sizes, authors, license names, or hashes. Use null/unknown or leave fields absent until measured.
4. Record the source page URL, exact license URL, author, download date, attribution text, and evidence. A category page is not sufficient license evidence.
5. Keep generic sample assets separate from manufacturer-authorized product assets. Do not imply that a generic model represents a real local seller's stock.
6. Do not publish models with unknown, non-commercial, or redistribution-prohibited licenses.
7. For movable products, preserve separate meshes and pivots. Doors need a hinge pivot; drawers need slide axes; sliding doors need track direction.
8. For surface materials, preserve seamless/tileable maps and physical repeat dimensions. Record Base Color, Normal, Roughness, Metallic, AO and Height availability.
9. Keep high-quality master files separate from mobile derivatives. Prefer GLB/glTF 2.0, KTX2 or WebP textures, meshopt geometry compression, and LODs where appropriate.
10. Validate geometry, textures, scale, normals, transparency, animations, and target-device loading before marking an asset passed.

## Status meanings
- `planned`: category or candidate slot exists; no asset file received.
- `draft`: file received but metadata, license, or technical validation is incomplete.
- `pending`: intake metadata is complete and validation is underway.
- `passed`: required license, technical, scale, and target checks passed.
- `blocked-license`: redistribution rights are unknown or incompatible.
- `failed`: a required validation failed.

## Suggested folder layout
```
<category>/<subcategory>/<asset-slug>/
  source/       # unchanged original package and provenance evidence
  model/        # inspected master GLB/glTF
  delivery/     # optimized web/mobile/AR variants
  preview/      # thumbnail and turntable preview
  manifest.json
```

## User-provided downloads
When the project owner downloads a selected model manually, place the original archive in the matching `source/` folder and include its source page URL. Do not extract-and-repackage over the original. The next intake step is to inspect the archive, confirm its license and metadata, then generate delivery variants.
