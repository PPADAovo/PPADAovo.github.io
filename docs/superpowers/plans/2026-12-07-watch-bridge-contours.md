# Watch Bridge Contours Implementation Plan

**Goal:** Match the new rotor-off reference's separated outer ring, central crescent and upper winding arch while keeping existing moving axes clear.

**Architecture:** Reuse the existing barrel, train and two automatic bridge parts. Orient their contours to the corrected rear reference frame; derive shaft holes from TRAIN, WINDING and SUPPORTS after relocation. Preserve the shared structural transparency and opaque machined edges.

**Tech Stack:** Three.js shape extrusion; Node tests; mesh collision checks.

**Spec:** User's new top and side movement photographs and parent-agent localized implementation request.

## Constraints and Review Focus

- Change bridge shape construction only; preserve gear positions, tooth geometry, existing IDs and part count.
- Make lower central cover and upper winding arch distinct and separated in depth.
- Preserve all actual pivot/support clearances, including concurrent winding-coordinate changes.
- Keep balance opening, central bearing opening and broad outer-annulus window physically open.
- Plate opacity remains 0.2; no new uncertain engravings or factory-accuracy claims.

## Task

- [x] Add real-geometry ray tests for outer ring opening, central bearing window and distinct upper arch silhouette; verify failure.
- [x] Replace barrel/train outer contours and automatic lower/upper contours in watch-model.mjs only.
- [x] Run targeted contour, structural-plate and gear/support collision tests; fix bridge geometric failures.
- [x] Run npm test and report any concurrent failures without modifying unrelated code. Result: 74/78 passed; automatic-train, balance, rotor edge and old fixed-ratio expectations reported to parent. No bridge collision remained.
- [x] Parent performs final screenshot review and integrates the shared changes. The integrated test suite passes all 86 checks; actual overview, close-up and side renders were captured for Gemini comparison.
