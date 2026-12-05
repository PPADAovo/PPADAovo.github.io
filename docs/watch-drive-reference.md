# Winding and going-train reconstruction — 2026-12-06

## Sources actually inspected
- [Rolex calibre 3235 brochure](https://www.watchlinks.net/Basel_2016/02_Brochure_Calibre_3235_English.pdf), PDF pages 9, 13, 14: movement exploded view, barrel section and automatic assembly. 3235 is a date calibre; only shared 32xx architecture is used for this no-date model.
- [31xx technical documentation](https://giacatwatch.com/wp-content/uploads/2024/03/Rolex_Movement_Calibre_3130_3185_5.pdf), automatic assembly and component tables: comparative reference, not a 3230 manufacturing specification.
- [Watch Repair Channel 3135 service](https://www.youtube.com/watch?v=nUZ3xB5fI-k), transcript inspected: barrel/arbor/click, dual reversers, keyless works and slipping bridle. Video frames were not reviewed.
- [3230 service video](https://www.youtube.com/watch?v=lBG2fYcxMy0), discovered reference only, not verified frame by frame.

## Component coverage
- Barrel: toothed barrel floor, drum, lid, arbor, inner hook, flat mainspring ribbon, slipping bridle, ratchet, click and click spring.
- Automatic: rotor, bearing races/balls/cage, input pinion, two reversers with internal pawls, separate clutch outputs, reduction wheel/pinion, intermediate wheel/pinion, shafts, jewel seats and upper/lower bridges.
- Going train: centre, third, fourth and escape wheels, coaxial pinions and arbors. Tooth ratios are shared between model and simulation.
- Escapement: escape teeth, pallet fork, two pallet stones, guard, banking pins, balance/roller/impulse stone, hairspring and shock support.
- Keyless/motion works: stem, winding/sliding pinions, crown wheel, setting lever/yoke/jumper/retainer, setting and intermediate wheels, minute wheel/pinion, cannon and hour wheel.

## Behavior and validation
Rotor motion in either direction stores wind through the reversing transmission. Barrel motion consumes stored wind; the solver receives this power and the fourth-wheel movement advances the hands. All meshing gear pairs retain their contact plane in exploded view. Structural plates use opacity 0.2; gears remain opaque.

The fourth wheel now drives a three-wheel central-seconds transmission with two external meshes and unity overall ratio. Hollow central tubes clear the seconds staff. The mainspring preserves a 150-unit rendered centreline length across reserve states, with bounded radial pitch and smooth endpoint growth. It is a geometric ribbon, not an elastic finite-element simulation.

Actual rendered triangle meshes are checked with MeshBVH, including child screw geometry and refitted spring geometry. Tests cover every declared mesh over 48 tooth phases, structural plate pairs, non-coaxial supports, central tubes, and 32 moving assembled/exploded poses. Escapement/click contacts and rigid/coaxial mounts are explicitly scoped separately. These are sampled surface-intersection checks, not continuous solid-volume or manufacturing-tolerance certification.

Reversers track independent clutch backlash and propagate coupled angular deltas through the reduction train. Immutable state snapshots protect charge accounting; bridle slip and barrel travel share the same winding bound with the solver. Unlocking requires the correct balance crossing, beats count actual escape-wheel travel, and unpowered energy-decay regressions guard contact handling.

## Unverified details
Public references do not establish a complete authentic 3230 BOM, all internal dimensions, production tooth counts, exact bridge machining or lubricant clearances. This remains an interactive mechanical reconstruction, not an exact Rolex factory model. No claim of full factory component completeness is made. The right-angle manual winding pair now uses conical tooth geometry checked through a complete sampled tooth cycle; transmission and clutch engagement remain constrained kinematics rather than a full tooth-contact solver.
