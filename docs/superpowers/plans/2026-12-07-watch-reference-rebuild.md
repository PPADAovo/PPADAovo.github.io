# Reference movement rebuild implementation plan

**Goal:** Restore the visible 3230-derived architecture in the user's movement photograph while retaining connected motion and transparent support plates.

**Architecture:** Keep shared pitch-distance kinematics. Rebuild rotor and bridge geometry in the existing model, with translucent plate faces and an opaque rotor weight. Improve tooth profile through an independently tested module, then validate actual model intersections and browser appearance.

**Tech Stack:** Three.js, node:test, MeshBVH.

**Spec:** User-supplied 3230 photograph and Rolex Oyster Perpetual brochure page 7; internal dimensions are reconstructed, not factory measurements.

## Constraints and review focus
- Only assembled/exploded UI and wheel zoom; retain 0.2 support-plate opacity.
- Rotor rim and machined edges remain identifiable while the plate web reveals the gears.
- Keep connected gears at common pitch distances and axial planes. Apply the shared, documented depth transform to compact the stack without separating mesh pairs.
- Bridge bores must clear shafts, and new outlines must clear moving wheels.
- Do not substitute a different calibre's gold rotor or add decorative screws to imply complexity.

## Tasks
- [x] Add a regression that checks rotor visibility and genuine windowed geometry in exploded mode; run red.
- [x] Rebuild smooth rotor web, rim, bearing, curved bridges and traversing balance support; run geometry regressions.
- [x] Improve tooth engagement profile and test full tooth cycles, without moving pitch centres off contact.
- [x] Verify all tests and compare the actual browser rendering against the reference photograph (86 tests passed after the compact stack, corrected rear layout, bridge contours and stud-clearance changes).
- [x] Reconstruct the new side/top photographs' low stack, C-shaped bridge and four-bearing winding arch; preserve crown alignment and concentric hand posts.
- [ ] Publish, verify public assets and rendered UI, record evidence and remaining measurement limits.

## Review status

Gemini compared actual reference images with the local assembled/exploded renders. Improvements were confirmed, but complete visual fidelity and hidden component completeness were not approved. Additional service-video frames were inspected at 4:20, 6:05 and 6:57. The present revision remains local; unresolved production-layout questions and visual differences are recorded in `docs/watch-drive-reference.md`.

## Follow-up to the new side and rotor-off photographs

- [x] Compact the movement body, retain the crown centre and extend concentric hand posts to their external hand seats.
- [x] Add the compound automatic input stage, derive the four-bearing arch from the winding axes and preserve both winding directions.
- [x] Obtain an actual five-image Gemini review. It identified the opposite balance/stem handedness, weak bridge feet and shallow balance recess.
- [x] Widen the balance bridge feet and add a cut-away recessed seat without increasing the nominal part count.
- [x] Correct the rear-view axis layout with positive-scale geometry and recalculated gear phases. A negative parent scale is rejected because it makes the seconds staff rotate opposite the hand.
- [x] Recheck moving child meshes, all shaft/bridge bores, winding contact phases and actual world-space hand coupling after relocation.
- [x] Capture the corrected browser view and obtain the final focused comparison. Gemini confirms rear handedness and partial bridge-foot improvement; fine joint steps, obscured recess depth and exact dimensions remain unverified.
