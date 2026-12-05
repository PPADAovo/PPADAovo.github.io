# Mechanical review resolution

## Implemented
- Added physical fourth-wheel to central-seconds transmission, hollow coaxial tubes and corresponding tooth phases.
- Preserved rendered mainspring centreline length; replaced the singular radial endpoint curve with a smooth bounded-pitch curve.
- Fixed per-clutch backlash, deadband engagement, forward angular propagation, immutable winding snapshots and shared barrel travel bounds.
- Corrected escape unlocking, beat counting, contact energy handling and finite solver input limits.
- Reworked intersecting bridges, shafts, collars, barrel wall, stem opening and right-angle winding teeth.

## Independent Gemini re-review
Actual Gemini CLI reviews used gemini-4-neon-high and gemini-4-neon-medium. The initial re-review exposed additional spring endpoint and clutch reversal defects, which were corrected. A subsequent drive review explicitly confirmed resolution of the four reported clutch/state/phase defects. Its remaining checklist was checked: state contains only scalars, zero movement clears engagement, input phases use signed rotor motion, and solver barrel travel shares the drive bound.

Gemini's clearance review accepted the narrower claim of rendered-mesh clearance at sampled poses, while identifying discrete sampling, solid containment, clearance margins and allowlisted contacts as remaining validation limits. Some broader CLI requests timed out without a result; those attempts are not counted as approval. No blanket factory-accuracy approval is claimed.

The final focused spring review confirmed the original endpoint kink was resolved and reported no concrete remaining defect in the supplied geometric model. Its implementation checks are satisfied by the small-k fallback at 1e-8 and JavaScript float64 calculations. This review does not certify an elastic material model.

## Evidence
`npm test`: 52 passed, 0 failed. Actual triangle-mesh tests cover 48 phases per declared gear mesh, 32 moving assembled/exploded poses, structural plates, non-coaxial supports and the central shaft. Functional escapement/click contacts and rigid/coaxial mounts have explicit exclusions. Local browser assembled/exploded rendering and console errors were checked.

## Scope
This is a reference-based interactive reconstruction. Public sources do not establish all authentic 3230 manufacturing dimensions or a complete factory BOM. Sampled surface checks do not prove continuous collision freedom, solid containment clearance or manufacturing tolerances. See `watch-drive-reference.md` for inspected references and modeling limits.
