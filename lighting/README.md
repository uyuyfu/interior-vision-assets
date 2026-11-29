# لوستر و روشنایی (lighting)

This folder is the intake root for the **lighting** asset category.

## Subcategory scope
- `classic-chandeliers`
- `modern-chandeliers`
- `crystal-chandeliers`
- `pendant-lights`
- `island-pendants`
- `linear-lights`
- `ceiling-lights`
- `recessed-lights`
- `spotlights`
- `wall-sconces`
- `led-strips`

## Add an asset
Create one folder per unique asset slug using this layout:

```
lighting/<subcategory>/<asset-slug>/
  source/
  model/
  delivery/
  preview/
  manifest.json
```

Use the canonical taxonomy in [../catalog/categories.json](../catalog/categories.json) and copy [../templates/asset-manifest.template.json](../templates/asset-manifest.template.json).

Do not upload an asset without recording its source URL, author, exact license and redistribution rights. Keep original downloads unchanged. Do not mark an asset passed until technical and target-device checks are complete.

**Current state:** category scaffold only. No model files are implied by this README.
