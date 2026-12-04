# 114300 / 3132 reference study

The model is a reference-based visual reconstruction, not a factory CAD export or a service procedure. The dark-rhodium 114300 reference supplied by the user is the exterior target.

## Evidence

- Rolex 114300 official brochure: https://content.rolex.com/dam/media/brochures/oyster-perpetual/m114300-0004.pdf — 39 mm, Oystersteel, domed bezel, screw-down back, Twinlock, sapphire, 3132, blue Parachrom, Paraflex, bidirectional winding. This PDF illustrates the white dial, not the target dial.
- Rolex Baselworld 2015 catalogue, mirrored PDF, p.43: https://www.luxosonline.pt/empresas/catalogos/37_2015_oyster_new_models_portuguese.pdf — rhodium sunray, blue accents, white-gold furniture, luminous 3/6/9, three-piece bracelet. Search-extracted text was available; PDF opening failed in the research tool.
- The Watch Gallery, The Anatomy of a Rolex: https://www.youtube.com/watch?v=kxj2gz8BLXc — candidate 3132 teardown reference. Located via https://www.fratellowatches.com/anatomy-rolex-video-watch/ . Video frames were NOT verified in this implementation session.
- Watch Chest 3130 teardown: https://www.youtube.com/watch?v=ZmL5N8LCpLY — supplementary reference only; not interchangeable with 3132. Its description explicitly excludes full disassembly of some components.

- Watchpro 3132 service record: https://www.watchpro.com.tw/product_1281070.html — inspected assembled rotor photograph and macro photographs of the plate, wheel/pinion shafts and pallet stones. Used to refine rotor rim/web and shaft rendering. Source photographs are not redistributed.
- Nottingham Watch Repair: https://www.youtube.com/watch?v=oUTR1AwpRWM — page and video metadata opened, but seeking/ready-frame checks failed; no timestamp-level claims.

## Fidelity boundary

Exterior diameter and broad material/architecture choices are documented. Case profiles, lug curvature, crown/clasp details, interior dimensions, gear tooth counts, pivot coordinates, bridge profiles, and ruby locations are approximations. There is no verified factory part-number crosswalk. Do not use the model for manufacture, repair, or timing calculations.

Each represented component has a stable scene ID in `watch-model.mjs`. This is a model registry, NOT a complete Rolex bill of materials. A single case entry includes its integral lugs. Decorative print meshes belong to the dial and do not inflate the registry count. Some bonded or assembled components are represented separately for inspection. Jewel locations are illustrative and do not establish real bearing placement.

The real caseback and structural plates are metal. Only the explicitly enabled inspection view changes opacity. The front crystal remains translucent in all modes. The train animation is illustrative; meshing, energy transfer and rate regulation are not mechanically simulated. Wall-clock hands use eight display steps per second independently of the illustrative train animation.

## Validation

- `npm test`: 19 passing, including 5 model behavior tests.
- Chromium/Chrome desktop 1440px and mobile viewport 390px: 22 interaction assertions, zero page errors, no horizontal overflow.
- Visual inspection: assembled, exploded, workbench and mobile screenshots. Real phone/GPU hardware not verified.
- Original concurrently modified checkout left untouched. Changes prepared on `codex/oyster-perpetual-114300`; production deployment not performed.
