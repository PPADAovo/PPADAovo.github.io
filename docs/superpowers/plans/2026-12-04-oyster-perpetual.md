# Oyster Perpetual 114300 implementation plan

**Goal:** Replace the generic watch with a reference-based 114300 dark-rhodium visualization and an inspectable 3132 reconstruction.
**Architecture:** Separate pure Three.js geometry/part registry from browser controls. One registry entry per represented physical component, with assembly transforms and reversible inspection materials.
**Tech Stack:** Existing vendored Three.js, native ES modules, node:test, browser verification.
**Spec:** User-approved fourth reference photo, 39 mm 114300, no-date 3132, transparent structural components in exploded view. Current editing checkout must remain untouched.

## Constraints and evidence
- Original proportions and materials where documented; unverified internal geometry is explicitly a reconstruction, not manufacturing CAD.
- Existing rotate, explode, workbench, speed and reduced-motion behavior retained.
- No date mechanism, diver bezel, crown guards or exhibition caseback presented as original equipment.
- Per-part stable IDs and represented component count; never claim complete genuine factory parts count.

## Tasks
- [x] Test registry integrity, assembly restoration, structural transparency, and 8-step seconds.
- [x] Build watch-model.mjs: exterior, 3-piece links, dial, movement, registry and transforms.
- [x] Update graphics.js and scoped watch.css: controls, labels, picking, rendering and mobile layout.
- [x] Run full npm test and inspect desktop/mobile assembled, exploded and workbench views.
- [x] Review changes and provide local preview plus reviewable branch; preserve concurrent upstream work.

## Review focus
- No transform drift on repeated mode changes.
- Transparent surfaces do not hide wheels or trap picking.
- Full dial/bracelet and exploded components fit narrow viewports.
- Reduced-motion controls render immediately.
- Missing WebGL produces a readable fallback.
