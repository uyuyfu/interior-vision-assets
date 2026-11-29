# Interior Vision Assets

A curated, provenance-first 3D asset library for the Interior Vision platform.

## Principles

- Preserve original source files and record provenance and license for every asset.
- Keep an untouched master asset separate from optimized delivery derivatives.
- Never publish an asset unless its license and redistribution rights are verified.
- Record real dimensions, units, hashes, file sizes, and validation results; never guess metadata.
- Treat sample/demo assets separately from manufacturer-authorized product assets.

## Repository structure

- `catalog/` — machine-readable asset and category indexes.
- `schemas/` — JSON schemas for asset manifests and catalog entries.
- `docs/` — upload, processing, licensing, and quality procedures.
- `scripts/` — repeatable validation and processing utilities.
- `furniture/`, `carpets/`, `cabinets/`, `flooring/`, `wall-coverings/`, `ceiling/`, `materials/`, `environments/` — categorized assets.
- `previews/` — lightweight preview images.

## Upload workflow

1. Upload the original model package into the appropriate category under a new slug folder.
2. Include source URL and license evidence where available.
3. Open a pull request; do not overwrite an existing asset silently.
4. Run the documented validation/optimization pipeline.
5. Publish only after license, geometry, dimensions, and target-device checks pass.

See `docs/` for the detailed contributor workflow. The repository is an asset source, not a production CDN; review bandwidth and hosting needs before large-scale delivery.
