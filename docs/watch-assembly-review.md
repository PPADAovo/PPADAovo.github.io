# Watch assembly review — 2026-12-06

The current PPADA model is a generic, no-date automatic watch reconstruction. It is not a complete Rolex 3230 factory parts catalogue, and mesh counts are not a manufacturer BOM. The supplied photos show different watches: use the five-row bracelet, curved lugs, caseback machining and visible movement assemblies as references, without mixing their complications.

Reference: https://newsroom.rolex.com/watchmaking/features/movements and https://assets.rolex.com/api/brochure/en/oyster-perpetual/m126000-0006.pdf . Public photos establish visible assemblies, not hidden production tolerances.

Implemented assemblies: case/lugs/crown/tube/seals; joined crystal/bezel/dial/hands; mainplate and mounting ring; barrel/drum/lid/arbor/mainspring/bridle; going train and coaxial pinions; balance/staff/roller/hairspring/stud/shock setting; escape wheel/pallet/stones/banking pins; winding/reverser/reduction/ratchet/crown wheels; keyless levers, springs and setting wheels; bridges, pillars, seats and jewels; rotor/web/weight/axle/ball-bearing races/cage; caseback/gasket; five-row bracelet/end links/pins/heads and folding clasp/hinges/safety cover.

The new reverser internals are attached to the rotating wheel. Their one-way clutch action is visual geometry, not a contact solver. Winding wheels, mainspring energy, hands and timekeeping remain simplified subsystems; a full mechanically closed, factory-correct simulation is not established. Unknown hidden parts and manufacturing dimensions must not be presented as verified or complete.

## Gemini review

Gemini 4 Neon Medium reviewed supplied movement and viewport source excerpts through the installed Antigravity CLI. Full-source attempts timed out; this was a scoped code review, not an image review or factory certification.

Accepted and corrected: rotor bearing radial/Z alignment and cage holes, rotor-web bore, reverser pawl/pivot contact, setting retainer placement, setting shaft/washer support, bridge pillar reach, view-dependent camera size changes and zoom entering the geometry. Browser tests separately verify responsive fit.

Rejected/qualified findings: structural materials already clone before opacity changes; support transparency must remain disabled by user request; compact rotor offsets are intentional; reduced-motion mode already snapped pose/rotation/zoom, but winding interpolation needed the same treatment. CSS zoom sizing requires browser evidence rather than assuming clientWidth semantics.

The page contains no component-count claims or audit copy. These notes are for maintainers only.
