# Kitchen asset research shortlist — INTERIOR VISION

Research snapshot: 2026-11-29  
Status: candidate shortlist only. No binary model files have been copied into this repository, and none of these assets is marked production-ready.

## Selection rules

- Primary delivery for the web app: GLB / glTF 2.0.
- Keep a high-detail master and a lightweight mobile/web derivative when the source provides LODs.
- Prefer real-world dimensions, PBR materials, separate moving parts, and CC0 licensing.
- A model is not approved for production until its downloaded bytes, GLB structure, scale, materials, normals, textures, and visual appearance have been inspected.
- Generic models are demo assets only. Never label them as an Iranian manufacturer’s actual product/SKU.
- CC BY sources require an attribution record in the project credits. CC0 sources do not require attribution, but source/license evidence should still be retained.

## Priority A — modular cabinetry

| Asset | Source | GLB / detail | Useful features | License | Status |
|---|---|---:|---|---|---|
| Base cabinet with door | https://tevy.dev/models/kitchen-base-unit-door | 268 KB LOD0; 101 KB LOD1; 40 KB LOD2 | 600 mm module, opening door, oak worktop, 3 LODs | CC0 1.0 | Candidate |
| Base cabinet with drawers | https://tevy.dev/models/kitchen-base-unit-drawers | 269 KB LOD0; 106 KB LOD1; 41 KB LOD2 | 600 mm module, 3 opening drawers, 3 LODs | CC0 1.0 | Candidate |
| Sink base unit | https://tevy.dev/models/kitchen-base-unit-sink | 857 KB LOD0; 274 KB LOD1; 85 KB LOD2 | 1,200 mm unit, sink, drainer, tap, opening doors | CC0 1.0 | Candidate |
| Wall cabinet | https://tevy.dev/models/white-kitchen-wall-cabinet | 61 KB LOD0; 35 KB LOD1; 18 KB LOD2 | 600 mm width, opening door, 3 LODs | CC0 1.0 | Candidate |
| Wall cabinet alternate hinge | https://tevy.dev/models/white-kitchen-wall-cabinet-2 | 61 KB LOD0; 35 KB LOD1; 18 KB LOD2 | Mirrored hinge orientation | CC0 1.0 | Candidate |
| Tall pantry | https://www.innerscene.com/tools/library/3d-parts/larder-90-kitchen-pantry-fd0abc4f | 2.3 MB | Oak/sage/bronze finish, PBR, real-world scale | CC0 1.0 | Candidate |
| Wall cabinet with glazed doors | https://grab3d.com/models/furniture/kitchen-cabinet/ | 1.5 MB GLB | 2K PBR textures, separate movable doors | CC0 1.0 | Candidate; stylized finish |

## Priority B — built-in appliances and worktop equipment

| Asset | Source | GLB size | Useful features | License | Status |
|---|---|---:|---|---|---|
| Black microwave | https://tevy.dev/models/black-microwave-oven | 187 KB LOD0; 48 KB LOD1; 27 KB LOD2 | Opening door, 3 LODs, real-world size | CC0 1.0 | Candidate |
| Wall oven + microwave tower | https://www.innerscene.com/tools/library/3d-parts/wall-oven-with-microwave-15d340e2 | 725 KB | Generic built-in stack, 600 x 570 x 1050 mm | CC0 1.0 | Candidate |
| Slim pull-out hood | https://www.innerscene.com/tools/library/3d-parts/slim-pull-out-extractor-hood-0c20d720 | 292 KB | 598 mm wide integrated hood | CC0 1.0 | Candidate |
| Wall extraction hood | https://www.innerscene.com/tools/library/3d-parts/extract-canopy-fixture-b82febca | 274 KB | Brushed steel/graphite PBR, about 8k tris | CC0 1.0 | Candidate |
| Ceramic hob | https://www.innerscene.com/tools/library/3d-parts/ceramic-hob-ff1dd79c | 295 KB | 590 x 520 mm cooktop | CC0 1.0 | Candidate |
| Electric cooker | https://tevy.dev/models/cooker | 312 KB LOD0; 122 KB LOD1; 47 KB LOD2 | Oven door opens, cook zones have separate material | CC0 1.0 | Candidate |
| Separate stainless sink | https://www.innerscene.com/tools/library/3d-parts/prep-sink-stainless-inset-sink-c61686eb | 275 KB | 994 x 535 mm, brushed stainless PBR, about 8k tris | CC0 1.0 | Candidate |
| Separate kitchen faucet | https://www.innerscene.com/tools/library/3d-parts/bridge-mixer-bridge-kitchen-faucet-0e82e8b6 | 216 KB | Satin bronze, gooseneck mixer, about 6k tris | CC0 1.0 | Candidate |

## Priority C — complete kitchen scenes / islands

| Asset | Source | GLB size | Useful features | License | Status |
|---|---|---:|---|---|---|
| Room Kitchen Unit Kit | https://3d.freegameui.net/en/models/room-kitchen-unit-kit | 3.6 MB | 40 meshes, 3,394 tris, sink/cooktop/prep modules | CC0 1.0 | Candidate |
| Island with sink + dishwasher | https://www.innerscene.com/tools/library/3d-parts/kitchen-island-2700-x-1200-sink-and-dishwasher-e9d12442 | 4.1 MB | 2.7 m island, sink, tap, dishwasher, drawers | CC0 1.0 | Candidate |
| Island with induction hob | https://www.innerscene.com/tools/library/3d-parts/kitchen-island-2400-x-1000-induction-cooktop-83479925 | 4.2 MB | 2.4 m island, induction hob, drawers, stone-look top | CC0 1.0 | Candidate |

## Lightweight supplementary pack

Vinish.Dev kitchen pack: https://vinish.dev/free-3d-models/kitchen

- 14 GLB models, total ZIP 823 KB; each model is reported as 51–150 KB.
- Includes microwave, sink unit, base cabinet, wall cabinet, cooker hood, gas range, fridge, washer and small appliances.
- CC BY 4.0: preserve the required author credit in the asset catalog and UI credits.
- Suitable for placeholders, layout previews and supplementary props; visual realism must be checked before using as hero/product models.

## Technical integration notes

1. Use GLB for browser delivery; preserve source download and license metadata separately.
2. Use LOD0 for close-up/product detail, LOD1 for normal mobile viewing, and LOD2 for distant/background instances where acceptable.
3. For Three.js, test GLB loading with the correct decoder if the file uses meshopt. Do not assume every GLB is compatible with every AR viewer.
4. Keep AR-compatible assets separate from web-optimized assets. Validate Android Scene Viewer and iOS Quick Look on real devices before claiming AR support.
5. For cabinetry, prefer parametric/material-swappable cabinet modules over a single baked full-kitchen mesh. Use the independent assets as appliance/prop inserts.
6. Re-check the source license and availability at the time of download. Do not rehost files until the license evidence and file integrity are recorded.

## Next download/validation queue

1. Download Tevy base door, drawer, wall cabinet, and sink unit.
2. Download Tevy black microwave and Innerscene wall oven/microwave tower.
3. Download Innerscene slim hood, ceramic hob, separate sink and faucet.
4. Download the CC0 pantry and one island scene.
5. Inspect and compare visually, record SHA-256, byte size, dimensions, triangle count, texture dimensions, and LOD results.
6. Only after these checks, add approved assets to `catalog/assets.json` and integrate them into the INTERIOR VISION product configurator.

## Important market-fit gap

These are generic international sample assets, not verified products from Kashan/Iran showrooms. They are useful to complete the demo library and test the configurator. The final commercial catalog must be populated with exact local manufacturer/showroom products, dimensions, finishes, and written permission to digitize or use their product models.
