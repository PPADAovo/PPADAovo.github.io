# Layer-by-layer measurements from the rotor-off reference — 2026-12-11

Purpose: rebuild the caseback side one layer at a time against the user's rotor-off
3230 photograph. Gemini (Neon) separated the photograph into four cut-out layers
(round automatic bridge / balance assembly / outer bridge ring / wheels and mainplate).
The cut-outs and the photograph are NOT stored in this repository; they live in the
user's `work/references` folder. Layer 4 contains areas Gemini painted in where the
photograph is covered, so it is not evidence for hidden parts.

## Photo → model coordinates
Model: front-view x/y in mm, crown at +x (0°), balance at 270°. Seen from the back, x is mirrored.
Photograph (755×621): plate circle centre ≈ (356, 318) px, radius ≈ 283 px for r = 14.1 mm (≈ 20.1 px/mm).
Screen angle φ (counter-clockwise from screen +x) maps to model angle θ = 180° − φ + 45.8°.
The photograph is slightly tilted: raised parts shift up by up to ~0.9 mm (rotor post). Accuracy ≈ ±0.5 mm.
`scripts/watch-review-shot.py` renders the model from the back with the site lighting
(`rot=0.78` matches the photograph); `scripts/watch-layer-polar.py` measures a cut-out per angle.

## Outer bridge ring (cut-out 3), inner radius by model angle (outer edge ≈ 13.9–14.2)
| model angle | inner radius | note |
|---|---|---|
| 318°–24° | 7.2–7.9 | broad crescent on the crown side (carries the calibre box on the reference); gold chamfer line at r ≈ 12 |
| 30°–108° | 10.4–11.0 | narrow ring beside the deep wheel pocket, scalloped inner edge |
| 114°–126° | notch | screw / clamp cut-out |
| 132°–168° | 9.8–10.3 | |
| 174°–240° | 8.8–9.0 | broad band, meets the round bridge (r 8.6) |
| 246°–264° | 10.5 → 13.4 | tapers into the balance cock foot |
| 266°–292° | open | balance |
| 294°–312° | 11.4–13.1 | thin rim |

## Round automatic bridge (cut-out 1)
- Outer disc r ≈ 8.1–8.6 (model 8.6). Balance cut reaches in to r ≈ 4.1 at 282° (model: 5.4),
  i.e. balance centre at r ≈ 9.0 with a ≈ 4.9 mm clearance circle (model: centre 10.15, circle 4.75).
- Crescent tail on the crown side, 318°–24°, out to r ≈ 12.2, one step lower than the disc.
- Jewels (model x, y): inner disc (−0.8, 3.8) and (−4.3, 0.2); outer disc (−3.8, 5.4) and (−6.3, 2.8).
  Model today: (0.75, 4.85), (−3.8, 2.35), (−4.75, 5.55), (−1.75, 7.1) — same pattern, rotated ≈ 24° and slightly further out.
- Screws: (−6.4, −0.4), (3.7, 6.6), (4.4, 4.1); tail screw (9.3, 2.3). Model today: (4.6, 5.6), (−7.2, 1.2).
- Centre post: bright disc r ≈ 2.3 with one jewel; windows to the upper left show the red reverser and a gilt wheel.

## What blocks a contour-only swap
- Manual winding wheels: reference shows the steel crown wheels at θ ≈ 46°, r ≈ 10–11, inside the wheel pocket.
  Model has them on the stem axis (θ = 0°, r ≈ 8.5), exactly where the reference has the broad crescent.
- Balance centre is ≈ 1.1 mm further out in the model, so the balance bridge and both cuts differ.
- The four automatic pivots are ≈ 24° off. Moving jewels without moving the axes would be decoration, which this model does not do.
So each layer needs its axes moved first (with pitch distances recomputed), then its contour replaced.

## Proposed order
1. Automatic module: move the four pivots to the measured positions, recompute meshes, replace disc contour, screws and centre post.
2. Balance: centre to r ≈ 9.0, diagonal bridge with the gilt shock setting, both feet.
3. Keyless/manual winding wheels to θ ≈ 46°, then the crown-side crescent and the outer ring pieces with their seams and screws.
4. Wheel pocket depth and finishes (bright satin plates, gilt wheels) against the photograph.
