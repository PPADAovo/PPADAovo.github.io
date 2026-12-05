# Watch drive and clearance implementation plan

**Goal:** Connect winding, stored mainspring energy, going train and hands; eliminate wheel/pillar interference; show support plates at 20% opacity in exploded view.

**Architecture:** Keep the existing train contact solver. Add one shared winding-gear specification and spring-energy state used by geometry and animation. Test pitch radii, tooth modules, gear planes and swept-circle pillar clearance before rendering. Dimensions remain a reconstruction, not certified Rolex production CAD.

**Tech Stack:** Three.js, ES modules, node:test.

- [ ] Research actual automatic, barrel and winding assemblies; distinguish 31xx service information from 32xx references.
- [ ] Add failing drive/energy/clearance tests and an opacity regression.
- [ ] Add missing rotor pinion, reverser outputs, intermediate compound wheel and winding transmission with one shared gear specification.
- [ ] Connect arbor winding to spring reserve and reserve depletion to the existing train solver; derive hands from the train.
- [ ] Move support pillars outside swept wheels and preserve contact planes in exploded mode.
- [ ] Make structural plates 20% opaque in exploded mode; retain exterior in assembled mode.
- [ ] Run tests, inspect both modes and deploy verified changes.
