# کاشی، سرامیک و سنگ (tiles-ceramics-stone)

This folder is the intake root for the **tiles-ceramics-stone** asset category.

## Subcategory scope
- `wall-tiles`
- `floor-tiles`
- `porcelain`
- `large-format-slabs`
- `marble-look`
- `travertine`
- `granite`
- `mosaic`
- `geometric-tiles`
- `3d-decorative-tiles`
- `backsplash`
- `grout-materials`

## Add an asset
Create one folder per unique asset slug using this layout:

```
tiles-ceramics-stone/<subcategory>/<asset-slug>/
  source/
  model/
  delivery/
  preview/
  manifest.json
```

Use the canonical taxonomy in [../catalog/categories.json](../catalog/categories.json) and copy [../templates/asset-manifest.template.json](../templates/asset-manifest.template.json).

Do not upload an asset without recording its source URL, author, exact license and redistribution rights. Keep original downloads unchanged. Do not mark an asset passed until technical and target-device checks are complete.

**Current state:** category scaffold only. No model files are implied by this README.
