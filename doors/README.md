# درب، چهارچوب و یراق‌آلات (doors)

This folder is the intake root for the **doors** asset category.

## Subcategory scope
- `interior-doors`
- `bathroom-doors`
- `bedroom-doors`
- `mdf-doors`
- `pvc-abs-doors`
- `natural-wood-doors`
- `security-doors`
- `carved-doors`
- `glass-doors`
- `sliding-doors`
- `pivot-doors`
- `folding-doors`
- `door-frames`
- `handles-locks`
- `hinges`

## Add an asset
Create one folder per unique asset slug using this layout:

```
doors/<subcategory>/<asset-slug>/
  source/
  model/
  delivery/
  preview/
  manifest.json
```

Use the canonical taxonomy in [../catalog/categories.json](../catalog/categories.json) and copy [../templates/asset-manifest.template.json](../templates/asset-manifest.template.json).

Do not upload an asset without recording its source URL, author, exact license and redistribution rights. Keep original downloads unchanged. Do not mark an asset passed until technical and target-device checks are complete.

**Current state:** category scaffold only. No model files are implied by this README.
