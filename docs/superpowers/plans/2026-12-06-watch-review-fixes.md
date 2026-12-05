# Watch mechanical review fixes
Goal: correct confirmed Gemini findings and re-review the result.
Architecture: shared seconds-transfer geometry/ratios; constant-length spring curve; stateful reversing clutches and slipping bridle; expanded mesh and sweep checks. Keep reconstructed dimensions explicitly separate from verified Rolex specifications.
Tech: Three.js, node:test, Gemini CLI review.
- [x] Reproduce missing central seconds transmission, ribbon length drift and drive state bounds.
- [x] Implement transmission, hollow coaxial shafts and constant-length ribbon.
- [x] Implement clutch engagement/overrun and charge/slip accounting; harden solver inputs and contact handling.
- [x] Expand interference checks to gear pairs, plates, horizontal shafts and dynamic orientations. Fix detected overlaps rather than hiding them.
- [x] Run regression tests, inspect rendered states and obtain Gemini re-review with full caller context.
- [x] Resolve confirmed review findings; all 52 regression tests pass and local rendered states checked.
- [ ] Deploy and verify public result.

