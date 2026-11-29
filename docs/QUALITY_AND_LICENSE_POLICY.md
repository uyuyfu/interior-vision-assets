 # Quality, licensing, and release policy

## Licensing gate

- Verify the license on the canonical source page and retain a URL or evidence snapshot.
- Confirm that redistribution, modification, and commercial use are permitted for the intended use.
- Do not infer a license from a search result, mirror, filename, or uploader statement alone.
- If rights are unclear, mark the asset `draft`, set `redistribution_verified` to `false`, and do not publish delivery URLs.
- Manufacturer product models require explicit authorization; generic stock models must not be presented as the manufacturer's actual SKU.

## Technical quality gate

- Preserve the original source and master.
- Validate GLB structure and external dependencies; record SHA-256 and exact byte size for every file.
- Inspect orientation, scale, origin, normals, UVs, materials, texture color space, and bounding dimensions.
- Compare optimized output visually against the master at representative viewing distances.
- Record compression settings and tool versions. Lossy texture/geometry changes must be disclosed.
- Test browser viewer and native AR separately on actual supported devices before marking those checks passed.

## Release gate

An asset is `ready` only when license review, manifest completeness, file integrity, and required target validation have passed. Keep unsupported targets explicitly `not-run` or `not-applicable`.
