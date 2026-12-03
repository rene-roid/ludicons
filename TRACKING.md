# Animation tracking

Goal: an animated version of **every** Lucide icon (2177 canonical icons, lucide-static 1.87.0), shipped as a
single self-contained file per icon that users can copy into their project.

Run `bun run status` for a live count — it reads `src/icons/animated/`. Icons are worked in the same
alphabetical order lucide.dev/icons lists them.

## Infrastructure

- [x] Vite + React + TypeScript project, bun as package manager
- [x] All 2177 base icons vendored: `icons/svg/*.svg` + `src/generated/icons.json` (`bun run sync-icons`)
- [x] Website: searchable grid of every icon, All / Animated / To do tabs, progress bar
- [x] Animated cards get a rainbow border, and the animation plays on hover
- [x] Hero header that morphs into a sticky navbar on scroll; per-letter rainbow "Animated" title
- [x] Private GitHub repo
- [x] Auto-registration of animated icons (drop `<lucide-name>.tsx` into `src/icons/animated/`)
- [ ] Deploy first version
- [ ] "Install" flow (copy/download the single file, or a shadcn-style registry)
- [ ] Per-icon detail view with replay button

## Batch 1 — first 5 icons (5 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 1 | `a-arrow-down` | `a-arrow-down.tsx` | arrow drops in with a small overshoot | ✅ done |
| 2 | `a-arrow-up` | `a-arrow-up.tsx` | arrow rises in with a small overshoot | ✅ done |
| 3 | `a-large-small` | `a-large-small.tsx` | both letters pop up from their baseline, staggered | ✅ done |
| 4 | `activity` | `activity.tsx` | pulse line draws itself left to right | ✅ done |
| 5 | `ad` | `ad.tsx` | frame draws, then the letters rise in | ✅ done |

> `accessibility` is a lucide alias of `person-standing`, so it isn't in the canonical list; the batch follows the
> canonical alphabetical order instead.

## Batch 2 — next 10 icons (15 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 6 | `air-vent` | `air-vent.tsx` | air leaves the vent, flows down and curls out; vent hums; second puff follows | ✅ done |
| 7 | `airplay` | `airplay.tsx` | cast triangle slides up from below, screen pulses as it receives it | ✅ done |
| 8 | `alarm-clock` | `alarm-clock.tsx` | rings: clock rattles, bells get hammered, hands spin a full turn | ✅ done |
| 9 | `alarm-clock-check` | `alarm-clock-check.tsx` | rings, then the check is ticked off (draws) | ✅ done |
| 10 | `alarm-clock-minus` | `alarm-clock-minus.tsx` | rings, then the minus grows out from the center | ✅ done |
| 11 | `alarm-clock-off` | `alarm-clock-off.tsx` | starts ringing, slash strikes through and the ringing stops dead | ✅ done |
| 12 | `alarm-clock-plus` | `alarm-clock-plus.tsx` | rings, then the plus spins in | ✅ done |
| 13 | `alarm-smoke` | `alarm-smoke.tsx` | smoke rises from below into the detector, then its light flashes | ✅ done |
| 14 | `align-center-horizontal` | `align-center-horizontal.tsx` | both boxes start off-center (one high, one low) and snap onto the line | ✅ done |
| 15 | `align-center-vertical` | `align-center-vertical.tsx` | both boxes start off-center (one left, one right) and snap onto the line | ✅ done |

## Batch 3 — next 5 icons (20 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 16 | `align-end-horizontal` | `align-end-horizontal.tsx` | boxes fall onto the floor line, land with a small rebound, staggered | ✅ done |
| 17 | `align-end-vertical` | `align-end-vertical.tsx` | boxes slide right and hit the wall with a small rebound, staggered | ✅ done |
| 18 | `align-horizontal-distribute-center` | `align-horizontal-distribute-center.tsx` | boxes start bunched in the middle and spread to even spacing (centre ticks ride along) | ✅ done |
| 19 | `align-horizontal-distribute-end` | `align-horizontal-distribute-end.tsx` | guides draw top→bottom, then each box snaps its right edge onto its guide | ✅ done |
| 20 | `align-horizontal-distribute-start` | `align-horizontal-distribute-start.tsx` | guides draw top→bottom, then each box snaps its left edge onto its guide | ✅ done |

## Conventions for an animated icon file

- Animations must mean something: things that flow (air, smoke, water) travel in their real direction,
  things that ring shake, symbols get "applied" (drawn / grown / spun in) after the base object reacts.

- File name = lucide icon name (kebab-case); exports a named `<PascalName>Icon` and a default export.
- Zero dependencies besides React: the keyframes live in a `<style>` inside the SVG, scoped by a `la-<name>` class.
- Props: `size`, `animate` (force-play, used by the website cards), plus any SVG props.
- Plays once on hover (entry animation), respects `prefers-reduced-motion`.
- At rest the icon must look identical to the original Lucide icon.
