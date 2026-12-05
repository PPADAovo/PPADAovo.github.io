# PPADA watch model

> 2026-12-04 revision: the dial, hands, emblem, wording and part names are PPADA originals. No third-party brand name, logo or dial design is used. The notes below record earlier research into how automatic movements are built in general and are kept for history only.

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

## Three-stage revision — 2026-12-04

1. Large geometry: Google image search and the side macro at https://lespetitshorlogers.ch/products/rolex-oyster-perpetual-ref-114300-dark-rhodium-full-set (DSCF7999) informed the curved lug drop, smooth bezel cross-section, and articulated bracelet. Published pictures were visually inspected; no training of a model was performed.
2. Medium structure: the reconstructed going train shares a definition for pitch radii, tooth counts, centre distances, pinion planes and angular motion. Adjacent meshes counterrotate; the fourth wheel makes one turn per minute and the escape wheel sixteen. The 12:1 motion works follow wall-clock hand motion. These tooth counts are a functional reconstruction, not verified Rolex production counts. Contact forces, power reserve, winding transfer and rate regulation are not physically simulated. The rotor responds to view rotation, while the automatic winding wheels remain stationary.
3. Fine detail: drilled plate relief, pivot countersinks, ruby bearings, shouldered shafts, screw slots/threads, polished bevels, finer brushed/dial textures and clear crystal rendering. Crystal uses a physical transmission material with reduced compositing opacity for clarity against the web background; this is a rendering approximation, not a measured coating model.

The screen intentionally contains only the watch and the two mode buttons. Exploded view keeps the going train together, separates the dial and back laterally/axially, and makes support plates translucent automatically. Wheel zoom is clamped to 0.65–5x. Part picking, inventory, help labels, speed controls and layout mode are removed.

## Validation of this revision

- Node suite: geometry, assembly restoration, exploded clearance, train spacing/ratios/lock intervals, coaxial motion and hour reduction, plus existing portfolio tests.
- Browser: desktop assembled/exploded states, exact two-button visible text, wheel zoom from 1x to 2.373x, no console errors. Mobile viewport 390px: both controls visible, assembled watch fits, no horizontal overflow (document 383px, viewport 390px).
- Real phone hardware and manufacturer dimensional accuracy are not verified.
- Original concurrently modified checkout left untouched.

## Realism revision — 2026-12-06

- Lighting: bright studio dome (light above, dark below), large gradient softboxes, black flags and a floor bounce replace the dark room. Neutral tone mapping.
- Finishes: mirror polish and hairline satin are separate materials. Satin uses anisotropic reflection plus a hairline colour/height texture; turned parts (caseback) use the same grain rotated to run around the axis.
- Bracelet: three-piece links (12 rows per side, wide centre link staggered half a pitch), all brushed. End links carry a centre tab. Clasp cover carries a PPADA engraving.
- Caseback: display back with a sapphire window and a coarse 72-flute tool rim, so the rotor and bridges are visible in the assembled view. This replaces the earlier solid back.
- Framing: default zoom 1.5 (assembled) and 1.7 (exploded); the assembled view centres on the case rather than the whole bracelet.
- Checked with headless Chrome software rendering at 900x700 (front, back, back close-up, side, exploded). Real GPU colour and phone hardware are not verified.
