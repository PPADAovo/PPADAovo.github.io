# PPADA watch model

## 2026-12-15 · OP41 / 3230

The current black-dial model takes its silhouette and bracelet from the
[Oyster Perpetual 41, ref. 134300-0008](https://www.rolex.com/ko/watches/oyster-perpetual/m134300-0008).
The [manufacturer's brochure](https://assets.rolex.com/api/brochure/en/oyster-perpetual/m134300-0008.pdf)
shows the dial, crown-side profile, folding clasp and rotor. The PPADA
emblem and watch lettering are original to this site.

| Feature | Scene measurement | Basis |
| --- | --- | --- |
| Case across the flanks | 40 mm excluding the crown | [Hands-on measurement](https://www.youtube.com/watch?v=_-OVQHBk5no), sold as 41 mm |
| Glass to back | 11.60 mm | [Watch Advice](https://www.watchadvice.com.au/54291/the-new-rolex-oyster-perpetual-is-less-more-hands-on-rolex2025/) |
| Lug to lug | 46.5 mm | Same review |
| Lug opening | 21 mm | [Monochrome](https://monochrome-watches.com/rolex-oyster-perpetual-41-ref-134300-pistachio-dial-new-reference-update-124300-lacquered-dial-new-case-review-price/) |
| Bracelet | 20.84 mm at the end link, tapering to 16 mm | 0.08 mm modeled clearance at each lug, 16 mm based on the hands-on measurement |
| Crown | approximately 7 mm | [Quark model comparison](https://www.909.co.jp/rolex_catalog/mens_oypp.html) |

The sidewall rolls, link pitch, folded clasp internals, gear profiles,
bearing tolerances and axial spacing are estimates. The clasp is shown closed.
The visual model makes no claim about manufacturing tolerances or the complete
production parts list. See [movement reference measurements](watch-layer-measurements-2026-12-11.md).

The assembled view omits the sealed movement from rendering. The exploded
view lifts the covers before shifting them sideways, keeping the bracelet on
its spring bars and the gear train in engagement. The third view hides the
exterior and rotor, then lowers the opacity of the plates to expose the train.
Run `npm test` after installing dependencies with `npm ci`. The casing,
bracelet, hands and movement have separate fit and motion tests. Sampled
intersection checks cannot establish continuous or real-world clearance.

## Historical references

Earlier development notes below describe previous versions of the model.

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
