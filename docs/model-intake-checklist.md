# Model intake checklist

Use this checklist for every model or material added by the project owner.

- [ ] Correct canonical category and subcategory selected
- [ ] Original download saved unchanged in source/
- [ ] Source page URL and exact file URL recorded
- [ ] Author and exact license recorded
- [ ] Commercial use and redistribution explicitly verified
- [ ] Attribution text stored when required
- [ ] Archive integrity checked; no unexpected executables
- [ ] GLB/glTF loads and passes glTF Validator
- [ ] Real dimensions and unit measured or clearly marked unknown
- [ ] Triangle, mesh, material and texture counts measured
- [ ] PBR maps inspected; missing maps recorded
- [ ] Pivot, animation and movable parts inspected
- [ ] Master retained; web/mobile derivative generated separately
- [ ] Geometry/texture compression applied and visually compared
- [ ] Preview generated
- [ ] Browser viewer tested on desktop and mobile
- [ ] Android Scene Viewer tested when AR is required
- [ ] iOS Quick Look tested when USDZ/Apple AR is required
- [ ] Manifest and catalog entry updated
- [ ] Status changed to passed only after all required gates pass

## Preferred delivery formats
- Static product models: GLB (glTF 2.0)
- Editable interchange/master when available: glTF or original source format
- PBR textures: KTX2 preferred for delivery; WebP/PNG/JPEG as source/compatible fallbacks
- Apple AR derivative: USDZ only when required and validated
- HDR environment lighting: HDR/EXR source, optimized runtime derivative as needed

## Never do
- Do not claim a model is downloaded or tested based on a link alone.
- Do not mark an asset CC0 without checking its exact source license.
- Do not publish a CC BY asset without attribution.
- Do not bundle a model whose license forbids redistribution into the public asset repository.
- Do not use a generic sample as a manufacturer-authorized product.
