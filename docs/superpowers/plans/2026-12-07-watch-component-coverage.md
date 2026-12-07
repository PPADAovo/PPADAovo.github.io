# Watch Component Coverage and Assembled Gear Stack Implementation Plan

**Goal:** Correct proven missing bearing geometry and floating support interfaces while keeping all gear meshes in their assembled axial positions in both viewing modes.

**Architecture:** Audit supplied 3230 photographs against actual meshes, including child geometry. Correct existing bearing assemblies and shaft endpoints before adding any new physical part. Preserve the shared train and winding mesh graph, positive world transforms and the two-button interface.

**Tech Stack:** Three.js, node:test, MeshBVH, actual browser screenshots and reference photographs.

**Spec:** User requests: missing components must be implemented; exploded gears must remain together and meshed; front/back spacing must follow the real assembly rather than an exploded layer spread.

## Constraints

- Keep only assembled/exploded controls and wheel zoom; no new user-facing component labels.
- Preserve 0.2 opacity for structural plates and opaque gears.
- Do not increase screws, bracelet links or generic jewels to inflate component count.
- Distinguish absent components, incomplete geometry, misplaced existing parts, occlusion and source uncertainty.
- No verified factory axial drawing is available: distinguish measured model distances and photo-based reconstruction from authentic production dimensions.
- No public deployment in this revision until the visible result and remaining discrepancies are recorded.

## Review focus

- A named cap jewel must have an actual closed bearing face rather than a through-hole.
- Bearing pivots must enter their hole jewels and stop before the endstones.
- Four visible automatic bridge jewels must be mounted on the bridge face, not float at unrelated gear heights.
- Coaxial wheels and pinions must have a continuous physical shaft, and meshing tooth faces must overlap axially.
- Exploding must not change any internal wheel/shaft/bearing relative transform or introduce disconnected visual layers.

## Tasks

- [ ] Audit reference-visible components and actual model geometry; record concrete gaps and unverified regions.
- [ ] Reproduce missing cap faces and pivot-to-bearing gaps with geometry tests; repair the existing shock stacks.
- [ ] Reproduce floating four-jewel arch supports; align jewel settings, shafts and bridge seats.
- [ ] Measure all gear contact planes and compound shafts, repair proven axial gaps and verify both modes.
- [ ] Check visible gear motion and assembled/exploded layout in the browser; run focused tests and the integrated suite after changes.
- [ ] Compare revised images against the references with Gemini, documenting unresolved differences rather than claiming factory completeness.

## Status 2026-12-07 (Claude, continued from Codex handoff; uncommitted, not deployed)

Done (full suite 87/87, including the 5 previously RED tests and 4 new keyless-transfer tests):
- Reversers: metal outer 32T wheels with bores; thin red retaining disc on the rotor side (child of input);
  24T sawtooth ratchet fixed to each independent output pinion; three pawls per wheel staggered by 1/3 tooth,
  articulated from the actual ratchet profile (no penetration over a full overrun cycle).
- Drive: reverser backlash is now geometric (lock spacing 2*pi/72 = pitch/3) instead of a constant counter;
  0 still means an ideal clutch for ratio tests.
- 32xx manual path: stem -> lower crown (bevel 36T) -> opposed axial sawtooth clutch -> upper crown (now 32T,
  because 36T at the fixed stem/barrel spacing meshed the ratchet directly) -> intermediate crown wheel 20T ->
  rocker-mounted wheel 20T -> ratchet 48T. windStem() added (ratio 2/9). The RED test's input was changed 4 -> 4.5
  so it still checks charge 1 for the revised ratio.
- Rocker is a planet on the intermediate stud: manual winding drags it in, ratchet-driven automatic winding
  swings it out (-0.0995 rad) against a stop pin; crown and stem are not back-driven. Re-engagement snaps the
  manual side by less than half an upper-crown tooth.
- Barrel bridge gains an inner tongue carrying the upper crown sleeve (bore .31) and the pressed intermediate stud;
  clutch spring is held between a retaining ring on the lower crown arbor and the upper crown wheel.
- Previously floating rear jewel/seat on the crown axis removed (it had no supporting plate).

Still reconstruction / unverified:
- All new tooth counts, radii, rocker bearing (75 deg) and pawl geometry are clearance-driven, not factory values.
- Stem ramp that lifts the upper crown wheel in setting positions is not modelled (stem never leaves winding position).
- Pawl springs not modelled; pawls are positioned kinematically on the ratchet profile.
- Gemini visual review of this revision NOT run (needs agy.exe on the PC).
- Remaining known partial items from the earlier audit (C-cover crescent window, balance fine adjuster, balance
  centre .72R) untouched.
