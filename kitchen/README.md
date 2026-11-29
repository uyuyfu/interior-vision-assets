# آشپزخانه و کابینت (kitchen)

This folder is the intake root for the **kitchen** asset category.

## Subcategory scope
- `base-cabinets`
- `wall-cabinets`
- `tall-units`
- `pantry-units`
- `islands`
- `countertops`
- `cabinet-doors`
- `drawers`
- `sinks`
- `faucets`
- `cooktops`
- `ovens`
- `microwaves`
- `range-hoods`
- `refrigerators`
- `dishwashers`
- `accessories`

## Add an asset
Create one folder per unique asset slug using this layout:

```
kitchen/<subcategory>/<asset-slug>/
  source/
  model/
  delivery/
  preview/
  manifest.json
```

Use the canonical taxonomy in [../catalog/categories.json](../catalog/categories.json) and copy [../templates/asset-manifest.template.json](../templates/asset-manifest.template.json).

Do not upload an asset without recording its source URL, author, exact license and redistribution rights. Keep original downloads unchanged. Do not mark an asset passed until technical and target-device checks are complete.

**Current state:** category scaffold only. No model files are implied by this README.
