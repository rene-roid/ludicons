# Animation tracking

Goal: an animated version of **every** Lucide icon (2212 canonical icons, lucide-static 1.96.0), shipped as a
single self-contained file per icon that users can copy into their project.

Run `bun run status` for a live count — it reads `src/icons/animated/`. Icons are worked in the same
alphabetical order lucide.dev/icons lists them.

## Infrastructure

- [x] Vite + React + TypeScript project, bun as package manager
- [x] All 2212 base icons vendored: `icons/svg/*.svg` + `src/generated/icons.json` (`bun run sync-icons`)
- [x] Website: searchable grid of every icon, All / Animated / To do tabs, progress bar
- [x] Animated icons play once per hover
- [x] Hero header that morphs into a sticky navbar on scroll; per-letter rainbow "Animated" title
- [x] Private GitHub repo
- [x] Auto-registration of animated icons (drop `<lucide-name>.tsx` into `src/icons/animated/`)
- [x] Deploy first version: https://ludicons.vercel.app (per-icon pages, sitemap and share image from `plugins/seo.mjs`)
- [x] "Install" flow (copy/download the single file, or a shadcn-style registry)
- [x] Per-icon detail view with replay button, and a Default / Playful switch where there is a variant

## Batch 1 — first 5 icons (5 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 1 | `a-arrow-down` | `a-arrow-down.tsx` | the downward stroke of the arrow shrinks the A toward its baseline | ✅ done |
| 2 | `a-arrow-up` | `a-arrow-up.tsx` | the upward stroke of the arrow enlarges the A from its baseline | ✅ done |
| 3 | `a-large-small` | `a-large-small.tsx` | the larger A shrinks while the smaller A grows, then both return to their original sizes | ✅ done |
| 4 | `activity` | `activity.tsx` | a wide blank sweeps the heart trace left to right, the new beat drawn right behind it | ✅ done |
| 5 | `ad` | `ad.tsx` | The panel in the frame slides up and out and the next ad follows it in, solid with white letters; it stands for a beat, and the first one comes round again. | ✅ done |

> `accessibility` is a lucide alias of `person-standing`, so it isn't in the canonical list; the batch follows the
> canonical alphabetical order instead.

## Batch 2 — next 10 icons (15 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 6 | `air-vent` | `air-vent.tsx` | the louvre tips one way then the other while two breaths of air pour out and curl away | ✅ done |
| 7 | `airplay` | `airplay.tsx` | Now playing on the TV: the triangle ducks, shoots up into the screen, tips over into a solid play button as the frame closes under it, plays for a moment, and drops back down to its place. | ✅ done |
| 8 | `alarm-clock` | `alarm-clock.tsx` | rings: clock rattles, bells get hammered, hands spin a full turn | ✅ done |
| 9 | `alarm-clock-check` | `alarm-clock-check.tsx` | the alarm rattles, then the check pulls back and ticks into place | ✅ done |
| 10 | `alarm-clock-minus` | `alarm-clock-minus.tsx` | Time taken off: while the clock rings, the minus is wound backwards round the dial like a hand, a turn and a half, and comes to rest level again. | ✅ done |
| 11 | `alarm-clock-off` | `alarm-clock-off.tsx` | the slash retracts and strikes through again as the ringing stops | ✅ done |
| 12 | `alarm-clock-plus` | `alarm-clock-plus.tsx` | The alarm clock rings while its plus turns half way round and comes to rest upright. | ✅ done |
| 13 | `alarm-smoke` | `alarm-smoke.tsx` | Smoke rises into the detector and its sensor lights up solid twice, then drains back to clear. | ✅ done |
| 14 | `align-center-horizontal` | `align-center-horizontal.tsx` | Whatever their size, they stay centred on the line: both boxes close in on it and shoot back out on both sides with their sizes swapped, the long one short and the short one long, then close in again and swap back. | ✅ done |
| 15 | `align-center-vertical` | `align-center-vertical.tsx` | Whatever their size, they stay centred on the line: both boxes close in on it and shoot back out on both sides with their sizes swapped, the long one short and the short one long, then close in again and swap back. | ✅ done |

## Batch 3 — next 5 icons (20 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 16 | `align-end-horizontal` | `align-end-horizontal.tsx` | Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes swapped, the long one short and the short one long, then duck again and swap back. | ✅ done |
| 17 | `align-end-vertical` | `align-end-vertical.tsx` | Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes swapped, the long one short and the short one long, then duck again and swap back. | ✅ done |
| 18 | `align-horizontal-distribute-center` | `align-horizontal-distribute-center.tsx` | The two boxes slim down and draw together, then their lines spread to even distances and the boxes fill out again. | ✅ done |
| 19 | `align-horizontal-distribute-end` | `align-horizontal-distribute-end.tsx` | The two boxes slim down and draw together, then their lines spread to even distances and the boxes fill out again. | ✅ done |
| 20 | `align-horizontal-distribute-start` | `align-horizontal-distribute-start.tsx` | The two boxes slim down and draw together, then their lines spread to even distances and the boxes fill out again. | ✅ done |

## Batch 4 — up to `apple` (53 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 21 | `align-horizontal-justify-center` | `align-horizontal-justify-center.tsx` | Both boxes slim down and pull in tight against the centre line, then ease back out to full size. | ✅ done |
| 22 | `align-horizontal-justify-end` | `align-horizontal-justify-end.tsx` | The boxes slim down and stack up tight against the line, the nearer one first, then ease back to their places. | ✅ done |
| 23 | `align-horizontal-justify-start` | `align-horizontal-justify-start.tsx` | The boxes slim down and stack up tight against the line, the nearer one first, then ease back to their places. | ✅ done |
| 24 | `align-horizontal-space-around` | `align-horizontal-space-around.tsx` | The two lines close in while the box slims down between them, always with the same gap on both sides, then all open out again. | ✅ done |
| 25 | `align-horizontal-space-between` | `align-horizontal-space-between.tsx` | The two boxes draw back against their walls so the gap between them opens wide, then ease out to full size. | ✅ done |
| 26 | `align-start-horizontal` | `align-start-horizontal.tsx` | Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes swapped, the long one short and the short one long, then duck again and swap back. | ✅ done |
| 27 | `align-start-vertical` | `align-start-vertical.tsx` | Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes swapped, the long one short and the short one long, then duck again and swap back. | ✅ done |
| 28 | `align-vertical-distribute-center` | `align-vertical-distribute-center.tsx` | The two boxes slim down and draw together, then their lines spread to even distances and the boxes fill out again. | ✅ done |
| 29 | `align-vertical-distribute-end` | `align-vertical-distribute-end.tsx` | The two boxes slim down and draw together, then their lines spread to even distances and the boxes fill out again. | ✅ done |
| 30 | `align-vertical-distribute-start` | `align-vertical-distribute-start.tsx` | The two boxes slim down and draw together, then their lines spread to even distances and the boxes fill out again. | ✅ done |
| 31 | `align-vertical-justify-center` | `align-vertical-justify-center.tsx` | Both boxes slim down and pull in tight against the centre line, then ease back out to full size. | ✅ done |
| 32 | `align-vertical-justify-end` | `align-vertical-justify-end.tsx` | The boxes slim down and stack up tight against the line, the nearer one first, then ease back to their places. | ✅ done |
| 33 | `align-vertical-justify-start` | `align-vertical-justify-start.tsx` | The boxes slim down and stack up tight against the line, the nearer one first, then ease back to their places. | ✅ done |
| 34 | `align-vertical-space-around` | `align-vertical-space-around.tsx` | The two lines close in while the box slims down between them, always with the same gap on both sides, then all open out again. | ✅ done |
| 35 | `align-vertical-space-between` | `align-vertical-space-between.tsx` | The two boxes draw back against their walls so the gap between them opens wide, then ease out to full size. | ✅ done |
| 36 | `ambulance` | `ambulance.tsx` | A beacon comes up on the cab and flashes twice, the cross on the side swelling with each flash, then it sinks back into the roof. | ✅ done |
| 37 | `ampersand` | `ampersand.tsx` | A pen runs once along the ampersand, writing the line afresh just behind a small break, and finishes with the crossbar. | ✅ done |
| 38 | `ampersands` | `ampersands.tsx` | First one ampersand and then the other is traced over again along its own line. | ✅ done |
| 39 | `amphora` | `amphora.tsx` | squeezed from both sides; the lid pops straight up and tumbles, two puffs of air escape from the mouth, the lid drops back on | ✅ done |
| 40 | `anchor` | `anchor.tsx` | The anchor is raised a little on its chain and lowered again, stirring up the sand as it settles. | ✅ done |
| 41 | `angle` | `angle.tsx` | the upright folds toward the baseline and swings back, sweeping the arc with it | ✅ done |
| 42 | `antenna` | `antenna.tsx` | Getting a signal: a wave sweeps through the elements one after the other, and as each one catches it the signal bars climb beside the mast, one, two, three, full reception. | ✅ done |
| 43 | `anvil` | `anvil.tsx` | in use: a hammer appears, strikes the face twice with sparks flying, the anvil dips and rings, the base thuds | ✅ done |
| 44 | `aperture` | `aperture.tsx` | a photo is taken: the iris opens a touch, snaps shut with a swirl as the camera kicks back and the flash glints, then springs back open | ✅ done |
| 45 | `app-window` | `app-window.tsx` | the window minimises toward the bottom and reopens as the toolbar dividers draw back in | ✅ done |
| 46 | `app-window-mac` | `app-window-mac.tsx` | the window is minimised to the dock and reopens, then its three lights come on one by one (matches app-window) | ✅ done |
| 47 | `app-window-mac-minus` | `app-window-mac-minus.tsx` | Minimised: the whole window is sucked down into its minus, which swells as it swallows it and is all that is left for a moment, and then the window shoots back out of it. | ✅ done |
| 48 | `app-window-mac-plus` | `app-window-mac-plus.tsx` | New window: the plus is pressed, a little window pops up beside it in front of the old one, then opens out until it covers it completely, and its two lights come on. | ✅ done |
| 49 | `app-window-mac-x` | `app-window-mac-x.tsx` | Closed: the X is pressed, and the window comes undone from both sides of it, its outline running back round to the far corner until only the X is left; then it opens again the way it went. | ✅ done |
| 50 | `app-window-minus` | `app-window-minus.tsx` | Minimised: the whole window is sucked down into its minus, which swells as it swallows it and is all that is left for a moment, and then the window shoots back out of it. | ✅ done |
| 51 | `app-window-plus` | `app-window-plus.tsx` | the plus is pressed, a little window pops up beside it and opens out until it covers the old one, then its title bar and dividers come on | ✅ done |
| 52 | `app-window-x` | `app-window-x.tsx` | the X is pressed and the window outline and title bar unzip from it until only the X is left, then it opens again | ✅ done |
| 53 | `apple` | `apple.tsx` | Two bites are taken out of the apple, and it fills back in to whole. | ✅ done |

**Reworked in this batch** (motion used to leave the 24×24 frame and got clipped, and the designs were too samey):

| Icon | New animation |
|------|---------------|
| `align-center-horizontal` | buoys: boxes are pushed off the line and ease back |
| `align-center-vertical` | buoys, sideways |
| `align-end-horizontal` | short box drops onto the floor, the floor gives, the tall box hops |
| `align-end-vertical` | short box slams into the wall, the wall gives, the long box hops |
| `align-horizontal-distribute-center` | springs: each box hangs between its two sticks, which stretch and compress as it is pushed once and eases back (opposite phase) |
| `align-horizontal-distribute-end` | elevators: one box rides its rail up and back, then the other rides down |
| `align-horizontal-distribute-start` | wave: boxes undulate along their rails, the second following the first |

## Batch 5 — up to `arrow-down-left` (73 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 54 | `archive` | `archive.tsx` | overstuffed: squeezed from both sides, the lid pops off and tumbles as air puffs out of the seam, drops back on with a thud | ✅ done |
| 55 | `archive-arrow-down` | `archive-arrow-down.tsx` | lid pops up and the arrow is lifted out, then it dives back in, the box squashes, the lid slams back on and puffs out air | ✅ done |
| 56 | `archive-arrow-up` | `archive-arrow-up.tsx` | The arrow pushes up from inside and lifts the lid off with a puff of air, then sinks back as the lid closes. | ✅ done |
| 57 | `archive-x` | `archive-x.tsx` | The X lifts off the box and comes down hard, and the jolt makes the lid hop once before it closes. | ✅ done |
| 58 | `armchair` | `armchair.tsx` | someone flops in: squashes hard, legs splay, dust puffs at the feet, eases back up | ✅ done |
| 59 | `armenian-dram` | `armenian-dram.tsx` | A pen writes the sign again in one line, strikes the two bars across and lifts away. | ✅ done |
| 60 | `arrow-big-down` | `arrow-big-down.tsx` | The arrow draws back while it fills from the tail, moves off solid the way it points, and empties through the tip as it glides home. | ✅ done |
| 61 | `arrow-big-down-dash` | `arrow-big-down-dash.tsx` | The dash is pulled out and pushed home, filling the arrow solid and sending it on its way, and the fill runs out through the tip as it returns. | ✅ done |
| 62 | `arrow-big-left` | `arrow-big-left.tsx` | The arrow draws back while it fills from the tail, moves off solid the way it points, and empties through the tip as it glides home. | ✅ done |
| 63 | `arrow-big-left-dash` | `arrow-big-left-dash.tsx` | The dash is pulled out and pushed home, filling the arrow solid and sending it on its way, and the fill runs out through the tip as it returns. | ✅ done |
| 64 | `arrow-big-right` | `arrow-big-right.tsx` | The arrow draws back while it fills from the tail, moves off solid the way it points, and empties through the tip as it glides home. | ✅ done |
| 65 | `arrow-big-right-dash` | `arrow-big-right-dash.tsx` | The dash is pulled out and pushed home, filling the arrow solid and sending it on its way, and the fill runs out through the tip as it returns. | ✅ done |
| 66 | `arrow-big-up` | `arrow-big-up.tsx` | The arrow draws back while it fills from the tail, moves off solid the way it points, and empties through the tip as it glides home. | ✅ done |
| 67 | `arrow-big-up-dash` | `arrow-big-up-dash.tsx` | The dash is pulled out and pushed home, filling the arrow solid and sending it on its way, and the fill runs out through the tip as it returns. | ✅ done |
| 68 | `arrow-down` | `arrow-down.tsx` | The arrow pulls in and draws back, stretches out as it shoots off the way it points, and glides home. | ✅ done |
| 69 | `arrow-down-0-1` | `arrow-down-0-1.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 70 | `arrow-down-1-0` | `arrow-down-1-0.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 71 | `arrow-down-a-z` | `arrow-down-a-z.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 72 | `arrow-down-from-line` | `arrow-down-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 73 | `arrow-down-left` | `arrow-down-left.tsx` | The arrow pulls in and draws back, stretches out as it shoots off the way it points, and glides home. | ✅ done |

## Batch 6 — up to `arrow-up-down` (93 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 74 | `arrow-down-narrow-wide` | `arrow-down-narrow-wide.tsx` | tape measures: each bar is tugged and snaps back into its left end, the arrow jolts with each snap, then the bars are pulled out again top to bottom and ease into length | ✅ done |
| 75 | `arrow-down-right` | `arrow-down-right.tsx` | The arrow pulls in and draws back, stretches out as it shoots off the way it points, and glides home. | ✅ done |
| 76 | `arrow-down-to-dot` | `arrow-down-to-dot.tsx` | spring plunger: the arrow coils up, shoots down and pokes the dot, which squashes flat and rings out ripples; the arrow recoils | ✅ done |
| 77 | `arrow-down-to-line` | `arrow-down-to-line.tsx` | trampoline: the arrow hops, drops onto the line, which sags into a V and flings it back; a smaller second landing | ✅ done |
| 78 | `arrow-down-up` | `arrow-down-up.tsx` | both arrows draw back and chase each other half way round a loop, bending through the turn, to trade lanes | ✅ done |
| 79 | `arrow-down-wide-narrow` | `arrow-down-wide-narrow.tsx` | tape measures: the bars snap back into their left end, then are pulled out again top to bottom and ease into length | ✅ done |
| 80 | `arrow-down-z-a` | `arrow-down-z-a.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 81 | `arrow-left` | `arrow-left.tsx` | The arrow pulls in and draws back, stretches out as it shoots off the way it points, and glides home. | ✅ done |
| 82 | `arrow-left-from-line` | `arrow-left-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 83 | `arrow-left-right` | `arrow-left-right.tsx` | both arrows draw back and chase each other half way round a loop, bending through the turn, to trade lanes | ✅ done |
| 84 | `arrow-left-to-line` | `arrow-left-to-line.tsx` | trampoline: the arrow drops onto the wall, which bows into a V and flings it back; a smaller second landing | ✅ done |
| 85 | `arrow-right` | `arrow-right.tsx` | The arrow pulls in and draws back, stretches out as it shoots off the way it points, and glides home. | ✅ done |
| 86 | `arrow-right-from-line` | `arrow-right-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 87 | `arrow-right-left` | `arrow-right-left.tsx` | both arrows draw back and chase each other half way round a loop, bending through the turn, to trade lanes | ✅ done |
| 88 | `arrow-right-to-line` | `arrow-right-to-line.tsx` | trampoline: the arrow drops onto the wall, which bows into a V and flings it back; a smaller second landing | ✅ done |
| 89 | `arrow-up` | `arrow-up.tsx` | The arrow pulls in and draws back, stretches out as it shoots off the way it points, and glides home. | ✅ done |
| 90 | `arrow-up-0-1` | `arrow-up-0-1.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 91 | `arrow-up-1-0` | `arrow-up-1-0.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 92 | `arrow-up-a-z` | `arrow-up-a-z.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 93 | `arrow-up-down` | `arrow-up-down.tsx` | both arrows draw back and chase each other half way round a loop, bending through the turn, to trade lanes | ✅ done |

## Batch 7 — up to `astroid` (113 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 94 | `arrow-up-from-dot` | `arrow-up-from-dot.tsx` | The arrow coils down onto the dot and shoots back up to full height, leaving ripples around the dot. | ✅ done |
| 95 | `arrow-up-from-line` | `arrow-up-from-line.tsx` | reloaded and released: sucked down behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 96 | `arrow-up-left` | `arrow-up-left.tsx` | The arrow pulls in and draws back, stretches out as it shoots off the way it points, and glides home. | ✅ done |
| 97 | `arrow-up-narrow-wide` | `arrow-up-narrow-wide.tsx` | tape measures: each bar is tugged and snaps back into its left end, the arrow jolts with each snap, then the bars are pulled out again and ease into length | ✅ done |
| 98 | `arrow-up-right` | `arrow-up-right.tsx` | The arrow pulls in and draws back, stretches out as it shoots off the way it points, and glides home. | ✅ done |
| 99 | `arrow-up-to-line` | `arrow-up-to-line.tsx` | trampoline: the arrow ducks, leaps up into the line, which bows into a V and flings it back; a smaller second landing | ✅ done |
| 100 | `arrow-up-wide-narrow` | `arrow-up-wide-narrow.tsx` | tape measures: the bars snap back into their left end, then are pulled out again and ease into length | ✅ done |
| 101 | `arrow-up-z-a` | `arrow-up-z-a.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 102 | `arrows-from-axis-dashed-horizontal` | `arrows-from-axis-dashed-horizontal.tsx` | Both arrows are drawn back until they stand on the dashed axis, then shoot out pulling their shafts from it, and the shafts let go behind them. | ✅ done |
| 103 | `arrows-from-axis-dashed-vertical` | `arrows-from-axis-dashed-vertical.tsx` | Both arrows are drawn back until they stand on the dashed axis, then shoot out pulling their shafts from it, and the shafts let go behind them. | ✅ done |
| 104 | `arrows-from-axis-horizontal` | `arrows-from-axis-horizontal.tsx` | Both arrows are drawn back until they stand on the axis, then shoot out pulling their shafts from it, and the shafts let go behind them. | ✅ done |
| 105 | `arrows-from-axis-vertical` | `arrows-from-axis-vertical.tsx` | Both arrows are drawn back until they stand on the axis, then shoot out pulling their shafts from it, and the shafts let go behind them. | ✅ done |
| 106 | `arrows-to-axis-dashed-horizontal` | `arrows-to-axis-dashed-horizontal.tsx` | heat sealer: the arrows clamp down on the dashed axis and hold, the dashes stretch until the gaps close into one seam, then the arrows lift and the dashes spring apart | ✅ done |
| 107 | `arrows-to-axis-dashed-vertical` | `arrows-to-axis-dashed-vertical.tsx` | heat sealer: the arrows clamp down on the dashed axis and hold, the dashes stretch until the gaps close into one seam, then the arrows lift and the dashes spring apart | ✅ done |
| 108 | `arrows-to-axis-horizontal` | `arrows-to-axis-horizontal.tsx` | The arrows draw back as the axis draws in, then press onto it from above and below and squeeze it out to its full length. | ✅ done |
| 109 | `arrows-to-axis-vertical` | `arrows-to-axis-vertical.tsx` | The arrows draw back as the axis draws in, then press onto it from both sides and squeeze it out to its full length. | ✅ done |
| 110 | `arrows-up-from-line` | `arrows-up-from-line.tsx` | double barrel: both arrows are sucked down behind the line, then fire one after the other; the line twangs with each shot | ✅ done |
| 111 | `asterisk` | `asterisk.tsx` | The two slanted strokes swing up into the upright one until a single line is left, and fan out from it again into six arms. | ✅ done |
| 112 | `asterism` | `asterism.tsx` | turning sky: the three stars wheel clockwise round the triangle, each spinning half a turn into the next one's place, easing to a stop | ✅ done |
| 113 | `astroid` | `astroid.tsx` | A small circle rolls once round the shape and draws the four-pointed curve behind it, wiping the old line away ahead of it. | ✅ done |

## Batch 8 — up to `badge-exclamation-point` (133 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 114 | `at-sign` | `at-sign.tsx` | rope trick: the swirl reels in to the stem while the sign winds back, is cast out round the "a" in one whip, cinches it tight and the sign is yanked back and forth | ✅ done |
| 115 | `atom` | `atom.tsx` | An electron swells out of each orbit and runs once round it, the two in opposite directions, redrawing the line behind it. | ✅ done |
| 116 | `audio-lines` | `audio-lines.tsx` | the beat drops: every bar sinks to a stub and holds its breath, then the bass kicks them back past their height in a shockwave from the tallest bar, bouncing twice | ✅ done |
| 117 | `audio-lines-off` | `audio-lines-off.tsx` | pulling the plug: the slash lifts off and the cut bars heal whole, the music plays the beat drop, then the slash slices back down and each bar is cut as it passes and shudders dead | ✅ done |
| 118 | `audio-lines-x` | `audio-lines-x.tsx` | The X is pulled back and the bars play freely, then the X is struck again stroke by stroke and cuts the two bars beside it short. | ✅ done |
| 119 | `audio-waveform` | `audio-waveform.tsx` | The wave falls quiet to an almost flat ripple, then a voice swells it hump by hump in two syllables | ✅ done |
| 120 | `avocado` | `avocado.tsx` | corked: squeezed, the pit squirts up and jams in the neck, the fruit is shaken hard to free it, the pit drops back into its hollow with a plop and the fruit jiggles | ✅ done |
| 121 | `award` | `award.tsx` | Colour is poured down over the medal with a number 1 standing out in white, and runs out again below. | ✅ done |
| 122 | `axe` | `axe.tsx` | lumberjack: heaved back slowly over the shoulder, it hacks down and bites into an unseen log, three wood chips fly off the blade and the handle judders | ✅ done |
| 123 | `axis-3d` | `axis-3d.tsx` | The ticks run back into the corner, a square jumps out and is pulled along the z axis into a solid cube, then pushed flat and back | ✅ done |
| 124 | `azerbaijani-manat` | `azerbaijani-manat.tsx` | The sign is wiped away and a pen writes it again, the arch in one line and then the stem, and lifts away. | ✅ done |
| 125 | `baby` | `baby.tsx` | The baby looks up as its curl of hair unrolls and rolls up again, then looks back at you with a blink. | ✅ done |
| 126 | `backpack` | `backpack.tsx` | The pack fills up solid from the bottom, the slider of its zip runs across and closes it, and it empties again. | ✅ done |
| 127 | `bacon` | `bacon.tsx` | the strip sizzles and buckles in the pan, springs up at an angle and lands with a final spit of grease | ✅ done |
| 128 | `badge` | `badge.tsx` | Ink closes in from the rim until the badge is a solid seal, which makes a quarter turn as a gleam crosses it, then it opens up again from the middle. | ✅ done |
| 129 | `badge-cent` | `badge-cent.tsx` | Ink closes in from the rim until the badge is a solid seal, the cent sign is drawn on it stroke by stroke in white and held, and the seal opens up again from the middle. | ✅ done |
| 130 | `badge-check` | `badge-check.tsx` | Ink closes in from the rim until the badge is a solid seal, the check is ticked on it in white and held, and the seal opens up again from the middle. | ✅ done |
| 131 | `badge-dollar-sign` | `badge-dollar-sign.tsx` | Ink closes in from the rim until the badge is a solid seal, the dollar sign is drawn on it stroke by stroke in white and held, and the seal opens up again from the middle. | ✅ done |
| 132 | `badge-euro` | `badge-euro.tsx` | Ink closes in from the rim until the badge is a solid seal, the euro sign is drawn on it stroke by stroke in white and held, and the seal opens up again from the middle. | ✅ done |
| 133 | `badge-exclamation-point` | `badge-exclamation-point.tsx` | Ink closes in from the rim until the badge is a solid seal, an exclamation mark shoots down it in white and held, and the seal opens up again from the middle. | ✅ done |

## Batch 9 — up to `bangladeshi-taka` (152 / 2177; `balcony` dropped for now, needs human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 134 | `badge-indian-rupee` | `badge-indian-rupee.tsx` | Ink closes in from the rim until the badge is a solid seal, the rupee sign is drawn on it stroke by stroke in white and held, and the seal opens up again from the middle. | ✅ done |
| 135 | `badge-info` | `badge-info.tsx` | The badge turns solid, its "i" unfolds into three lines of text and folds up again, and the badge opens up from the middle. | ✅ done |
| 136 | `badge-japanese-yen` | `badge-japanese-yen.tsx` | Ink closes in from the rim until the badge is a solid seal, the yen sign is drawn on it stroke by stroke in white and held, and the seal opens up again from the middle. | ✅ done |
| 137 | `badge-minus` | `badge-minus.tsx` | The badge fills up solid while its bar draws in, the bar shoots out long and white, and the badge opens up again from the middle. | ✅ done |
| 138 | `badge-percent` | `badge-percent.tsx` | Ink closes in from the rim until the badge is a solid seal, the slash of the percent sign is struck across it and its two dots slide out in white and held, and the seal opens up again from the middle. | ✅ done |
| 139 | `badge-plus` | `badge-plus.tsx` | The plus is pressed in, then its arms shoot out and push ink to the rim until the badge is solid round a white plus, which then clears. | ✅ done |
| 140 | `badge-pound-sterling` | `badge-pound-sterling.tsx` | Ink closes in from the rim until the badge is a solid seal, the pound sign is drawn on it stroke by stroke in white and held, and the seal opens up again from the middle. | ✅ done |
| 141 | `badge-question-mark` | `badge-question-mark.tsx` | The hook of the question mark reels down into its dot and springs back out larger in one sweep before it settles. | ✅ done |
| 142 | `badge-russian-ruble` | `badge-russian-ruble.tsx` | Ink closes in from the rim until the badge is a solid seal, the ruble sign is drawn on it stroke by stroke in white and held, and the seal opens up again from the middle. | ✅ done |
| 143 | `badge-swiss-franc` | `badge-swiss-franc.tsx` | Ink closes in from the rim until the badge is a solid seal, the franc sign is drawn on it stroke by stroke in white and held, and the seal opens up again from the middle. | ✅ done |
| 144 | `badge-turkish-lira` | `badge-turkish-lira.tsx` | Ink closes in from the rim until the badge is a solid seal, the lira sign is drawn on it stroke by stroke in white and held, and the seal opens up again from the middle. | ✅ done |
| 145 | `badge-x` | `badge-x.tsx` | Ink closes in from the rim until the badge is a solid seal, the X is struck across it with two strokes in white and held, and the seal opens up again from the middle. | ✅ done |
| 146 | `baggage-claim` | `baggage-claim.tsx` | The suitcase on the trolley fills up solid with its straps in white, stays marked for a beat, and empties again. | ✅ done |
| 147 | `ball-wave` | `ball-wave.tsx` | beach ball: pushed under the water (a wave-shaped mask hides what is submerged) and held, let go so it shoots up spinning and splashes to both sides, drops back with a squash and bobs on the swell | ✅ done |
| 148 | `balloon` | `balloon.tsx` | The balloon lets its air out and sinks down to the knot, then is blown up again in two breaths. | ✅ done |
| 149 | `ban` | `ban.tsx` | The bar winds back, swings half a turn round the ring and slams shut across it. | ✅ done |
| 150 | `banana` | `banana.tsx` | The peel zips up until the banana is closed, then it is torn open from the tip down, a strip folding out on each side. | ✅ done |
| 151 | `bandage` | `bandage.tsx` | The end of the plaster is rolled back to the pad, then rolled out again and pressed flat. | ✅ done |
| 152 | `bangladeshi-taka` | `bangladeshi-taka.tsx` | A pen comes down and writes the sign in one line, then strikes the bar | ✅ done |

## Batch 10 — up to `beaker` (169 / 2177; `banknote`, `banknote-check`, `banknote-x` dropped for now, need human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 153 | `banknote-arrow-down` | `banknote-arrow-down.tsx` | A slot takes the note in half way, then the arrow pulls it down and out in one go. | ✅ done |
| 154 | `banknote-arrow-up` | `banknote-arrow-up.tsx` | The arrow pushes the note half way up into a slot, and both ease back into place. | ✅ done |
| 155 | `barcode` | `barcode.tsx` | A laser line sweeps down over the stripes and back up, cutting a bright slit through them, and closes. | ✅ done |
| 156 | `barrel` | `barrel.tsx` | The level rises through the barrel from the bottom to the top, stays full for a moment, and is drawn off again. | ✅ done |
| 157 | `baseball` | `baseball.tsx` | The ball is wound back, thrown spinning on its seams, and comes back to the hand at full size. | ✅ done |
| 158 | `baseline` | `baseline.tsx` | The letter soaks up the ink of the line and turns bold, then the ink runs back | ✅ done |
| 159 | `basketball` | `basketball.tsx` | Shot up and away, drops through a hoop and net, bounces back | ✅ done |
| 160 | `bath` | `bath.tsx` | The tap runs, bubbles rise over the rim of the tub one after another and shrink away. | ✅ done |
| 161 | `battery` | `battery.tsx` | Charge fills the case from the left, the terminal lights up, and the power is drawn out through it until the battery is empty again. | ✅ done |
| 162 | `battery-charging` | `battery-charging.tsx` | Charge flows in from the left behind the bolt until the battery is full and its terminal lights up, and flows on out. | ✅ done |
| 163 | `battery-exclamation-point` | `battery-exclamation-point.tsx` | The last bit of charge runs out until the battery is empty, and the exclamation mark hops up and lands. | ✅ done |
| 164 | `battery-full` | `battery-full.tsx` | The three bars swell one after another into a single charge from wall to wall, the terminal lights up, and the charge parts into three bars again. | ✅ done |
| 165 | `battery-low` | `battery-low.tsx` | The last bar swells into the charge that is left, drains right out, comes back, and shrinks to its bar again. | ✅ done |
| 166 | `battery-medium` | `battery-medium.tsx` | The two bars swell one after the other into a solid charge that stops exactly halfway, then parts into two bars again. | ✅ done |
| 167 | `battery-plus` | `battery-plus.tsx` | The plus is pressed in and the charge rises from the bottom until the battery is full, then settles away. | ✅ done |
| 168 | `beach-ball` | `beach-ball.tsx` | The ball turns half round while its middle stripe is coloured in from one end to the other and runs clear again. | ✅ done |
| 169 | `beaker` | `beaker.tsx` | A drop falls in, the liquid turns dark, surges up and bubbles, then clears | ✅ done |

## Batch 11 — up to `between-horizontal-start` (182 / 2177; `bed`, `bed-double`, `bed-single`, `belarusian-ruble`, `bell-electric`, `bell-minus`, `bell-ring` dropped for now, need human input; `balcony` and the `banknote` trio still wait)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 170 | `bean` | `bean.tsx` | A shoot pushes up out of the notch of the bean, opens two seed leaves, and draws back in. | ✅ done |
| 171 | `bean-off` | `bean-off.tsx` | The slash pulls back and the bean sprouts, but the slash comes down through it, the shoot shrinks back and the bean is cut again. | ✅ done |
| 172 | `beef` | `beef.tsx` | Seared dark from below, grill marks and steam | ✅ done |
| 173 | `beef-off` | `beef-off.tsx` | Starts to sear, the slash cuts it in two and the heat drains out | ✅ done |
| 174 | `beer` | `beer.tsx` | Dark beer fills the mug and lifts the foam, then it is drunk in two gulps | ✅ done |
| 175 | `beer-off` | `beer-off.tsx` | Beer rises, the slash cuts it in two and it drains away | ✅ done |
| 176 | `bell` | `bell.tsx` | rung: yanked to one side and let go, the bell swings hard from the top of its dome; at every turn the clapper is flung out and whacks the lip, knocking the bell back with a shiver, each strike weaker, until it hangs still | ✅ done |
| 177 | `bell-check` | `bell-check.tsx` | seen: the bell is yanked and rings, the clapper whacking the lip at every turn; mid-ring the check's long stroke pulls back to its short leg and is flicked out again, and the moment it lands the ringing is calmed and the bell glides to rest | ✅ done |
| 178 | `bell-dot` | `bell-dot.tsx` | The dot hops up and drops back onto the bell, and the knock sets it ringing until it hangs still. | ✅ done |
| 179 | `bell-off` | `bell-off.tsx` | silenced: the slash pulls back and the cuts heal, the bell is yanked and swings; the slash slices down just as it passes upright and it stops dead, cut again: the blow squashes the whole sign, which shivers to a halt, while only the clapper swings on and dies away | ✅ done |
| 180 | `bell-plus` | `bell-plus.tsx` | a reminder is added: the plus is pressed in like a button and springs back out, and the press sets the bell ringing, the clapper whacking the lip at every turn and the bell shivering with each blow | ✅ done |
| 181 | `between-horizontal-end` | `between-horizontal-end.tsx` | a wedge: the chevron winds back and is rammed into the gap, prying the two rows apart (they spread and tip open at its end, clear of its arms); it pulls back out and the rows clack shut | ✅ done |
| 182 | `between-horizontal-start` | `between-horizontal-start.tsx` | a wedge, mirrored: the chevron is rammed in from the left, prying the rows apart, pulls out and they clack shut | ✅ done |

## Batch 12 — up to `bone` (213 / 2177; brings back `balcony`, the `banknote` trio, the beds, `belarusian-ruble`, `bell-electric`, `bell-minus` and `bell-ring`)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 183 | `balcony` | `balcony.tsx` | The two doors part in the middle and swing right out to either side of the doorway, stand wide open for a beat, and are closed again. | ✅ done |
| 184 | `banknote` | `banknote.tsx` | A slot opens above the note, draws it in half way and feeds it back out in three even pulls. | ✅ done |
| 185 | `banknote-check` | `banknote-check.tsx` | A slot draws the note in half way, the check is ticked, and the note is handed back. | ✅ done |
| 186 | `banknote-x` | `banknote-x.tsx` | The note is fed half way into a slot twice and pushed back out each time, and the X comes down on it. | ✅ done |
| 187 | `bed` | `bed.tsx` | A thick cover is drawn along the mattress from the foot to the pillow, lies there for a moment and is turned down again. | ✅ done |
| 188 | `bed-double` | `bed-double.tsx` | A thick solid cover with a white fold is drawn up from the foot to the pillows in one smooth sweep, lies there for a beat and is turned down again. | ✅ done |
| 189 | `bed-single` | `bed-single.tsx` | A thick cover is drawn up from the foot to the pillow, lies there for a moment and is turned down again. | ✅ done |
| 190 | `belarusian-ruble` | `belarusian-ruble.tsx` | A pen writes the letter in one line, then strikes the bar | ✅ done |
| 191 | `bell-electric` | `bell-electric.tsx` | school bell: the button is pushed in and held, one pulse of current runs down the wire, the gong rattles hard on its mount in four strikes while the sound wave is kicked out and redrawn on each one; the button pops back up and the ringing dies | ✅ done |
| 192 | `bell-minus` | `bell-minus.tsx` | hushed: the bell is already ringing hard when the minus is jabbed into it like a button; the ringing stops dead with a shudder and the minus springs back out | ✅ done |
| 193 | `bell-ring` | `bell-ring.tsx` | rung with speed lines: both arcs are wiped back as the bell is yanked, then at each turn of the swing the arc on the side it swings toward draws back out while the other is wiped; both end drawn as the swing dies | ✅ done |
| 194 | `between-vertical-end` | `between-vertical-end.tsx` | a wedge, upright: the chevron is rammed up into the gap, prying the two columns apart; it pulls out and they clack shut | ✅ done |
| 195 | `between-vertical-start` | `between-vertical-start.tsx` | a wedge, upright and mirrored: the chevron is rammed down from the top, prying the columns apart, pulls out and they clack shut | ✅ done |
| 196 | `biceps-flexed` | `biceps-flexed.tsx` | The arm winds back and curls in, the bicep swells up big and is held while two effort lines shoot off it, and it relaxes. | ✅ done |
| 197 | `binary` | `binary.tsx` | One after another the four bits roll over to their other value, 0 to 1 and 1 to 0, and roll on to the one they had. | ✅ done |
| 198 | `binoculars` | `binoculars.tsx` | The eyepieces turn in, the lenses fill with dark glass, a glint sweeps across them, and they clear again. | ✅ done |
| 199 | `biohazard` | `biohazard.tsx` | The core goes dark and the infection creeps out, swelling the whole sign thick and black, then shrinks back | ✅ done |
| 200 | `bird` | `bird.tsx` | The bird bends its legs, stands up tall and sings two notes, lifting its wing on each, then settles. | ✅ done |
| 201 | `birdhouse` | `birdhouse.tsx` | A bird comes up from behind the roof, sings one note and slips back down. | ✅ done |
| 202 | `bitcoin` | `bitcoin.tsx` | A pickaxe strikes the coin twice with sparks, swings away, and a glint twinkles where it struck. | ✅ done |
| 203 | `blend` | `blend.tsx` | The two circles glide further into each other, the shared area turns solid and grows, and they part again. | ✅ done |
| 204 | `blender` | `blender.tsx` | The button is pressed, the drink whirls up the jar in choppy waves, and when the motor stops it drains out and leaves the level line behind. | ✅ done |
| 205 | `blinds` | `blinds.tsx` | The cord is pulled and the bottom slat rises, picking up the others one by one until they are stacked under the rail; then they all drop back into place. | ✅ done |
| 206 | `blocks` | `blocks.tsx` | building blocks: the loose block is picked up, tumbles a quarter turn in the air and drops back into its spot with a thud; the stack jolts | ✅ done |
| 207 | `bluetooth` | `bluetooth.tsx` | A signal goes out on both sides, one wave and then a wider one, and dies away in the same order. | ✅ done |
| 208 | `bluetooth-connected` | `bluetooth-connected.tsx` | The two side dashes back away, waves go out on both sides, and the dashes slide back in and lock into place. | ✅ done |
| 209 | `bluetooth-off` | `bluetooth-off.tsx` | The slash pulls back and a signal starts to go out, then the slash strikes again and the waves die away. | ✅ done |
| 210 | `bluetooth-searching` | `bluetooth-searching.tsx` | The signal on the right fades, one goes out on the left, and it returns to the right, where it stays. | ✅ done |
| 211 | `bolt` | `bolt.tsx` | torqued: the nut is ratcheted on in two hard cranks, each winding back and snapping round with a jolt, then a final strained twist judders it tight | ✅ done |
| 212 | `bomb` | `bomb.tsx` | The fuse is lit and crackles while the bomb fills to a solid black with a gleam, then it fizzles out and empties. | ✅ done |
| 213 | `bone` | `bone.tsx` | The bone is tossed, flips once end over end and glides back into its place. | ✅ done |

## Batch 13 — up to `book-plus` (233 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 214 | `bone-fracture` | `bone-fracture.tsx` | The two halves are set together until the bone is whole, then it cracks along the same line and the lines shoot out. | ✅ done |
| 215 | `book` | `book.tsx` | Three lines of text shoot out of the spine one after another, stop in place across the cover, and are drawn back into the spine. | ✅ done |
| 216 | `book-a` | `book-a.tsx` | The alphabet rolls by on the cover: A, B, C, A | ✅ done |
| 217 | `book-audio` | `book-audio.tsx` | The bars jump with the voice while the progress fills the pages | ✅ done |
| 218 | `book-bookmark` | `book-bookmark.tsx` | The ribbon is pulled out and drops back long and solid | ✅ done |
| 219 | `book-check` | `book-check.tsx` | Ink fills the cover like reading progress, the check flicks on in white, the ink drains | ✅ done |
| 220 | `book-copy` | `book-copy.tsx` | copied: the copy behind is drawn up into the original until the two are one book, the original presses down on it (ka-chunk), and the copy is shoved back out down-left, overshooting while the original recoils | ✅ done |
| 221 | `book-dashed` | `book-dashed.tsx` | The dashes stretch until they join into a finished book, then draw back to their places. | ✅ done |
| 222 | `book-down` | `book-down.tsx` | The arrow dives into the pages and the next one follows, while the pages fill like a progress bar and clear again. | ✅ done |
| 223 | `book-exclamation-point` | `book-exclamation-point.tsx` | The exclamation mark jumps, ink spreads from it over the whole cover, and runs back into it. | ✅ done |
| 224 | `book-headphones` | `book-headphones.tsx` | The cups thump and notes pop up from behind the book on the beat | ✅ done |
| 225 | `book-heart` | `book-heart.tsx` | The heart is pressed like a button, springs up filled solid, beats once more and clears from its middle. | ✅ done |
| 226 | `book-image` | `book-image.tsx` | The sun in the picture sets behind the hill and rises again, bigger and shining, then settles back. | ✅ done |
| 227 | `book-key` | `book-key.tsx` | The key is turned a quarter over with a click and lights up, then is turned back. | ✅ done |
| 228 | `book-lock` | `book-lock.tsx` | The shackle swings open and snaps shut, and ink spreads from the lock over the whole cover. | ✅ done |
| 229 | `book-minus` | `book-minus.tsx` | The minus slides into the spine, shoots out across the whole cover and draws in to its own length. | ✅ done |
| 230 | `book-open` | `book-open.tsx` | Two pages lift off the right side one close behind the other, turn over the spine and settle on the left. | ✅ done |
| 231 | `book-open-check` | `book-open-check.tsx` | finished: the last page lifts and turns over onto the left, passing under the check, the book bumps, then the check is half rubbed out and ticked again with a pop | ✅ done |
| 232 | `book-open-text` | `book-open-text.tsx` | reading on: the right page turns over with its two lines and lands them on the left ones; the new page is blank for a beat, then its lines are written in | ✅ done |
| 233 | `book-plus` | `book-plus.tsx` | The two bars of the plus slide out of the cover and shoot back in to meet in the middle. | ✅ done |

## Batch 14 — up to `bot-plus` (246 / 2177; `book-up`, `book-up-2`, `book-user`, `bookmark-minus`, `bookmark-x`, `bot-message-square` and `bot-minus` dropped for now, need human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 234 | `book-search` | `book-search.tsx` | The magnifying glass leaves its corner, sweeps across the cover while the book closes up behind it, and back in its place it lights up solid. | ✅ done |
| 235 | `book-text` | `book-text.tsx` | The lines scroll off and a pen writes the title again | ✅ done |
| 236 | `book-type` | `book-type.tsx` | The T swells from regular to bold, holds, and slims back down. | ✅ done |
| 240 | `book-x` | `book-x.tsx` | The X is peeled off and slammed down, turning the cover to ink around it | ✅ done |
| 241 | `bookmark` | `bookmark.tsx` | Drawn up short, drops back in solid ink (saved), the ink runs out of the tail | ✅ done |
| 242 | `bookmark-check` | `bookmark-check.tsx` | Same drop, the check flicks on in white | ✅ done |
| 244 | `bookmark-off` | `bookmark-off.tsx` | Same drop, the slash strikes through the solid ribbon and it drains | ✅ done |
| 245 | `bookmark-plus` | `bookmark-plus.tsx` | Same drop, the plus is pressed in, white | ✅ done |
| 247 | `boom-box` | `boom-box.tsx` | The button is pushed, both speakers beat three times and two notes rise from behind the box. | ✅ done |
| 248 | `bot` | `bot.tsx` | The robot tilts its head, its eyes open as two happy arches and its antenna sends out two waves. | ✅ done |
| 249 | `bot-check` | `bot-check.tsx` | The robot tilts its head, the check is flicked out, and its eyes close and open again as two happy arches. | ✅ done |
| 252 | `bot-off` | `bot-off.tsx` | The robot comes to life and tilts its head, then the slash strikes, its eye closes and its antenna droops before it recovers. | ✅ done |
| 253 | `bot-plus` | `bot-plus.tsx` | The plus is given a quarter turn, as if screwed on, while the robot looks down at it. | ✅ done |

## Batch 15 — up to `brackets` (260 / 2177; `bot-x`, `bowling` and `box-dashed` dropped for now, need human input; `book-user`, `bookmark-minus` and `bot-minus` still need human input from batch 14)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 254 | `book-up` | `book-up.tsx` | The arrow shoots up out of the cover and the next one follows, while the pages fill like a progress bar and clear again. | ✅ done |
| 255 | `book-up-2` | `book-up-2.tsx` | The arrow shoots out through the gap in the cover into the distance, and a new one rises out of the pages. | ✅ done |
| 256 | `bookmark-x` | `bookmark-x.tsx` | Same drop, the X slams down white and knocks the ink out | ✅ done |
| 257 | `bot-message-square` | `bot-message-square.tsx` | The robot tilts its head, then its eyes become three typing dots that bounce in a wave, and open again. | ✅ done |
| 259 | `bottle-wine` | `bottle-wine.tsx` | pouring a glass: it tilts back, is tipped right over onto its side and an arc of wine pours from the mouth; it glugs twice (jerks further over and back), then is stood upright as the last of the stream falls away | ✅ done |
| 260 | `bow-arrow` | `bow-arrow.tsx` | archery: the arrow is drawn back along its line, pulling the string into a V while the limbs flex; it trembles at full draw, then lets fly: the arrow streaks out of the top-right corner at full size (it is allowed out of the frame), the string snaps straight and twangs (the empty bow closes at the grip), and a fresh arrow is nocked and slid in from the lower left | ✅ done |
| 261 | `bowl-chopsticks` | `bowl-chopsticks.tsx` | The chopsticks open, pinch the heap of rice, lift it clear of the bowl and set it back down. | ✅ done |
| 263 | `box` | `box.tsx` | The box makes one smooth quarter turn, its front edge going round to the side as the next one comes to the front. | ✅ done |
| 265 | `boxes` | `boxes.tsx` | The three boxes fill up solid one after another from the bottom, then empty in the same order. | ✅ done |
| 266 | `boxes-linked` | `boxes-linked.tsx` | The top box sends a packet down the wire, which fills the bottom box, and gets one back. | ✅ done |
| 267 | `boxing-glove` | `boxing-glove.tsx` | The glove is drawn back and thrown forward, short lines burst around it where it lands, and it returns to guard. | ✅ done |
| 268 | `braces` | `braces.tsx` | Three lines of code are typed between the braces, then they snap shut on it (folded) and open again | ✅ done |
| 269 | `braces-sigma` | `braces-sigma.tsx` | written in: the braces spread while the sigma is quickly rewound along its stroke and written again from its top bar, then they snap shut around it like braces and ease back | ✅ done |
| 270 | `brackets` | `brackets.tsx` | The brackets clap together, then open wide as three values land between them one by one; the values clear and the brackets return. | ✅ done |

## Batch 16 — up to `bubbles` (267 / 2177; `brick-wall`, `brick-wall-fire`, `brick-wall-shield` and `broccoli` dropped at the concept stage, need human input; `brain`, `brain-cog`, `bridge`, `briefcase`, `briefcase-business`, `briefcase-conveyor-belt`, `briefcase-medical`, `briefcase-plus` and `bring-to-front` dropped after review, need human input; the six icons still waiting on human input from batches 14 and 15 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 272 | `brain-circuit` | `brain-circuit.tsx` | the brain draws all its circuits in, holds, then fires them out top to bottom, each pad lighting up big | ✅ done |
| 274 | `brain-off` | `brain-off.tsx` | An idea spreads through the brain until it is all lit, the slash strikes through it, and it draws back in. | ✅ done |
| 286 | `broom` | `broom.tsx` | Two hard sweeps, each sending crumbs flying off (sweep shared with broom-sparkles) | ✅ done |
| 287 | `broom-sparkles` | `broom-sparkles.tsx` | Swept clean and the sparkles pop back; only the long dead tail cut, now in time with broom | ✅ done |
| 288 | `brush` | `brush.tsx` | flicked paint: the loaded brush is cocked back about its grip and flicked forward, the bristles whipping behind; a fat drop of paint flies off the bristles' tip, thrown low along the floor, and splats into a puddle that sits a beat and then shrinks away | ✅ done |
| 289 | `brush-cleaning` | `brush-cleaning.tsx` | Scrubs up a lather: soap bubbles swell on both sides, float and pop | ✅ done |
| 290 | `bubbles` | `bubbles.tsx` | A bubble swells, pops and is blown again; only the dead tail cut | ✅ done |

## Batch 17 — up to `calendar-arrow-right` (275 / 2177; 8 of 20 shipped. Need human input: `building-complex`, `building-complex-plus` and `cable` dropped at the concept stage; `bug-stop`, `bug-x`, `bus-front`, `cake-slice`, `calendar`, `calendar-1`, `calendar-arrow-down`, `calendar-arrow-left` and `calendar-arrow-right` dropped after review. The icons still waiting on human input from batches 14–16 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 291 | `bug` | `bug.tsx` | The bug puts on a spotted coat, scurries two quick strides, then stops and folds the coat away. | ✅ done |
| 292 | `bug-off` | `bug-off.tsx` | The ladybird scurries until the slash cuts it in two mid-stride, then the coat drains away | ✅ done |
| 293 | `bug-play` | `bug-play.tsx` | Play is pressed solid and the ladybird scurries until it comes back out | ✅ done |
| 296 | `building` | `building.tsx` | Night falls down the tower, the windows light up one by one, then the sun comes up | ✅ done |
| 299 | `bus` | `bus.tsx` | Three passengers take their seats, the road runs past underneath, and at the stop they get off. | ✅ done |
| 302 | `cable-car` | `cable-car.tsx` | The cabin glides down and up along its cable and back to its place, hanging back on its arm as it goes. | ✅ done |
| 303 | `cake` | `cake.tsx` | The three candles are lit one after another, flicker once and burn down again to their glow. | ✅ done |
| 305 | `calculator` | `calculator.tsx` | The readout is cleared, three keys are pressed and each adds a digit, then equals, and the answer runs out across the readout. | ✅ done |

## Batch 18 — up to `calendar-x-2` (281 / 2177; 6 of 20 shipped. Need human input: `calendar-arrow-up`, `calendar-chevrons-left`, `calendar-chevrons-right`, `calendar-cog`, `calendar-fold`, `calendar-minus`, `calendar-minus-2`, `calendar-plus` and `calendar-plus-2` dropped at the concept stage, because without a base `calendar` motion their only beat is a generic symbol pop or a dart in a corner; `calendar-check-2`, `calendar-clock`, `calendar-days`, `calendar-heart` and `calendar-x-2` dropped after review. The icons still waiting on human input from batches 14–17 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 308 | `calendar-check` | `calendar-check.tsx` | The page and its tick are turned up over the rings, and the tick is written on the fresh page in one stroke. | ✅ done |
| 319 | `calendar-off` | `calendar-off.tsx` | The slash pulls back, a page is turned up over the rings, and the slash comes down across the fresh one. | ✅ done |
| 322 | `calendar-range` | `calendar-range.tsx` | The range snaps back to its first day and is dragged out again across two weeks to its last day. | ✅ done |
| 323 | `calendar-search` | `calendar-search.tsx` | The glass goes over the days on the page until it finds the one, which grows into a solid square as the glass goes back. | ✅ done |
| 324 | `calendar-sync` | `calendar-sync.tsx` | The two round arrows make one full turn, and as they go round a page is turned up over the rings. | ✅ done |
| 325 | `calendar-x` | `calendar-x.tsx` | The page and its X are turned up over the rings, and the X is drawn on the fresh page stroke by stroke. | ✅ done |

## Batch 19 — up to `carets-from-axis-dashed-horizontal` (289 / 2177; 8 of 20 shipped. Need human input: `calendars`, `candy`, `candy-cane`, `candy-off`, `cannabis`, `cannabis-off`, `captions-off`, `caravan`, `car-taxi-front` and `card-sim` dropped at the concept stage (no motion specific to the object, no room in a full-frame glyph, an -off whose rows don't match the base, a pitch that repeats car's, a symbol-only roof-sign beat, a slide into an invisible slot); `car-front` dropped while building, because its windscreen is only about 1.5u tall inside the strokes, too small for wipers; `car-battery` dropped after two reviews, because no spark shape between the posts read as electricity (crown, flames, handle, lever). The icons still waiting on human input from batches 14–18 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 328 | `camera` | `camera.tsx` | The lens focuses, the shutter is pressed and the flash turns the camera into its negative, then the light clears from the lens outwards. | ✅ done |
| 329 | `camera-off` | `camera-off.tsx` | The slash pulls back and the lens focuses, but the slash comes down across it before a picture is taken. | ✅ done |
| 330 | `can` | `can.tsx` | opened: the peeled-back lid swings down on its hinge, faster and faster, and slaps shut on the rim; the tin jolts under it, holds a beat, and the lid is yanked back open, the tin lifting a little with the pull | ✅ done |
| 331 | `can-soda` | `can-soda.tsx` | The can fills up with soda, bubbles rise through it, and it is emptied down to the last drop. | ✅ done |
| 337 | `cap` | `cap.tsx` | The front panel of the cap is coloured in from the seam, and the colour runs back into the seam. | ✅ done |
| 338 | `captions` | `captions.tsx` | The words are wiped away and new ones are written in their place, word by word. | ✅ done |
| 340 | `car` | `car.tsx` | The car settles back as it pulls away, the dashes of the road run past under its wheels, and it levels out again. | ✅ done |
| 346 | `carets-from-axis-dashed-horizontal` | `carets-from-axis-dashed-horizontal.tsx` | Both carets draw in towards the axis and fill up from it, move out solid past their places and empty through their tips. | ✅ done |

## Batch 20 — up to `certificate` (297 / 2177; 8 of 20 shipped, and `carets-from-axis-dashed-horizontal` retimed with its siblings. Need human input: `carets-to-axis-dashed-horizontal`, `carets-to-axis-dashed-vertical`, `carets-to-axis-horizontal` and `carets-to-axis-vertical` dropped at the concept stage (clap, clamp and seal are already arrows-to-axis's, and the mirror of carets-from reads as leaving the axis); `carrot` (corner-to-corner glyph with no room to pull or swing, and a bite or snap breaks it apart); `carton` and `carton-off` (a pour leaves the frame, a shake is can-soda's, a crumple of a one-path box is jelly); `case-lower`, `case-sensitive` and `case-upper` (changing case needs a glyph morph; a hop is generic); `certificate` (stamping the seal repeats calendar-check, the ribbon can only swing ±5°); `cast` dropped after six blind reviews, because no way for the wave to reach the screen read cleanly (bridging the gap, sliding into the frame, shrinking to a dash, fading as an arc). The icons still waiting on human input from batches 14–19 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 347 | `carets-from-axis-dashed-vertical` | `carets-from-axis-dashed-vertical.tsx` | Both carets draw in towards the axis and fill up from it, move out solid past their places and empty through their tips. | ✅ done |
| 348 | `carets-from-axis-horizontal` | `carets-from-axis-horizontal.tsx` | Both carets draw in towards the axis and fill up from it, move out solid past their places and empty through their tips. | ✅ done |
| 349 | `carets-from-axis-vertical` | `carets-from-axis-vertical.tsx` | Both carets draw in towards the axis and fill up from it, move out solid past their places and empty through their tips. | ✅ done |
| 360 | `cassette-tape` | `cassette-tape.tsx` | The reels open up and show their spokes, turn together as the tape plays, and close again as they stop. | ✅ done |
| 362 | `castle` | `castle.tsx` | Dusk comes down over the castle while its windows and then its gate light up one after another, and day breaks again. | ✅ done |
| 363 | `cat` | `cat.tsx` | The cat's ears prick up and its eyes open wide, then it relaxes and gives a slow blink. | ✅ done |
| 364 | `cctv` | `cctv.tsx` | The camera looks up, sweeps slowly down across the scene with its light pulsing twice, and goes back to its post. | ✅ done |
| 365 | `cctv-off` | `cctv-off.tsx` | The slash pulls back and the camera starts its sweep with its light on, then the slash comes down across it. | ✅ done |

## Batch 21 — up to `chart-no-axes-combined` (313 / 2177; 16 of 20 shipped. Need human input, all dropped at the concept stage: `chart-area` (one closed outline: a fill or wipe is a redraw, a stretch is a scale pulse, and moving its peaks needs a path morph, which is not cross-browser); `chart-bell-curve` (a change of spread needs a non-uniform scale that distorts the stroke, a slide is generic and ringing is a pun on the name); `chart-gantt` (rescheduling is a staggered sideways shift of floating bars, the align-distribute wave, with no dependency lines drawn to cause it); `chart-no-axes-combined` (the trend line floats about 5.6u above the bars and never touches them, so nothing links the two). The icons still waiting on human input from batches 14–20 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 368 | `chart-bar` | `chart-bar.tsx` | Bar chart race: balls reel the bars in to the start line, then race them out with a lead change | ✅ done |
| 369 | `chart-bar-big` | `chart-bar-big.tsx` | Same race with the bars themselves loaded solid with ink | ✅ done |
| 370 | `chart-bar-decreasing` | `chart-bar-decreasing.tsx` | Same balls, bowled out one by one, each running out of steam sooner | ✅ done |
| 371 | `chart-bar-increasing` | `chart-bar-increasing.tsx` | Same balls, bowled out one by one, each further than the last | ✅ done |
| 372 | `chart-bar-stacked` | `chart-bar-stacked.tsx` | Pulled in, then built up part by part: solid first part, second part pushed out of it | ✅ done |
| 374 | `chart-candlestick` | `chart-candlestick.tsx` | Live trading as before, now a candle is solid while its price falls and hollow while it rises | ✅ done |
| 375 | `chart-column` | `chart-column.tsx` | Live figures: the columns glide to new values twice and settle on their own again. | ✅ done |
| 376 | `chart-column-big` | `chart-column-big.tsx` | Both columns drop to the axis and shoot up again solid, the short one first and the tall one past it, and then the ink runs out of them. | ✅ done |
| 377 | `chart-column-decreasing` | `chart-column-decreasing.tsx` | a fat trend arrow comes down and knocks the columns down as it passes | ✅ done |
| 378 | `chart-column-increasing` | `chart-column-increasing.tsx` | a fat trend arrow is struck upward and every column shoots up after it | ✅ done |
| 379 | `chart-column-stacked` | `chart-column-stacked.tsx` | Both stacks drop to the axis and are built again part by part, the lower parts shooting up solid and the upper parts pushed out on top of them. | ✅ done |
| 381 | `chart-line` | `chart-line.tsx` | A data point runs back down the line to the axis, then plots it again in one bold run over the peak and through the dip, and swells on the final high. | ✅ done |
| 382 | `chart-network` | `chart-network.tsx` | The nodes light up solid one after another along the links and a new node joins at the open end | ✅ done |
| 383 | `chart-no-axes-column` | `chart-no-axes-column.tsx` | Live figures: the columns glide to new values twice and settle on their own again. | ✅ done |
| 384 | `chart-no-axes-column-decreasing` | `chart-no-axes-column-decreasing.tsx` | trend arrow comes down and knocks the columns down (matches chart-column-decreasing) | ✅ done |
| 385 | `chart-no-axes-column-increasing` | `chart-no-axes-column-increasing.tsx` | trend arrow struck upward, columns shoot up after it (matches chart-column-increasing) | ✅ done |

## Batch 22 — up to `chevron-first` (321 / 2177; 8 of 20 shipped after two blind rounds. Need human input, all dropped at the concept stage: `chart-no-axes-gantt` (like chart-gantt: rescheduling is a sideways shift of floating bars with nothing drawn to cause it); `chart-quadrant` (dots moving between quadrants have no cause, and a shuffle of identical dots is invisible); `chart-scatter` (3u dots changing value read as flicker or drift); `cheese` (a bite is apple's mask, a cut can't heal, smell lines are generic flow); `chef-hat` (full-height, and the crown and walls are one path, so a puff is a whole-icon squash); `cherry` (the cherries touch each other and both frame edges, so they can't swing or clack); `chess-bishop`, `chess-king`, `chess-knight`, `chess-pawn`, `chess-queen` and `chess-rook` (full-height pieces: no room to lift, hop or topple, and a sideways slide is generic). The icons still waiting on human input from batches 14–21 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 388 | `chart-pie` | `chart-pie.tsx` | The slice pops out as before, now filling up solid from its tip | ✅ done |
| 390 | `chart-radar` | `chart-radar.tsx` | scored again: the profile is pulled in along the spokes to half its size, holds, then each corner shoots back out along its own spoke to its score, one after another round the web from the top, the outline stretching after it | ✅ done |
| 392 | `chart-spline` | `chart-spline.tsx` | a marker reels the curve in to its first point, then plots it again over the hump and dip up to the end | ✅ done |
| 393 | `check` | `check.tsx` | The long stroke is drawn back into the corner like a pen, flicked out in one go, and the tick settles into place. | ✅ done |
| 394 | `check-check` | `check-check.tsx` | Both ticks are drawn back into their corners, then flicked out one after the other. | ✅ done |
| 395 | `check-line` | `check-line.tsx` | The tick is drawn back and flicked out in one go, and the line under it is struck across after it. | ✅ done |
| 405 | `chevron-down` | `chevron-down.tsx` | The chevron draws back, then shoots down with a long shaft streaming out behind it, a full arrow for a moment, and the shaft is reeled in as it returns. | ✅ done |
| 406 | `chevron-first` | `chevron-first.tsx` | The chevron draws back, shoots all the way back to the start with a shaft behind it, knocks the bar on a little, and both come home. | ✅ done |

## Batch 23 — up to `chevrons-to-axis-horizontal` (338 / 2177; 17 of 20 shipped. Need human input, dropped after review: `chevrons-down-up-offset` and `chevrons-right-left-offset` (the two chevrons' lanes overlap by 2u: any move forward brings the arms level into a zigzag, turning them in place makes them cross, and drawing them back reads as moving the wrong way); `chevrons-left-right-ellipsis` (identical 2px dots shifted one place look the same before and after at 24px; fading them, swallowing them into a chevron's tip and shoving them along with the chevron all read as a shimmer or a lump on the chevron); the icons still waiting on human input from batches 14–22 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 407 | `chevron-last` | `chevron-last.tsx` | The chevron draws back, shoots all the way on to the end with a shaft behind it, knocks the bar on a little, and both come home. | ✅ done |
| 408 | `chevron-left` | `chevron-left.tsx` | The chevron draws back, then shoots to the left with a long shaft streaming out behind it, a full arrow for a moment, and the shaft is reeled in as it returns. | ✅ done |
| 409 | `chevron-right` | `chevron-right.tsx` | The chevron draws back, then shoots to the right with a long shaft streaming out behind it, a full arrow for a moment, and the shaft is reeled in as it returns. | ✅ done |
| 410 | `chevron-up` | `chevron-up.tsx` | The chevron draws back, then shoots up with a long shaft streaming out behind it, a full arrow for a moment, and the shaft is reeled in as it returns. | ✅ done |
| 411 | `chevrons-down` | `chevrons-down.tsx` | Both chevrons draw back, the front one shoots down, the back one catches it up, and together they glide home. | ✅ done |
| 412 | `chevrons-down-up` | `chevrons-down-up.tsx` | Fold: lines of text show, the chevrons clap shut into an X over them | ✅ done |
| 414 | `chevrons-from-axis-dashed-horizontal` | `chevrons-from-axis-dashed-horizontal.tsx` | The axis bursts open into thick solid block(s) and throws the chevrons outward, then closes | ✅ done |
| 415 | `chevrons-from-axis-dashed-vertical` | `chevrons-from-axis-dashed-vertical.tsx` | The axis bursts open into thick solid block(s) and throws the chevrons outward, then closes | ✅ done |
| 416 | `chevrons-from-axis-horizontal` | `chevrons-from-axis-horizontal.tsx` | The axis bursts open into thick solid block(s) and throws the chevrons outward, then closes | ✅ done |
| 417 | `chevrons-from-axis-vertical` | `chevrons-from-axis-vertical.tsx` | The axis bursts open into thick solid block(s) and throws the chevrons outward, then closes | ✅ done |
| 418 | `chevrons-left` | `chevrons-left.tsx` | Both chevrons draw back, the front one shoots to the left, the back one catches it up, and together they glide home. | ✅ done |
| 419 | `chevrons-left-right` | `chevrons-left-right.tsx` | Unfold: close into a diamond, spring apart and lines of text open between them | ✅ done |
| 421 | `chevrons-right` | `chevrons-right.tsx` | Both chevrons draw back, the front one shoots to the right, the back one catches it up, and together they glide home. | ✅ done |
| 422 | `chevrons-right-left` | `chevrons-right-left.tsx` | Fold: lines of text show, the chevrons clap shut into an X over them | ✅ done |
| 424 | `chevrons-to-axis-dashed-horizontal` | `chevrons-to-axis-dashed-horizontal.tsx` | The axis rises like dough, the chevrons press it flat from both sides | ✅ done |
| 425 | `chevrons-to-axis-dashed-vertical` | `chevrons-to-axis-dashed-vertical.tsx` | The axis rises like dough, the chevrons press it flat from both sides | ✅ done |
| 426 | `chevrons-to-axis-horizontal` | `chevrons-to-axis-horizontal.tsx` | The axis rises like dough, the chevrons press it flat from both sides | ✅ done |

## Batch 24 — up to `circle-check-big` (353 / 2177; 15 of 20 shipped after four blind rounds. Need human input: `chocolate-bar` (full-height bar drawn as one path: snapping a square off can't heal for the loop, pushing it up out of the wrapper opens a gap and repeats amphora's pop, a bite is apple's), `church` (no bell is drawn, a door swing is a 4u hinge castle already owns, and buildings don't move), `cinema` (pressing the play triangle is the play icon's beat, a screen flicker is generic, and the audience isn't drawn) and `circle` (a spin is invisible, a press squash is jelly with no room to dip, a compass redraw is generic), all dropped at the concept stage; `chevrons-up` dropped after review, because the one-slot march read as a twitch in all four rounds, retimed, as a slower rigid belt and with the new chevron kept clear (its siblings chevrons-down, -left and -right are left as batch 23 shipped them). The icons still waiting on human input from batches 14–23 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 427 | `chevrons-to-axis-vertical` | `chevrons-to-axis-vertical.tsx` | The axis rises like dough, the chevrons press it flat from both sides | ✅ done |
| 429 | `chevrons-up-down` | `chevrons-up-down.tsx` | The chevrons close into a diamond, spring apart with folded lines between them, and the lines fold away smoothly as they come home. | ✅ done |
| 432 | `cigarette` | `cigarette.tsx` | tapping off the ash: held by the filter, the cigarette is tapped twice, its lit end jerking down; on the second tap the ash at the tip breaks off and falls away, fading, while the smoke curls up; then a new tip of ash builds back up round the end, starting as a short stroke | ✅ done |
| 433 | `cigarette-off` | `cigarette-off.tsx` | put out: the slash pulls back and the cigarette heals whole; it is tapped like cigarette and lifted for a second tap, but the slash strikes back through it, slamming it flat, and the smoke is snuffed, both wisps flying off the top at once; only then does the smoke curl slowly back | ✅ done |
| 436 | `circle-arrow-down` | `circle-arrow-down.tsx` | The arrow draws back and runs out down under the rim, while the next one follows it in and slows down in the middle. | ✅ done |
| 437 | `circle-arrow-down-left-exit` | `circle-arrow-down-left-exit.tsx` | The arrow is drawn back inside and the ring closes behind it, then the ring opens again and the arrow glides out to its corner. | ✅ done |
| 438 | `circle-arrow-down-right-exit` | `circle-arrow-down-right-exit.tsx` | The arrow is drawn back inside and the ring closes behind it, then the ring opens again and the arrow glides out to its corner. | ✅ done |
| 439 | `circle-arrow-left` | `circle-arrow-left.tsx` | The arrow draws back and runs out to the left under the rim, while the next one follows it in and slows down in the middle. | ✅ done |
| 440 | `circle-arrow-right` | `circle-arrow-right.tsx` | The arrow draws back and runs out to the right under the rim, while the next one follows it in and slows down in the middle. | ✅ done |
| 441 | `circle-arrow-up` | `circle-arrow-up.tsx` | The arrow draws back and runs out up under the rim, while the next one follows it in and slows down in the middle. | ✅ done |
| 442 | `circle-arrow-up-left-exit` | `circle-arrow-up-left-exit.tsx` | The arrow is drawn back inside and the ring closes behind it, then the ring opens again and the arrow glides out to its corner. | ✅ done |
| 443 | `circle-arrow-up-right-exit` | `circle-arrow-up-right-exit.tsx` | The arrow is drawn back inside and the ring closes behind it, then the ring opens again and the arrow glides out to its corner. | ✅ done |
| 444 | `circle-bounce` | `circle-bounce.tsx` | the bounce again: the ball hangs at the top of its flight, falls back down beside its trail faster and faster, eating the trail up until it is gone, hits the floor and squashes, then flies back up to its place, slowing, while the trail is drawn out again from its start behind it | ✅ done |
| 445 | `circle-check` | `circle-check.tsx` | Ink closes in until the badge is solid, the tick is flicked out in white, and the badge opens up again. | ✅ done |
| 446 | `circle-check-big` | `circle-check-big.tsx` | The tick is drawn back as ink closes in from the ring, flicked out again white on the solid badge, and the badge opens up again from the middle. | ✅ done |

## Batch 25 — up to `circle-fading-check` (370 / 2177; 17 of 20 shipped after four blind rounds. Need human input, all dropped at the concept stage: `circle-dot` (a record or radio dot: a spin is invisible with the dot centred in a round ring, a select is a 4px dot popping, a record-light swell becomes an inner ring merging with the outline); `circle-divide` (the bar can only stretch or be redrawn and the 2px dots be shoved up and down, which reads as flicker; a bar stretched to the ring reads as θ); `circle-equal` (= has no action: sliding the bars apart is a generic slide, changing their lengths and levelling them reads as "the lines change length", tilting them into a wedge means nothing). The icons still waiting on human input from batches 14–24 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 447 | `circle-chevron-down` | `circle-chevron-down.tsx` | The chevron draws back and shoots down with a shaft behind it, an arrow for a moment, then comes back to its place. | ✅ done |
| 448 | `circle-chevron-left` | `circle-chevron-left.tsx` | The chevron draws back and shoots to the left with a shaft behind it, an arrow for a moment, then comes back to its place. | ✅ done |
| 449 | `circle-chevron-right` | `circle-chevron-right.tsx` | The chevron draws back and shoots to the right with a shaft behind it, an arrow for a moment, then comes back to its place. | ✅ done |
| 450 | `circle-chevron-up` | `circle-chevron-up.tsx` | The chevron draws back and shoots up with a shaft behind it, an arrow for a moment, then comes back to its place. | ✅ done |
| 451 | `circle-chevrons-down` | `circle-chevrons-down.tsx` | The two chevrons leave down under the rim one after the other, and the next pair comes in behind them and slows into place. | ✅ done |
| 452 | `circle-chevrons-left` | `circle-chevrons-left.tsx` | The two chevrons leave to the left under the rim one after the other, and the next pair comes in behind them and slows into place. | ✅ done |
| 453 | `circle-chevrons-right` | `circle-chevrons-right.tsx` | The two chevrons leave to the right under the rim one after the other, and the next pair comes in behind them and slows into place. | ✅ done |
| 454 | `circle-chevrons-up` | `circle-chevrons-up.tsx` | The two chevrons leave up under the rim one after the other, and the next pair comes in behind them and slows into place. | ✅ done |
| 455 | `circle-dashed` | `circle-dashed.tsx` | The dashes draw back, then chase each other round the ring and stretch until they join into one whole circle, which holds for a beat and breaks up into dashes again. | ✅ done |
| 456 | `circle-dashed-check` | `circle-dashed-check.tsx` | done: the tick is pulled part way back toward its corner and pressed down, then flicked out, kicking up, and the flick seals the pending ring: its dashes stretch forward until they meet and the ring is whole; it holds, then breaks back into dashes | ✅ done |
| 458 | `circle-dollar-sign` | `circle-dollar-sign.tsx` | The sign is written again in one bold sweep, the bar strikes down through it, and the rim of the coin swells with the blow and eases back. | ✅ done |
| 460 | `circle-dot-dashed` | `circle-dot-dashed.tsx` | The dashes chase each other round the ring until they join into a whole circle, the dot swells into a big solid one as if selected, and then both settle back. | ✅ done |
| 461 | `circle-ellipsis` | `circle-ellipsis.tsx` | The dots swing upright and open out into a menu, one line swells as it is picked, and the menu folds back into dots. | ✅ done |
| 463 | `circle-euro` | `circle-euro.tsx` | The sign is written again in one bold sweep, the bar strikes across it, and the rim of the coin swells with the blow and eases back. | ✅ done |
| 464 | `circle-exclamation-point` | `circle-exclamation-point.tsx` | Ink closes in until the badge is solid as the exclamation mark drops into it in white, and it opens up again. | ✅ done |
| 465 | `circle-fading-arrow-up` | `circle-fading-arrow-up.tsx` | The progress ring goes round once, and as it stops the arrow leaves at the top and the next one rises into its place. | ✅ done |
| 466 | `circle-fading-check` | `circle-fading-check.tsx` | The progress ring goes round once while the tick is drawn back, and as it stops the tick is flicked out in one stroke. | ✅ done |

## Batch 26 — up to `circle-letter-p-off` (389 / 2177; 19 of 20 shipped after five blind rounds. Need human input: `circle-letter-p-off`, dropped after review, because while the slash crosses the flooded button the white P under it reads as a scrambled B or R, and letting go before the slash reaches the P makes the strike too fast to see. The icons still waiting on human input from batches 14–25 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 467 | `circle-fading-play` | `circle-fading-play.tsx` | The progress ring goes round once while the triangle fills up; as it stops, play kicks forward and the ink runs out through the tip. | ✅ done |
| 468 | `circle-fading-plus` | `circle-fading-plus.tsx` | The plus is pressed in and sends the dashed ring round once, then its arms shoot out and settle. | ✅ done |
| 469 | `circle-gauge` | `circle-gauge.tsx` | The needle sinks to zero, sweeps to the end of the scale filling the dial behind it, and eases back to its reading as the dial empties. | ✅ done |
| 470 | `circle-letter-a` | `circle-letter-a.tsx` | Ink closes in from the ring until the A stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 471 | `circle-letter-b` | `circle-letter-b.tsx` | Ink closes in from the ring until the B stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 472 | `circle-letter-c` | `circle-letter-c.tsx` | Ink closes in from the ring until the C stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 473 | `circle-letter-d` | `circle-letter-d.tsx` | Ink closes in from the ring until the D stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 474 | `circle-letter-e` | `circle-letter-e.tsx` | Ink closes in from the ring until the E stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 475 | `circle-letter-f` | `circle-letter-f.tsx` | Ink closes in from the ring until the F stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 476 | `circle-letter-g` | `circle-letter-g.tsx` | Ink closes in from the ring until the G stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 477 | `circle-letter-h` | `circle-letter-h.tsx` | Ink closes in from the ring until the H stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 478 | `circle-letter-i` | `circle-letter-i.tsx` | Ink closes in from the ring until the I stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 479 | `circle-letter-j` | `circle-letter-j.tsx` | Ink closes in from the ring until the J stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 480 | `circle-letter-k` | `circle-letter-k.tsx` | Ink closes in from the ring until the K stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 481 | `circle-letter-l` | `circle-letter-l.tsx` | Ink closes in from the ring until the L stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 482 | `circle-letter-m` | `circle-letter-m.tsx` | Ink closes in from the ring until the M stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 483 | `circle-letter-n` | `circle-letter-n.tsx` | Ink closes in from the ring until the N stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 484 | `circle-letter-o` | `circle-letter-o.tsx` | Ink closes in from the ring until the O stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 485 | `circle-letter-p` | `circle-letter-p.tsx` | Ink closes in from the ring until the P stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |

## Batch 27 — up to `circle-pound-sterling` (407 / 2177; 18 of 20 shipped after four blind rounds. Need human input, both dropped at the concept stage: `circle-pause` (‖ has no action of its own: the bars can only slide, stretch, lean or be pressed, which reads as a nudge, a pulse or a wobble, a freeze is invisible, and turning them into the play triangle needs a third edge and changes the icon); `circle-percent` (like circle-divide: the slash can only be redrawn or tilted and the 2px dots shoved, which reads as flicker, and swapping the dots round the centre runs them into the slash's ends). The icons still waiting on human input from batches 14–26 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 486 | `circle-letter-q` | `circle-letter-q.tsx` | Ink closes in from the ring until the Q stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 487 | `circle-letter-r` | `circle-letter-r.tsx` | Ink closes in from the ring until the R stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 488 | `circle-letter-s` | `circle-letter-s.tsx` | Ink closes in from the ring until the S stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 489 | `circle-letter-t` | `circle-letter-t.tsx` | Ink closes in from the ring until the T stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 490 | `circle-letter-u` | `circle-letter-u.tsx` | Ink closes in from the ring until the U stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 491 | `circle-letter-v` | `circle-letter-v.tsx` | Ink closes in from the ring until the V stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 492 | `circle-letter-w` | `circle-letter-w.tsx` | Ink closes in from the ring until the W stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 493 | `circle-letter-x` | `circle-letter-x.tsx` | Ink closes in from the ring until the X stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 494 | `circle-letter-y` | `circle-letter-y.tsx` | Ink closes in from the ring until the Y stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 495 | `circle-letter-z` | `circle-letter-z.tsx` | Ink closes in from the ring until the Z stands in white on a solid button, holds for a beat, and opens up again from the middle. | ✅ done |
| 496 | `circle-list` | `circle-list.tsx` | flicked: the ring is a round window onto a long list: the rows are pulled down a little, then scroll up three rows and coast to a stop, each row fading out whole as it nears the top of the window while the next rows fade in from the bottom | ✅ done |
| 497 | `circle-minus` | `circle-minus.tsx` | Ink closes in while the minus draws in, the bar shoots out long and white, and the button opens up again. | ✅ done |
| 498 | `circle-off` | `circle-off.tsx` | The slash is pulled back and the ring lights up solid, then the slash slices the light in two and it goes out along the cut. | ✅ done |
| 501 | `circle-person-arms-spread` | `circle-person-arms-spread.tsx` | The arms sink as the ring opens and runs down with them, then sweep up as the ring closes at the top, and come to rest spread wide. | ✅ done |
| 502 | `circle-pile` | `circle-pile.tsx` | The six balls are drawn in tight, the pile is given a third of a turn, and they open out again into the same stack. | ✅ done |
| 503 | `circle-play` | `circle-play.tsx` | The triangle fills up and gives a kick, the progress runs once round the ring, and both run out again. | ✅ done |
| 504 | `circle-plus` | `circle-plus.tsx` | The plus is pressed in, its arms shoot out and push ink to the ring until the button is solid, and the ink clears from the middle. | ✅ done |
| 505 | `circle-pound-sterling` | `circle-pound-sterling.tsx` | The sign is written again in one bold sweep, the bars strike across it, and the rim of the coin swells with the blow and eases back. | ✅ done |

## Batch 28 — up to `clipboard-clock` (413 / 2177; 6 of 20 shipped after four blind rounds. Need human input, dropped at the concept stage: `circle-slash` (a short slash in a ring can only be redrawn, tilted or slid, and ban owns the stamp and the deadbolt), `circle-slash-2` (a corner-to-corner slash over a whole ring has nothing to interrupt, so retracting and re-striking it is a slash leaving and coming back for no reason), `circle-small` (a bare circle, like `circle`), `circle-stop` (like circle-pause, the square has no action of its own), `clef-alto`, `clef-bass` and `clef-treble` (no staff is drawn, a beat bob is a generic music wiggle and writing the clef is a redraw), `clipboard-clock` (a corner clock with 1.7u hands); dropped after review: `circle-power` (the ring whirling round the pressed stem read as a loading spinner turning into letters, and a press with the stem leaping back was a few pixels), `circle-x` (the head shake was a barely visible wiggle, the stamp's lifted, turned X read as circle-slash), `circle-question-mark` (in four rounds every lean was called timid or a wiggle, and turning the hook alone left it off its dot), `citrus` (the juice read as specks or a blob and the squeeze as the icon shrinking, since a scale thins the strokes), `clipboard` and `clipboard-check` (the clip pushed into the board read as a tab pressed like a button, and there is no room to lift it open). The icons still waiting on human input from batches 14–27 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 511 | `circle-speed-lines` | `circle-speed-lines.tsx` | The ring is drawn back and gathers its speed lines in, then shoots forward with the lines streaming away behind it until they come to rest. | ✅ done |
| 512 | `circle-star` | `circle-star.tsx` | The star is pressed in, springs back filling with solid ink, shines for a beat, and the ink drains away. | ✅ done |
| 514 | `circle-user` | `circle-user.tsx` | The frame closes in round the head until it is a solid badge with a light avatar, stays lit for a beat and opens up again. | ✅ done |
| 515 | `circle-user-round` | `circle-user-round.tsx` | The frame closes in round the head until it is a solid badge with a light avatar, stays lit for a beat and opens up again. | ✅ done |
| 517 | `circuit-board` | `circuit-board.tsx` | each trace runs into its pad, which lights up solid, holds and fires the current back out to the edge | ✅ done |
| 519 | `clapperboard` | `clapperboard.tsx` | action!: the clapper stick is raised a touch, then slammed shut about its hinge until it lies flat on the board; the clack knocks the slate down, it stays shut a beat and the stick is lifted back open | ✅ done |

## Batch 29 — up to `clock-7` (424 / 2177; 11 of 20 shipped after three blind rounds. Need human input, all dropped at the concept stage, because the base `clipboard` (dropped in batch 28) has no motion for them to share: `clipboard-paste` and `clipboard-copy` (the arrow can only be drawn back and shot out of, or into, the slot in the board's side, which is circle-arrow-out's mechanism, and copy alone is a generic dart); `clipboard-pen` and `clipboard-pen-line` (writing needs ink that must vanish again for the loop, so it is a redraw or a fade, and without ink the pen only wiggles or taps); `clipboard-list` (2px bullets can't carry a story, rewriting the rows is a redraw and circle-list owns the scroll); `clipboard-minus`, `clipboard-plus`, `clipboard-x` and `clipboard-type` (a centre symbol on a still board can only pop, spin in, be stamped or be struck, batch 18's generic symbol beat). The icons still waiting on human input from batches 14–28 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 535 | `clock` | `clock.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 536 | `clock-1` | `clock-1.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 537 | `clock-10` | `clock-10.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 538 | `clock-11` | `clock-11.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 539 | `clock-12` | `clock-12.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 540 | `clock-2` | `clock-2.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 541 | `clock-3` | `clock-3.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 542 | `clock-4` | `clock-4.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 543 | `clock-5` | `clock-5.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 544 | `clock-6` | `clock-6.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 545 | `clock-7` | `clock-7.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |

## Batch 30 — up to `cloud-hail` (438 / 2177; 14 of 20 shipped after four blind rounds. Need human input, all dropped at the concept stage: `closed-caption` (the CC letters have no action: typing them is a redraw, a press-and-flood repeats circle-letter's, and roll-up is captions'); `cloud` (one soft outline drawn as one path: a drift is a generic slide across a full-width frame, a billow needs stand-ins with a non-uniform scale, which reads as jelly or shrinking, and a bob is a generic bounce); `cloud-backup` (the history arrow is two arcs of different radii and a line round no single centre, so turning it sweeps through the cloud's outline, and redrawing it is a redraw); `cloud-cog` (an 8-tooth cog's turn is invisible at 24px); `cloud-fog` (the mist lines can only slide past each other or be wiped through, and lowering the cloud onto them is a causeless sag); `cloud-hail` (the hailstones are 2px dots and there is no ground for them to bounce off). The icons still waiting on human input from batches 14–29 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 546 | `clock-8` | `clock-8.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 547 | `clock-9` | `clock-9.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 548 | `clock-arrow-down` | `clock-arrow-down.tsx` | The arrow draws back and pushes off down, and the long hand sweeps once round the dial backwards with a band of ink trailing behind it. | ✅ done |
| 549 | `clock-arrow-left` | `clock-arrow-left.tsx` | The arrow draws back and pushes off left, and the long hand sweeps once round the dial backwards with a band of ink trailing behind it. | ✅ done |
| 550 | `clock-arrow-right` | `clock-arrow-right.tsx` | The arrow draws back and pushes off right, and the long hand sweeps once round the dial with a band of ink trailing behind it. | ✅ done |
| 551 | `clock-arrow-up` | `clock-arrow-up.tsx` | The arrow draws back and pushes off up, and the long hand sweeps once round the dial with a band of ink trailing behind it. | ✅ done |
| 552 | `clock-check` | `clock-check.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, and the check is flicked out as it comes to rest. | ✅ done |
| 553 | `clock-exclamation-point` | `clock-exclamation-point.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, and the exclamation mark shoots down to full length as it comes to rest. | ✅ done |
| 554 | `clock-fading` | `clock-fading.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, which closes up as the hand comes to rest on the time shown. | ✅ done |
| 555 | `clock-plus` | `clock-plus.tsx` | The plus is pressed in, and the long hand sweeps once round the dial with a band of ink trailing behind it. | ✅ done |
| 559 | `cloud-check` | `cloud-check.tsx` | the tick is flicked and the cloud fills up solid (saved), then clears over the top | ✅ done |
| 561 | `cloud-download` | `cloud-download.tsx` | Downloading: the cloud fills up solid from the top while one white arrow after another streams down through the ink; then the ink runs out of the bottom and the last arrow is let down into place (cloud-upload the other way round) | ✅ done |
| 562 | `cloud-drizzle` | `cloud-drizzle.tsx` | drizzle: column after column, left, middle, right, the drops stream down two places at a steady rain speed, new drops growing out of the cloud and the lowest shrinking away at the foot of the column, never fading | ✅ done |
| 563 | `cloud-exclamation-point` | `cloud-exclamation-point.tsx` | the cloud pulls the mark up inside, then strikes it down like a bolt and kicks up with the shot | ✅ done |

## Batch 31 — up to `columns-2` (453 / 2177; 15 of 20 shipped after six blind rounds. Need human input: `cloudy` (two clouds: the only motions are a parallax drift, a generic slide in a full-width frame as with `cloud`, or a bob or billow, which reads as jelly); `clover` (the four-leaf outline is one path filling the frame and the stem runs corner to corner, so a sway or twirl throws it out of the frame and the leaves can't fold); `club` (a card suit has no action: a spin means nothing, a slam is a whole-icon squash, a flip is fake 3D); `coins` (two overlapping coins fill the frame, a flat spin is invisible or fake 3D, and the 4u "1" numerals are too small to strike); all dropped at the concept stage; and `coffee`, dropped after four blind reviews: the steam lines are only 2u long, so any swap of old steam for new passed through dots, a fade read as a grey smudge, and the full-height mug has too little room for a clunk that sells it. The icons still waiting on human input from batches 14–30 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 566 | `cloud-lightning` | `cloud-lightning.tsx` | The bolt is drawn up into the cloud, cracks down again, blinks once and stays, while the cloud lifts a little. | ✅ done |
| 567 | `cloud-moon` | `cloud-moon.tsx` | The shadow slides off the moon until it is full, and slides back over it until it is a crescent again. | ✅ done |
| 568 | `cloud-moon-rain` | `cloud-moon-rain.tsx` | The shadow slides off the moon until it is full while the rain comes down, and slides back until it is a crescent again. | ✅ done |
| 569 | `cloud-off` | `cloud-off.tsx` | The slash is pulled back and the cloud heals and fills up solid, then the slash strikes and the ink drains away from the cut. | ✅ done |
| 570 | `cloud-rain` | `cloud-rain.tsx` | it pours: drizzle's dash flow with long streaks, each column's streaks running down two places, draining into the foot while the next grows out of the cloud | ✅ done |
| 571 | `cloud-rain-wind` | `cloud-rain-wind.tsx` | driving rain, lashed by a gust: the wind drops and the streaks fall a little straighter, then a gust whips them 16° further over about their tops where they leave the cloud; they flutter there, pressed over, and swing slowly back as it dies | ✅ done |
| 572 | `cloud-snow` | `cloud-snow.tsx` | The flakes drift down out of the cloud slowly, swaying a little, and settle where they started. | ✅ done |
| 573 | `cloud-sun` | `cloud-sun.tsx` | The sun draws in its rays and sinks behind the cloud, then rises again and its rays shoot out one after another. | ✅ done |
| 574 | `cloud-sun-rain` | `cloud-sun-rain.tsx` | The sun sinks behind the cloud and the rain comes down, then the sun rises again and its rays shoot out one after another. | ✅ done |
| 575 | `cloud-sync` | `cloud-sync.tsx` | arrows chase round, running white through the cloud as it fills solid, then it clears | ✅ done |
| 576 | `cloud-upload` | `cloud-upload.tsx` | arrow shoots in, cloud goes solid with white arrows streaming up through it, the next arrow is raised | ✅ done |
| 580 | `code` | `code.tsx` | The brackets close in and open up, and three short lines of code are typed between them and run off again. | ✅ done |
| 581 | `code-xml` | `code-xml.tsx` | The slash is drawn up out of the way as the brackets close in, then it is struck down between them and they open again. | ✅ done |
| 583 | `cog` | `cog.tsx` | The cog winds back a little, then ratchets round in four hard clicks, one tooth at a time. | ✅ done |
| 585 | `columns-2` | `columns-2.tsx` | Ink runs down the two columns one after another, leaving a white gutter, and runs out through the floor. | ✅ done |

## Batch 32 — up to `copy` (460 / 2177; 7 of 20 shipped after four blind rounds. Need human input: `columns-3-cog` (an 8-tooth corner cog's turn is invisible at 24px, as with cloud-cog, so it would be columns-3 with a still badge); `combine` (the top-right brackets have no clear role, and merging them, darting the arrow into the square or carrying the top-left square along the arrow all need a three-step plot or move a same-size copy of a square); `command` (a one-path ⌘ with no action: a press is a dip or a shrink, a quarter turn spins a 4-fold-symmetric shape, tracing the loops is a redraw); `component` (four identical diamonds: a quarter turn of the group spins a symmetric figure, and pulling them apart and snapping them back is biohazard's burst); `cone` (a full-frame geometric solid: a spin about its axis is invisible, tipping throws the apex out of the frame, a press is a squash pulse); `construction` (the stub posts carry no lamps to flash, the full-width barrier can't be set down or rocked without a causeless bump, and marching the stripes reads as a loading bar); `contact` and `contact-round` (a page flip is fake 3D or a same-size copy, a swing from the rings is a ≤5° tilt in a full frame, peekaboo is circle-user's and a scroll is circle-list's); `container` (a full-frame isometric box with no room to lift or drop and its doors on a skewed face); all dropped at the concept stage; and, dropped after review, `columns-4` (the dividers are 4.5u apart, so any drag bunched them into a grey barcode), `columns-3` (after two designs its dividers still doubled against the walls and each other), and `columns-2-plus-left` and `columns-2-plus-right` (after two designs and four rounds, a tapped plus read as a pulse, and pushing it in through the wall to knock the divider parked the divider beside the far wall, where it doubled into one bar). The icons still waiting on human input from batches 14–31 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 593 | `compass` | `compass.tsx` | The needle turns solid, swings back, sweeps round once and slows down onto its bearing. | ✅ done |
| 595 | `computer` | `computer.tsx` | The screen lights up from a line, two lines of text are typed on it, and the picture closes back to a line. | ✅ done |
| 596 | `concierge-bell` | `concierge-bell.tsx` | The plunger is pressed once and two sound waves ring out from each side of the bell and die away. | ✅ done |
| 602 | `contrast` | `contrast.tsx` | The half disc turns solid, turns once round the dial and opens up again as it comes to rest. | ✅ done |
| 603 | `cookie` | `cookie.tsx` | chomp: the crumbs fly back in and the bite closes into a whole cookie, it is tipped back, then a bite is chomped out of its edge in one go, the cookie jerks and the crumbs spray out of the hole | ✅ done |
| 604 | `cooking-pot` | `cooking-pot.tsx` | The pot fills with soup, bubbles rise and the steam lifts the lid gently twice, then the soup goes down. | ✅ done |
| 605 | `copy` | `copy.tsx` | The front sheet slides onto the one behind, ink runs down over the page, and the copy is pulled off solid and laid in its place. | ✅ done |

## Batch 33 — 20 agents in parallel, by family instead of alphabetically (712 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 275 | `briefcase` | `briefcase.tsx` | The handle is pushed in and a written document shoots up out of the top, is read, drops back, handle comes up (paper leaves the frame on purpose) | ✅ done |
| 276 | `briefcase-business` | `briefcase-business.tsx` | Handle pushed in like briefcase, a chart shoots up and its three bars climb, then it drops back | ✅ done |
| 277 | `briefcase-conveyor-belt` | `briefcase-conveyor-belt.tsx` | The rollers turn and the belt carries the case off at one end while the next one comes in at the other and stops exactly in its place. | ✅ done |
| 278 | `briefcase-medical` | `briefcase-medical.tsx` | Handle pushed in like briefcase, a big solid heart shoots up and beats twice with the cross | ✅ done |
| 279 | `briefcase-plus` | `briefcase-plus.tsx` | Handle pushed in like briefcase, a blank page shoots up and every press of the plus adds a line | ✅ done |
| 302 | `calendar` | `calendar.tsx` | A corner of the page is picked up and one leaf is turned up over the rings, giving the calendar a small tug, and a fresh page lies there. | ✅ done |
| 303 | `calendar-1` | `calendar-1.tsx` | the page and its 1 are turned up over the rings; a new 1 drops from under the header onto the fresh page with a thud | ✅ done |
| 304 | `calendar-arrow-down` | `calendar-arrow-down.tsx` | the arrow lifts a little, then plunges as the last page swings back down from the rings and slaps flat | ✅ done |
| 305 | `calendar-arrow-left` | `calendar-arrow-left.tsx` | the arrow draws back, then darts left as the last page swings back down and slaps flat | ✅ done |
| 306 | `calendar-arrow-right` | `calendar-arrow-right.tsx` | the arrow draws back, then darts right as the page is turned up to the next one | ✅ done |
| 307 | `calendar-arrow-up` | `calendar-arrow-up.tsx` | the arrow dips, then shoots up and throws the page up over the rings | ✅ done |
| 309 | `calendar-check-2` | `calendar-check-2.tsx` | The page is turned up over the rings while the tick draws back, and the tick is flicked out again as the fresh page lies down. | ✅ done |
| 310 | `calendar-chevrons-left` | `calendar-chevrons-left.tsx` | the chevrons draw back and rush left while two pages in a row swing back down | ✅ done |
| 311 | `calendar-chevrons-right` | `calendar-chevrons-right.tsx` | the chevrons draw back and rush right while two pages in a row are turned up | ✅ done |
| 312 | `calendar-clock` | `calendar-clock.tsx` | The clock's hands run round, and on the way the page is turned up over the rings to the next day. | ✅ done |
| 752 | `file` | `file.tsx` | The corner of the page is peeled wide open, two lines of text run out across it, and they run off again as the corner folds back. | ✅ done |
| 753 | `file-archive` | `file-archive.tsx` | the zip pull runs up the page, is yanked down and the page falls open behind it in a deep dark V, then the seam closes tooth by tooth | ✅ done |
| 754 | `file-axis-3d` | `file-axis-3d.tsx` | a square fills the corner of the axes, is pulled out into a solid 3D cube, folds back into the origin and the axes shoot out again | ✅ done |
| 755 | `file-badge` | `file-badge.tsx` | The medal is lifted and pressed onto the page, turning solid as its ribbon drops open, then opens up to a ring again. | ✅ done |
| 756 | `file-box` | `file-box.tsx` | the lid pops straight up off the box, showing the dark inside, hangs there and drops back on with a thud | ✅ done |
| 757 | `file-braces` | `file-braces.tsx` | a solid ball of data swells between the braces and shoves them apart, then they clamp down and squeeze it out of existence | ✅ done |
| 758 | `file-braces-corner` | `file-braces-corner.tsx` | as file-braces: a ball of data swells between the braces, then they clamp shut on it | ✅ done |
| 759 | `file-chart-column` | `file-chart-column.tsx` | Bar chart race: the bars fatten up and a big number runs through the chart from left to right, each bar shooting up as the last one falls away; then they slim down on today's values. | ✅ done |
| 760 | `file-chart-column-increasing` | `file-chart-column-increasing.tsx` | Built up storey by storey: the bars drop to nothing and a solid staircase is raised out of the foot of the page instead, wall to wall, one step at a time: all of it goes up, then the last two steps again, then the last one alone to the top. It stands there, sinks back, and the three bars shoot up in its place. | ✅ done |
| 761 | `file-chart-line` | `file-chart-line.tsx` | Plotted: a solid data point swells at the end of the line and runs back down it, swallowing it, then races forward again through the dip and up to the high, plotting the line behind it while the area under it fills in solid; then the ink sinks away and the point goes back into the tip. | ✅ done |
| 762 | `file-chart-pie` | `file-chart-pie.tsx` | the slice is pressed in, turns solid and shoots out of the pie, which kicks back; it hangs out and slides home | ✅ done |
| 763 | `file-check` | `file-check.tsx` | Ink closes in until the page is solid, the check is ticked on it in white, and the page opens up again from the middle. | ✅ done |
| 764 | `file-check-corner` | `file-check-corner.tsx` | The tick draws back as ink closes in on the page, is flicked out in one stroke, and the page opens up again from the middle. | ✅ done |
| 765 | `file-clock` | `file-clock.tsx` | The clock's hands run back a full turn as the page's outline breaks up into dashes, then sweep forward and draw the page in again. | ✅ done |
| 766 | `file-code` | `file-code.tsx` | The two brackets draw apart, close together into one solid diamond, and open back into code. | ✅ done |
| 832 | `folder` | `folder.tsx` | The front of the folder leans open, a page rises from behind it and sinks back in, and the front closes up into the outline. | ✅ done |
| 833 | `folder-archive` | `folder-archive.tsx` | The zip pull runs up the teeth, the folder swings open along the zip, falls shut, and is zipped back down. | ✅ done |
| 834 | `folder-bookmark` | `folder-bookmark.tsx` | Saved: the ribbon is reeled up into the top edge, shoots back down longer and solid with a jolt, then the ink drains up | ✅ done |
| 835 | `folder-check` | `folder-check.tsx` | The check is drawn back and flicked out, and from its corner ink floods the whole folder and then clears again. | ✅ done |
| 836 | `folder-clock` | `folder-clock.tsx` | The clock's hands run back a full turn as the folder's outline breaks up into dashes, then sweep forward and draw the folder in again. | ✅ done |
| 837 | `folder-closed` | `folder-closed.tsx` | The front of the folder leans open, a page rises from behind it and sinks back in, and the front closes up to its line. | ✅ done |
| 838 | `folder-code` | `folder-code.tsx` | The brackets part, a text cursor blinks between them, leans over and becomes the slash of </>, then they close | ✅ done |
| 839 | `folder-cog` | `folder-cog.tsx` | The cog ratchets round three clicks and winds a page up out of the folder a notch at a time, then turns back as the page slides in. | ✅ done |
| 840 | `folder-dot` | `folder-dot.tsx` | The dot presses in and ink spreads from it over the whole folder, leaving the dot white, then draws back into the dot. | ✅ done |
| 841 | `folder-down` | `folder-down.tsx` | The arrow draws back and drives down, ink comes down behind it like progress until the folder is full, and runs out through the foot. | ✅ done |
| 842 | `folder-git` | `folder-git.tsx` | The line is drawn in from both sides into the commit, which closes up solid, then runs out again as the commit opens up. | ✅ done |
| 843 | `folder-git-2` | `folder-git-2.tsx` | The commit rides its branch back into the main line, which swells solid, and a solid commit shoots back out along the branch | ✅ done |
| 844 | `folder-heart` | `folder-heart.tsx` | The heart closes up solid from its outline, beats twice, and opens up again. | ✅ done |
| 845 | `folder-input` | `folder-input.tsx` | The arrow backs out through the gap, charges inside and the gate drops shut behind it, then opens to let it back to the door | ✅ done |
| 846 | `folder-kanban` | `folder-kanban.tsx` | A card moves across the board: it comes loose from the first column, is carried under the middle one and is taken in by the last. | ✅ done |
| 847 | `folder-key` | `folder-key.tsx` | The key is wound back and turned, the front of the folder leans open, and then it closes into the outline as the key turns home. | ✅ done |
| 848 | `folder-lock` | `folder-lock.tsx` | The shackle springs open and a page slides up out of the folder; it slides back in, the shackle closes, and the lock fills up solid and drains again. | ✅ done |
| 849 | `folder-minus` | `folder-minus.tsx` | The minus opens into a list of three lines, and the top and bottom lines are wiped away until only the minus is left. | ✅ done |
| 899 | `git-branch` | `git-branch.tsx` | the tip commit runs back down its branch into the base commit, then splits off it and races out again, pulling the branch behind it | ✅ done |
| 900 | `git-branch-minus` | `git-branch-minus.tsx` | the minus jabs into the base commit and the branch is sucked back into the trunk; the minus slides home as it regrows | ✅ done |
| 901 | `git-branch-plus` | `git-branch-plus.tsx` | same run back while the plus is lifted and tilted; the plus slams down and the blow shoots the new commit and branch out | ✅ done |
| 902 | `git-commit-horizontal` | `git-commit-horizontal.tsx` | The history moves on: the old commit slides off along the line and a new one comes in solid, stops in the middle and opens into the ring. | ✅ done |
| 903 | `git-commit-vertical` | `git-commit-vertical.tsx` | The history moves on: the old commit slides down off the line and a new one comes in solid from the top, stops in the middle and opens into the ring. | ✅ done |
| 904 | `git-compare` | `git-compare.tsx` | both commits draw back, then race round the loop and trade places | ✅ done |
| 905 | `git-compare-arrows` | `git-compare-arrows.tsx` | both arrows draw back to their own commit, then shoot round the corner and knock the opposite commit back | ✅ done |
| 906 | `git-fork` | `git-fork.tsx` | the two copies slide together and sink into the original; one commit climbs out and splits in two along the bar | ✅ done |
| 907 | `git-graph` | `git-graph.tsx` | the newest commits roll back (left into the one below, right onto the trunk), then climb out again one after the other | ✅ done |
| 908 | `git-merge` | `git-merge.tsx` | The branch commit fills up, drops along the line into the merge commit, which swells and gets a check, then returns to size. | ✅ done |
| 909 | `git-merge-conflict` | `git-merge-conflict.tsx` | the commit runs up to merge, rams the X aside, and the X snaps back and throws it home | ✅ done |
| 910 | `git-pull-request` | `git-pull-request.tsx` | The request line is drawn back, shoots across the gap into the base commit and fills it up solid, then lets go as the ink closes up. | ✅ done |
| 966 | `handbag` | `handbag.tsx` | The handle is laid down and picked up again, and the bag fills solid as it is lifted. | ✅ done |
| 1098 | `letter-a` | `letter-a.tsx` | The letter is written over in bold, stroke by stroke, and slims back to its normal weight. | ✅ done |
| 1099 | `letter-b` | `letter-b.tsx` | The letter is written over in bold, stroke by stroke, and slims back to its normal weight. | ✅ done |
| 1100 | `letter-c` | `letter-c.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1101 | `letter-d` | `letter-d.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1102 | `letter-e` | `letter-e.tsx` | The letter is written over in bold, stroke by stroke, and slims back to its normal weight. | ✅ done |
| 1103 | `letter-f` | `letter-f.tsx` | The letter is written over in bold, stroke by stroke, and slims back to its normal weight. | ✅ done |
| 1104 | `letter-g` | `letter-g.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1105 | `letter-h` | `letter-h.tsx` | The letter is written over in bold, stroke by stroke, and slims back to its normal weight. | ✅ done |
| 1106 | `letter-i` | `letter-i.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1107 | `letter-j` | `letter-j.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1108 | `letter-k` | `letter-k.tsx` | The letter is written over in bold, stroke by stroke, and slims back to its normal weight. | ✅ done |
| 1109 | `letter-l` | `letter-l.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1110 | `letter-m` | `letter-m.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1111 | `letter-n` | `letter-n.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1112 | `letter-o` | `letter-o.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1113 | `letter-p` | `letter-p.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1114 | `letter-q` | `letter-q.tsx` | The letter is written over in bold, stroke by stroke, and slims back to its normal weight. | ✅ done |
| 1115 | `letter-r` | `letter-r.tsx` | The letter is written over in bold, stroke by stroke, and slims back to its normal weight. | ✅ done |
| 1116 | `letter-s` | `letter-s.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1118 | `letter-t` | `letter-t.tsx` | The letter is written over in bold, stroke by stroke, and slims back to its normal weight. | ✅ done |
| 1119 | `letter-u` | `letter-u.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1120 | `letter-v` | `letter-v.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1121 | `letter-w` | `letter-w.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1122 | `letter-x` | `letter-x.tsx` | The letter is written over in bold, stroke by stroke, and slims back to its normal weight. | ✅ done |
| 1123 | `letter-y` | `letter-y.tsx` | The letter is written over in bold, stroke by stroke, and slims back to its normal weight. | ✅ done |
| 1124 | `letter-z` | `letter-z.tsx` | The letter is written over in bold, in one sweep, and slims back to its normal weight. | ✅ done |
| 1147 | `list` | `list.tsx` | lines are reeled in to stubs, then each bullet draws back and knocks its line out again, down the list | ✅ done |
| 1148 | `list-check` | `list-check.tsx` | The tick and the rows are drawn back, then the tick flicks and the rows shoot out again one after another from the bottom up. | ✅ done |
| 1149 | `list-checks` | `list-checks.tsx` | checks and rows draw back; the first check flicks and fires its row, the next row follows, the second check fires the last | ✅ done |
| 1150 | `list-chevrons-down-up` | `list-chevrons-down-up.tsx` | chevrons clap together and slam the outer rows shut onto the middle one, a single line holds, then opens out | ✅ done |
| 1151 | `list-chevrons-up-down` | `list-chevrons-up-down.tsx` | rows gather onto the middle one, then the chevrons shoot apart and the rows burst open, stretched wide for a beat | ✅ done |
| 1152 | `list-clock` | `list-clock.tsx` | hands wind back a turn as the rows are reeled in, then three strong ticks each fire a row out | ✅ done |
| 1153 | `list-collapse` | `list-collapse.tsx` | rows roll up to one line, the chevrons swing down open and the rows drop out again, then the chevrons swing back | ✅ done |
| 1154 | `list-end` | `list-end.tsx` | The first row slides into the pipe, runs down and round the bend while the others move up a place, and comes out through the arrowhead as the new last row. | ✅ done |
| 1155 | `list-filter` | `list-filter.tsx` | rows lift and pour down one slot each, narrowing; the last drips out and a fresh wide row opens at the top | ✅ done |
| 1156 | `list-filter-plus` | `list-filter-plus.tsx` | same pour, and the pressed plus shoots a fresh row out into the empty top slot | ✅ done |
| 1157 | `list-indent-decrease` | `list-indent-decrease.tsx` | The middle row moves in a step and the chevron pulls it back out to the margin. | ✅ done |
| 1158 | `list-indent-increase` | `list-indent-increase.tsx` | The chevron moves in a step and pushes the middle row along in front of it, then lets it come back. | ✅ done |
| 1159 | `list-minus` | `list-minus.tsx` | the minus jabs the middle row off the list, the outer rows close the gap, then part as the row slides back in | ✅ done |
| 1186 | `luggage` | `luggage.tsx` | The pull-out handle is pushed down into the case and drawn up again to its full length. | ✅ done |
| 1240 | `message-circle` | `message-circle.tsx` | The bubble pops up and a voice runs through it as four bars rising and falling, then dies away. | ✅ done |
| 1241 | `message-circle-check` | `message-circle-check.tsx` | The tick is flicked in, a second tick joins it and the bubble turns solid round both: read. | ✅ done |
| 1242 | `message-circle-code` | `message-circle-code.tsx` | A slash is struck between the brackets and drives them apart, making the full sign for code, then runs out as they close again. | ✅ done |
| 1243 | `message-circle-dashed` | `message-circle-dashed.tsx` | Two lines are written and the dashes join up round the bubble, gap after gap, then open again the same way. | ✅ done |
| 1244 | `message-circle-dashed-check` | `message-circle-dashed-check.tsx` | Approved: the tick is flicked so hard that it runs on into the outline, up at the corner, and from there the line seals itself both ways round the draft; where the two ends meet, at the tail, ink wells up and fills it, white tick on solid. Then it drains back out through the tail and the outline breaks up into dashes again. | ✅ done |
| 1245 | `message-circle-exclamation-point` | `message-circle-exclamation-point.tsx` | Ink closes in until the bubble is solid and at once the exclamation mark shoots down it in white; then it opens up again. | ✅ done |
| 1246 | `message-circle-heart` | `message-circle-heart.tsx` | The heart is pressed like a button, springs up filled solid, beats once more and clears from its middle. | ✅ done |
| 1247 | `message-circle-more` | `message-circle-more.tsx` | The three dots hop one after another while the message is typed, three lines of text are written out, and they run back into the dots. | ✅ done |
| 1248 | `message-circle-off` | `message-circle-off.tsx` | The slash draws back, the bubble closes and two lines are written; then the slash comes down and wipes them away. | ✅ done |
| 1249 | `message-circle-plus` | `message-circle-plus.tsx` | The plus draws in, the bubble makes room for a second one beside it, and everything eases back. | ✅ done |
| 1250 | `message-circle-question-mark` | `message-circle-question-mark.tsx` | The hook of the question mark reels down into its dot and runs back out in one sweep, a little bigger, before it settles. | ✅ done |
| 1673 | `shopping-bag` | `shopping-bag.tsx` | A parcel drops in through the open top, the bag gives under its weight and fills up solid with its handle white, and then the ink sinks out of it. | ✅ done |
| 1674 | `shopping-basket` | `shopping-basket.tsx` | The handles fold open, two parcels drop in one after the other, the handles close, and the basket stands there solid and full for a beat before it clears. | ✅ done |
| 1675 | `shopping-cart` | `shopping-cart.tsx` | Two parcels drop into the cart one after the other, each making it dip, the basket fills up solid, and then the ink sinks out of it. | ✅ done |
| 1676 | `shopping-cart-minus` | `shopping-cart-minus.tsx` | One less: a parcel comes up in the basket, the minus draws back and jabs, and the parcel is lifted straight out of the cart, which rises a little without it. | ✅ done |
| 1677 | `shopping-cart-plus` | `shopping-cart-plus.tsx` | One more: the plus is lifted and pressed, a parcel drops into the cart, which gives a little under it, and after a beat the parcel sinks out of sight into the basket. | ✅ done |
| 1732 | `square` | `square.tsx` | The square closes up to a small one at its top left corner and is dragged back out to full size. | ✅ done |
| 1733 | `square-activity` | `square-activity.tsx` | A wide blank sweeps the heart trace from left to right, with the new beat drawn right behind it. | ✅ done |
| 1734 | `square-arrow-down` | `square-arrow-down.tsx` | The arrow draws back and runs out down under the frame, while the next one follows it in and slows down in the middle. | ✅ done |
| 1735 | `square-arrow-down-enter` | `square-arrow-down-enter.tsx` | The arrow goes in through the gap and the frame closes behind it, then the frame opens again and the arrow comes back to the gap. | ✅ done |
| 1736 | `square-arrow-down-exit` | `square-arrow-down-exit.tsx` | The arrow is drawn back inside and the frame closes behind it, then the frame opens again and the arrow glides out to its place. | ✅ done |
| 1737 | `square-arrow-down-left` | `square-arrow-down-left.tsx` | The arrow draws back and runs out to the lower left under the frame, while the next one follows it in and slows down in the middle. | ✅ done |
| 1738 | `square-arrow-down-left-enter` | `square-arrow-down-left-enter.tsx` | The arrow goes in through the gap and the frame closes behind it, then the frame opens again and the arrow comes back to the gap. | ✅ done |
| 1739 | `square-arrow-down-left-exit` | `square-arrow-down-left-exit.tsx` | The arrow is drawn back inside and the frame closes behind it, then the frame opens again and the arrow glides out to its place. | ✅ done |
| 1740 | `square-arrow-down-right` | `square-arrow-down-right.tsx` | The arrow draws back and runs out to the lower right under the frame, while the next one follows it in and slows down in the middle. | ✅ done |
| 1741 | `square-arrow-down-right-enter` | `square-arrow-down-right-enter.tsx` | The arrow goes in through the gap and the frame closes behind it, then the frame opens again and the arrow comes back to the gap. | ✅ done |
| 1742 | `square-arrow-down-right-exit` | `square-arrow-down-right-exit.tsx` | The arrow is drawn back inside and the frame closes behind it, then the frame opens again and the arrow glides out to its place. | ✅ done |
| 1743 | `square-arrow-left` | `square-arrow-left.tsx` | The arrow draws back and runs out to the left under the frame, while the next one follows it in and slows down in the middle. | ✅ done |
| 1744 | `square-arrow-left-enter` | `square-arrow-left-enter.tsx` | The arrow goes in through the gap and the frame closes behind it, then the frame opens again and the arrow comes back to the gap. | ✅ done |
| 1745 | `square-arrow-left-exit` | `square-arrow-left-exit.tsx` | The arrow is drawn back inside and the frame closes behind it, then the frame opens again and the arrow glides out to its place. | ✅ done |
| 1758 | `square-asterisk` | `square-asterisk.tsx` | The two slanted strokes swing up into the upright one until a single line is left, and fan out from it again into six arms. | ✅ done |
| 1759 | `square-axis-dashed-horizontal` | `square-axis-dashed-horizontal.tsx` | The axis is drawn off and the two halves close up into one shape, then the axis is drawn again and the halves part evenly from it. | ✅ done |
| 1760 | `square-axis-dashed-vertical` | `square-axis-dashed-vertical.tsx` | The axis is drawn off and the two halves close up into one shape, then the axis is drawn again and the halves part evenly from it. | ✅ done |
| 1761 | `square-axis-horizontal` | `square-axis-horizontal.tsx` | The axis is drawn off and the two halves close up into one shape, then the axis is drawn again and the halves part evenly from it. | ✅ done |
| 1762 | `square-axis-vertical` | `square-axis-vertical.tsx` | The axis is drawn off and the two halves close up into one shape, then the axis is drawn again and the halves part evenly from it. | ✅ done |
| 1763 | `square-bookmark` | `square-bookmark.tsx` | Marked: the ribbon is drawn up into the top edge until only its forked tail shows, then it drops right down the page in solid ink, twice as long, and jolts it, like the bookmarks; it slides back up to its mark and the ink runs out through the tail. The ribbon runs on above the edge and is clipped there, so that sliding it changes its length. | ✅ done |
| 1764 | `square-bottom-dashed-scissors` | `square-bottom-dashed-scissors.tsx` | the dashed bottom heals into a whole line and two snips of the scissors cut the gaps back in | ✅ done |
| 1765 | `square-chart-gantt` | `square-chart-gantt.tsx` | The tasks draw in to their start dates and run out again as bold bars one after another, then slim down in the same order. | ✅ done |
| 1766 | `square-check` | `square-check.tsx` | Ink closes in from the frame until it is a solid box, the check is ticked on it in white and held, and the box opens up again from the middle. | ✅ done |
| 1767 | `square-check-big` | `square-check-big.tsx` | The tick is drawn back as ink closes in from the frame, flicked out again white on the solid box, and the box opens up again from the middle. | ✅ done |
| 1768 | `square-chevron-down` | `square-chevron-down.tsx` | The chevron draws back and shoots down with a shaft behind it, an arrow for a moment, then comes back to its place. | ✅ done |
| 1769 | `square-chevron-left` | `square-chevron-left.tsx` | The chevron draws back and shoots to the left with a shaft behind it, an arrow for a moment, then comes back to its place. | ✅ done |
| 1770 | `square-chevron-right` | `square-chevron-right.tsx` | The chevron draws back and shoots to the right with a shaft behind it, an arrow for a moment, then comes back to its place. | ✅ done |
| 1771 | `square-chevron-up` | `square-chevron-up.tsx` | The chevron draws back and shoots up with a shaft behind it, an arrow for a moment, then comes back to its place. | ✅ done |
| 1772 | `square-chevrons-down` | `square-chevrons-down.tsx` | The two chevrons leave down under the frame one after the other, and the next pair comes in behind them and slows into place. | ✅ done |
| 1773 | `square-chevrons-left` | `square-chevrons-left.tsx` | The two chevrons leave to the left under the frame one after the other, and the next pair comes in behind them and slows into place. | ✅ done |
| 1774 | `square-chevrons-right` | `square-chevrons-right.tsx` | The two chevrons leave to the right under the frame one after the other, and the next pair comes in behind them and slows into place. | ✅ done |
| 1775 | `square-chevrons-up` | `square-chevrons-up.tsx` | The two chevrons leave up under the frame one after the other, and the next pair comes in behind them and slows into place. | ✅ done |
| 1776 | `square-code` | `square-code.tsx` | The two brackets draw apart, close together into one solid diamond, and open back into code. | ✅ done |
| 1777 | `square-dashed` | `square-dashed.tsx` | marching ants: like a live selection, the dashes march clockwise round the outline and glide to a stop a quarter of the way round, where they fit the original again | ✅ done |
| 1778 | `square-dashed-bottom` | `square-dashed-bottom.tsx` | marching ants: the dashed stretch runs one whole lap clockwise round the box, spreading over half the outline on the way and closing up as it glides back into the bottom | ✅ done |
| 1779 | `square-dashed-bottom-code` | `square-dashed-bottom-code.tsx` | The two brackets draw apart, close together into one solid diamond, and open back into code. | ✅ done |
| 1780 | `square-dashed-kanban` | `square-dashed-kanban.tsx` | A card comes loose from the first column, is carried under the middle one and is taken in by the last, as the first column fills up again. | ✅ done |
| 1781 | `square-dashed-mouse-pointer` | `square-dashed-mouse-pointer.tsx` | the pointer drags the selection's free corner in until it is small, then drags it back out to full size | ✅ done |
| 1782 | `square-dashed-plus` | `square-dashed-plus.tsx` | the plus is pressed small, springs open to the walls and seals the dashed outline into a whole box, then lets go | ✅ done |
| 1783 | `square-dashed-search` | `square-dashed-search.tsx` | The magnifying glass makes one smooth lap round the selected area and comes home to its corner. | ✅ done |
| 1784 | `square-dashed-text` | `square-dashed-text.tsx` | A caret deletes the text line by line, then types all three lines back a word at a time | ✅ done |
| 1786 | `square-dashed-x` | `square-dashed-x.tsx` | The X pulls out and the dashes join into one whole box, then the X is struck again in two strokes and the outline breaks back into dashes. | ✅ done |
| 1789 | `square-divide` | `square-divide.tsx` | The sign gathers into one ball that splits in two, and the bar shoots out between the halves. | ✅ done |
| 1790 | `square-dot` | `square-dot.tsx` | The dot is pressed in, swells into one big solid dot, holds for a beat, and draws back to its size. | ✅ done |
| 1791 | `square-equal` | `square-equal.tsx` | The two bars go out of balance, first one longer and then the other, and even out to exactly the same length. | ✅ done |
| 1792 | `square-exclamation-point` | `square-exclamation-point.tsx` | Ink closes in from the frame, the exclamation mark comes down on the solid box in white, stem then dot, and the box opens up again. | ✅ done |
| 1793 | `square-function` | `square-function.tsx` | The f runs back to its foot, then the curve is written in bold from bottom to top and the crossbar is struck through it. | ✅ done |
| 1794 | `square-kanban` | `square-kanban.tsx` | A card comes loose from the first column, is carried under the middle one and is taken in by the last, as the first column fills up again. | ✅ done |
| 1795 | `square-kanban-plus` | `square-kanban-plus.tsx` | The plus is pressed in, and as it springs out again a new card lengthens the middle column, which then eases back. | ✅ done |
| 1796 | `square-letter-a` | `square-letter-a.tsx` | The A keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1797 | `square-letter-b` | `square-letter-b.tsx` | The B keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1798 | `square-letter-c` | `square-letter-c.tsx` | The C keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1799 | `square-letter-d` | `square-letter-d.tsx` | The D keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1800 | `square-letter-e` | `square-letter-e.tsx` | The E keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1801 | `square-letter-f` | `square-letter-f.tsx` | The F keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1802 | `square-letter-g` | `square-letter-g.tsx` | The G keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1803 | `square-letter-h` | `square-letter-h.tsx` | The H keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1804 | `square-letter-i` | `square-letter-i.tsx` | The I keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1805 | `square-letter-j` | `square-letter-j.tsx` | The J keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1806 | `square-letter-k` | `square-letter-k.tsx` | The K keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1807 | `square-letter-l` | `square-letter-l.tsx` | The L keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1808 | `square-letter-m` | `square-letter-m.tsx` | The M keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1809 | `square-letter-n` | `square-letter-n.tsx` | The N keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1810 | `square-letter-o` | `square-letter-o.tsx` | The O keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1811 | `square-letter-p` | `square-letter-p.tsx` | Ink closes in from the frame until the P stands in white on a solid parking sign, holds for a beat, and opens up again from the middle. | ✅ done |
| 1812 | `square-letter-p-off` | `square-letter-p-off.tsx` | The slash pulls out and the P rises whole, until the slash comes back down through it and sets it in its place. | ✅ done |
| 1813 | `square-letter-q` | `square-letter-q.tsx` | The Q keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1814 | `square-letter-r` | `square-letter-r.tsx` | The R keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1815 | `square-letter-s` | `square-letter-s.tsx` | The S keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1816 | `square-letter-t` | `square-letter-t.tsx` | The T keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1817 | `square-letter-u` | `square-letter-u.tsx` | The U keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1818 | `square-letter-v` | `square-letter-v.tsx` | The V keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1819 | `square-letter-w` | `square-letter-w.tsx` | The W keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1820 | `square-letter-x` | `square-letter-x.tsx` | The X keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1821 | `square-letter-y` | `square-letter-y.tsx` | The Y keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1822 | `square-letter-z` | `square-letter-z.tsx` | The Z keycap pops up showing its thick front edge, holds a beat, then is typed: it slams down flush and the key dips and eases to rest | ✅ done |
| 1823 | `square-library` | `square-library.tsx` | Dominoes: the books tip over one after another against the wall, then stand back up in order | ✅ done |
| 1824 | `square-list` | `square-list.tsx` | A highlight comes in at the top of the list, moves down it row by row, and leaves at the bottom. | ✅ done |
| 1825 | `square-menu` | `square-menu.tsx` | Menu toggle: the lines swing into a close X, hold, and open back into the menu | ✅ done |
| 1826 | `square-minus` | `square-minus.tsx` | Ink closes in from the frame while the bar draws in, the bar shoots out long and white, and the button opens up again as it settles. | ✅ done |
| 1827 | `square-mouse-pointer` | `square-mouse-pointer.tsx` | pointer closes the box into a button, clicks, it lights up solid with a white pointer | ✅ done |
| 1828 | `square-off` | `square-off.tsx` | The slash is pulled back and the box lights up solid, then the slash slices the light in two and it goes out along the cut. | ✅ done |
| 1836 | `square-pause` | `square-pause.tsx` | The two bars open like a gate and shut to their place in one firm move. | ✅ done |
| 1837 | `square-pen` | `square-pen.tsx` | The pen writes a line of handwriting across the page, and the line runs off behind it as it swings back to its place. | ✅ done |
| 1838 | `square-percent` | `square-percent.tsx` | Ink sweeps once round the square like a pie chart filling up, stands full for a beat, and runs out the way it came. | ✅ done |
| 1839 | `square-pi` | `square-pi.tsx` | slot-machine reel stops on 3. then 1 then 4 and comes back to pi | ✅ done |
| 1840 | `square-pilcrow` | `square-pilcrow.tsx` | The stems reel up as the bowl fills with ink, run down again bold one after the other, and the ink runs back out. | ✅ done |
| 1841 | `square-play` | `square-play.tsx` | The triangle fills up and gives a kick, the progress runs once round the frame, and both run out again. | ✅ done |
| 1842 | `square-plus` | `square-plus.tsx` | The plus is pressed in, its arms shoot out and push ink to the frame until the button is solid, and the ink clears from the middle. | ✅ done |
| 1843 | `square-plus-corner` | `square-plus-corner.tsx` | The plus is pressed in, and as it springs out three solid tiles open in the box one after another, then draw in again in the same order. | ✅ done |
| 1844 | `square-power` | `square-power.tsx` | the upright is pressed into the ring, the button dips and the ring runs out; it pops up and a charge races round the ring | ✅ done |
| 1845 | `square-radical` | `square-radical.tsx` | The root sign runs back to its first little tick, is drawn again bold in one sweep, and settles to its normal weight. | ✅ done |
| 1847 | `square-scissors` | `square-scissors.tsx` | The scissors open wide and shut twice, and ease back open to where they were. | ✅ done |
| 1848 | `square-sigma` | `square-sigma.tsx` | three balls roll into the sum's mouth and add up to a big one, which is swallowed | ✅ done |
| 1849 | `square-slash` | `square-slash.tsx` | the slash winds back, strikes corner to corner, and the square's two halves slip apart along the cut and close up | ✅ done |
| 1850 | `square-sparkles` | `square-sparkles.tsx` | the light passes between the sparkles: the big one turns and dwindles to a glint as the small one flares, then turns on and bursts back lit solid | ✅ done |
| 1853 | `square-star` | `square-star.tsx` | The star is pressed in, springs back filling with solid ink, shines for a beat, and the ink drains away. | ✅ done |
| 1854 | `square-stop` | `square-stop.tsx` | Ink closes in from the frame until the button is solid with a white stop square, the square is pressed in and comes back, and the button opens up again. | ✅ done |
| 1855 | `square-terminal` | `square-terminal.tsx` | The line pulls together into a cursor, blinks and types itself out again, and an answer prints on the line below and runs off. | ✅ done |
| 1856 | `square-text` | `square-text.tsx` | a caret backspaces the three lines, waits in the empty box and types them out again two letters at a time | ✅ done |
| 1857 | `square-text-align-bottom-center` | `square-text-align-bottom-center.tsx` | The two lines draw in to one point in the middle, the first runs out from it again, then it moves up a row to let a second one in on the floor of the box. | ✅ done |
| 1858 | `square-text-align-bottom-left` | `square-text-align-bottom-left.tsx` | The two lines draw in to one point at the left margin, the first runs out from it again, then it moves up a row to let a second one in on the floor of the box. | ✅ done |
| 1859 | `square-text-align-bottom-right` | `square-text-align-bottom-right.tsx` | The two lines draw in to one point at the right margin, the first runs out from it again, then it moves up a row to let a second one in on the floor of the box. | ✅ done |
| 1860 | `square-text-align-middle-center` | `square-text-align-middle-center.tsx` | The two lines draw in to one point in the middle, the first runs out from it again, then it makes room for a second one and the pair stays centred. | ✅ done |
| 1861 | `square-text-align-middle-left` | `square-text-align-middle-left.tsx` | The two lines draw in to one point at the left margin, the first runs out from it again, then it makes room for a second one and the pair stays centred. | ✅ done |
| 1862 | `square-text-align-middle-right` | `square-text-align-middle-right.tsx` | The two lines draw in to one point at the right margin, the first runs out from it again, then it makes room for a second one and the pair stays centred. | ✅ done |
| 1863 | `square-text-align-top-center` | `square-text-align-top-center.tsx` | The two lines draw in to one point in the middle, the first runs out from it again, then a second one comes out below it. | ✅ done |
| 1864 | `square-text-align-top-left` | `square-text-align-top-left.tsx` | The two lines draw in to one point at the left margin, the first runs out from it again, then a second one comes out below it. | ✅ done |
| 1865 | `square-text-align-top-right` | `square-text-align-top-right.tsx` | The two lines draw in to one point at the right margin, the first runs out from it again, then a second one comes out below it. | ✅ done |
| 1866 | `square-user` | `square-user.tsx` | The frame closes in round the person until it is a solid badge with a light avatar in it, then opens up again. | ✅ done |
| 1867 | `square-user-round` | `square-user-round.tsx` | The frame closes in round the person until it is a solid badge with a light avatar in it, then opens up again. | ✅ done |
| 1868 | `square-x` | `square-x.tsx` | Ink closes in from the frame until the button is solid, the X is struck across it in white with two strokes, and it opens up again from the middle. | ✅ done |
| 1869 | `squares-exclude` | `squares-exclude.tsx` | both squares ink in solid, then the shared part is knocked out as a square hole and the rest stays solid, wiped back to outline | ✅ done |
| 1870 | `squares-intersect` | `squares-intersect.tsx` | Both squares join up and fill in, the ink draws in to the part they share, and is wiped back to its outline. | ✅ done |
| 1871 | `squares-subtract` | `squares-subtract.tsx` | the solid square inks in whole, then the corner under the dashed square is cut out and carried off through it | ✅ done |
| 1872 | `squares-unite` | `squares-unite.tsx` | two overlapping squares ink in with an edge between them, the edge closes and they fuse into one solid shape | ✅ done |
| 1873 | `squircle` | `squircle.tsx` | squares up to sharp corners, turns over and rounds off into a full circle, then rests halfway between the two | ✅ done |
| 1874 | `squircle-dashed` | `squircle-dashed.tsx` | made real (as circle-dashed): the dashes stretch until the squircle closes solid, hold, then shrink back | ✅ done |
| 2053 | `user` | `user.tsx` | The outline of the person closes in on itself into a solid avatar, shoulders first and then the head, and opens up again. | ✅ done |
| 2054 | `user-check` | `user-check.tsx` | The tick is wiped and flicked back in, and as it lands the person closes into a solid avatar, then opens up again. | ✅ done |
| 2055 | `user-cog` | `user-cog.tsx` | The cog turns and the person squares off into a robot with an antenna and two eyes, then turns back and rounds them off again. | ✅ done |
| 2056 | `user-exclamation-point` | `user-exclamation-point.tsx` | The exclamation mark leaps up and the person ducks with wide eyes and hair standing on end, then calms down. | ✅ done |
| 2057 | `user-group` | `user-group.tsx` | The person in the middle turns solid, the two at the sides follow, and they all open up again. | ✅ done |
| 2058 | `user-key` | `user-key.tsx` | The key swings level and is pushed in, the person turns solid round it, and the key swings back as they open up again. | ✅ done |
| 2059 | `user-lock` | `user-lock.tsx` | The shackle swings open and clicks shut, and the padlock and the person turn solid, then open up again. | ✅ done |
| 2060 | `user-minus` | `user-minus.tsx` | The minus draws back and is struck again, and the person breaks up into dashes, an empty seat, before closing up whole. | ✅ done |
| 2061 | `user-pen` | `user-pen.tsx` | The pen runs back along the shoulders, wiping the line out, writes it again in one stroke and returns to its place. | ✅ done |
| 2062 | `user-plus` | `user-plus.tsx` | The plus turns and closes up, a second person steps out from behind the first, then steps back as the plus opens again. | ✅ done |
| 2063 | `user-round` | `user-round.tsx` | The outline of the person closes in on itself into a solid avatar, shoulders first and then the head, and opens up again. | ✅ done |
| 2064 | `user-round-arrow-left` | `user-round-arrow-left.tsx` | The arrow draws back, shoots into the person and is taken in, then the next one is drawn from the right, tail first. | ✅ done |
| 2065 | `user-round-check` | `user-round-check.tsx` | The tick is wiped and flicked back in, and as it lands the person closes into a solid avatar, then opens up again. | ✅ done |
| 2066 | `user-round-clock` | `user-round-clock.tsx` | The person's outline breaks up into dashes, and as the clock's hands sweep once round it is drawn in again, from the shoulders up and round the head | ✅ done |
| 2067 | `user-round-cog` | `user-round-cog.tsx` | The cog turns and the person squares off into a robot with an antenna and two eyes, then turns back and rounds them off again. | ✅ done |
| 2068 | `user-round-exclamation-point` | `user-round-exclamation-point.tsx` | The exclamation mark leaps up and the person ducks with wide eyes and hair standing on end, then calms down. | ✅ done |
| 2069 | `user-round-group` | `user-round-group.tsx` | The person in the middle turns solid, the two at the sides follow, and they all open up again. | ✅ done |

Improved in this batch (their rows above are updated): `circle-exclamation-point`, `circle-minus`, `circle-plus`, `circuit-board`, `cloud-exclamation-point`, `code-xml`, `activity`, `air-vent`, `alarm-smoke`, `align-horizontal-distribute-end`, `align-vertical-distribute-end`, `antenna`, `app-window-mac`, `app-window-mac-plus`, `app-window-plus`, `app-window-x`, `app-window-mac-x`, `audio-waveform`, `balcony`, `banknote-arrow-down`, `banknote-arrow-up`, `barcode`, `battery-full`, `boxes`, `brain-circuit`, `cake`, `calculator`, `calendar-range`, `chart-bar-increasing`, `chart-candlestick`, `chart-column-increasing`, `chart-line`, `chart-network`, `chart-spline`, `circle-check`, `circle-check-big`.

## Batch 34 — 20 agents in parallel, by family (wave 2) (938 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 293 | `building-complex` | `building-complex.tsx` | Lights go out, the tower sinks to wing height, then is pushed up a storey at a time, each floor lighting as it is added | ✅ done |
| 294 | `building-complex-plus` | `building-complex-plus.tsx` | Same tower; the plus closes to a minus as it sinks and springs open to add the last lit floor | ✅ done |
| 399 | `chess-bishop` | `chess-bishop.tsx` | Changes sides: ink sweeps through on the diagonal of its cut, white bishop turns black and back | ✅ done |
| 400 | `chess-king` | `chess-king.tsx` | Ink closes in from the outline until he is the black king, holds for a beat, and opens up again the same way. | ✅ done |
| 401 | `chess-knight` | `chess-knight.tsx` | Ink moves through the knight in an L, up his back and across to his nose, and leaves by the same two steps. | ✅ done |
| 402 | `chess-pawn` | `chess-pawn.tsx` | From the foot up the pawn turns into a solid black queen, who stands there for a beat, and the change runs back down. | ✅ done |
| 403 | `chess-queen` | `chess-queen.tsx` | Ink spreads from her middle in every direction at once until she is the black queen, then clears from the middle the same way. | ✅ done |
| 404 | `chess-rook` | `chess-rook.tsx` | Ink runs straight up through the tower until it is the black rook, then runs on out of the top. | ✅ done |
| 431 | `church` | `church.tsx` | The bell comes down inside the steeple, tolls once to each side with a sound wave off the roof, goes back up, and the cross returns. | ✅ done |
| 524 | `clipboard` | `clipboard.tsx` | The clip lifts, a written sheet slides down from under it, the clip closes on it, and the sheet slides back up. | ✅ done |
| 525 | `clipboard-check` | `clipboard-check.tsx` | Tick winds back and flicks out; from its tip a wave of ink floods the board solid with the tick bare in it, then clears from the same point | ✅ done |
| 526 | `clipboard-clock` | `clipboard-clock.tsx` | the clock fills up solid like a pie and every third of the way enters another line on the board; then both clear | ✅ done |
| 527 | `clipboard-copy` | `clipboard-copy.tsx` | The arrow draws back and drives into the board, ink pours in behind it until the board is full, and runs off the far side. | ✅ done |
| 528 | `clipboard-list` | `clipboard-list.tsx` | Both bullets are ticked off one after the other, then the done list moves up under the clip and the next two items come in | ✅ done |
| 529 | `clipboard-minus` | `clipboard-minus.tsx` | The minus opens into a list of three lines, and the top and bottom lines are wiped away until only the minus is left. | ✅ done |
| 530 | `clipboard-paste` | `clipboard-paste.tsx` | The board fills with ink as the arrow draws back, then the arrow shoots out of the side with the ink pouring out after it. | ✅ done |
| 531 | `clipboard-pen` | `clipboard-pen.tsx` | Pen goes to the top line and writes three lines under each other, returns home while the ink runs off | ✅ done |
| 532 | `clipboard-pen-line` | `clipboard-pen-line.tsx` | Pen signs with a tall and a small wave, then underlines the name from the short line at the foot; ink runs off | ✅ done |
| 533 | `clipboard-plus` | `clipboard-plus.tsx` | Plus comes apart into two list rows, a new row is written between them, and they close into the plus again | ✅ done |
| 580 | `club` | `club.tsx` | Ink wells up in the three lobes of the club one after another, and it opens up again from the middle. | ✅ done |
| 602 | `container` | `container.tsx` | Cargo is pushed in from the near end until the container is full, and taken out again the way it went in. | ✅ done |
| 660 | `diamond` | `diamond.tsx` | Ink closes in from the outline until the diamond is solid, stays for a beat, and opens up again from the middle. | ✅ done |
| 661 | `diamond-minus` | `diamond-minus.tsx` | Ink closes in until the diamond is solid while the bar draws in and shoots out long and white, and then it opens up again. | ✅ done |
| 662 | `diamond-percent` | `diamond-percent.tsx` | Ink sweeps once round the diamond like a pie chart filling behind the sign, stands full for a beat, and runs out the same way. | ✅ done |
| 708 | `earth` | `earth.tsx` | leans onto its axis and turns one lap, continents drifting across the disc, then rights itself | ✅ done |
| 709 | `earth-lock` | `earth-lock.tsx` | The shackle swings open and the Earth leans over and turns once all the way round, then comes to rest upright as the shackle clicks shut. | ✅ done |
| 745 | `factory` | `factory.tsx` | Three machines pump in turn; each stroke squeezes a puff out of the chimney top that swells and blows away above the roof | ✅ done |
| 881 | `gallery-horizontal` | `gallery-horizontal.tsx` | A photo slides into the frame from the right, stays for a beat, and slides on out to the left. | ✅ done |
| 882 | `gallery-horizontal-end` | `gallery-horizontal-end.tsx` | A photo slides into the front frame from the right, stays for a beat, and slides on out to the left. | ✅ done |
| 883 | `gallery-thumbnails` | `gallery-thumbnails.tsx` | Two photos slide through the big frame one after the other while the thumbnail of each one stands out below. | ✅ done |
| 884 | `gallery-vertical` | `gallery-vertical.tsx` | A photo slides into the frame from below, stays for a beat, and slides on out at the top. | ✅ done |
| 885 | `gallery-vertical-end` | `gallery-vertical-end.tsx` | A photo slides into the front frame from below, stays for a beat, and slides on out at the top. | ✅ done |
| 918 | `globe` | `globe.tsx` | The globe tips onto its axis, turns once and comes back upright. | ✅ done |
| 919 | `globe-ban` | `globe-ban.tsx` | ban sign turns a quarter like a valve and the globe spins; its bar is wrenched back and the globe stops dead | ✅ done |
| 920 | `globe-check` | `globe-check.tsx` | Loading the page: the check is drawn back and the globe fills up from the bottom, in three goes, its lines white in the ink; at a hundred per cent the check flicks out, done, and the ink runs off | ✅ done |
| 921 | `globe-clock` | `globe-clock.tsx` | A day goes by: the hands race round and night comes over the edge of the globe, passes across it, the lines white in the dark, and leaves on the far side as the hands glide back to the time | ✅ done |
| 922 | `globe-code` | `globe-code.tsx` | View source: the brackets part, the grid is wiped off the globe and its code is typed out in its place, line by line; then the brackets click together, run, and the page is drawn over it again | ✅ done |
| 923 | `globe-lock` | `globe-lock.tsx` | The shackle opens and the globe turns freely; it comes back upright as the lock closes. | ✅ done |
| 924 | `globe-off` | `globe-off.tsx` | The slash draws back and the globe turns, then the slash is drawn across it again and stops it. | ✅ done |
| 925 | `globe-plus` | `globe-plus.tsx` | A new place on the map: the plus is pressed down hard and a pin drops onto the globe, sticks in it with a thud, stands there a moment and sinks into the spot it marked | ✅ done |
| 926 | `globe-x` | `globe-x.tsx` | The X lifts off and the globe spins faster and faster, until the X slams back down and stops it dead. | ✅ done |
| 957 | `hand` | `hand.tsx` | The four fingers fold down and are thrown open all at once, and the raised hand turns solid from the wrist to the fingertips before the ink sinks away. | ✅ done |
| 958 | `hand-coins` | `hand-coins.tsx` | The coin over the palm drops into the hand, the other one hops into its place and turns solid, and a new coin drops in from above. | ✅ done |
| 959 | `hand-fist` | `hand-fist.tsx` | The fist draws in slightly and is raised as it fills solid from the wrist up, then clears. | ✅ done |
| 960 | `hand-grab` | `hand-grab.tsx` | The fingers stretch open, reach for a moment, and close one after another. | ✅ done |
| 961 | `hand-heart` | `hand-heart.tsx` | The hand dips and lifts the heart, which fills solid, beats once and clears as the hand settles. | ✅ done |
| 962 | `hand-helping` | `hand-helping.tsx` | The open hand reaches up and a plus, the sign for help, rises from the palm and goes back in. | ✅ done |
| 963 | `hand-metal` | `hand-metal.tsx` | The two raised fingers fold into the fist, then shoot up again as the hand is raised. | ✅ done |
| 964 | `hand-platter` | `hand-platter.tsx` | The lid swings open to show the dish, waits, and is lowered again softly. | ✅ done |
| 965 | `hand-truck` | `hand-truck.tsx` | The truck is stood upright, its parcels turn solid as they are taken on, and it is tipped back onto its wheel ready to roll before they clear again. | ✅ done |
| 968 | `hands-folded` | `hands-folded.tsx` | The two hands open, pause, and are brought calmly together again with a small bow. | ✅ done |
| 969 | `handshake` | `handshake.tsx` | two firm shakes, straight up and down; the grip spreads as ink until both hands are solid with white fingers, one more shake, clears | ✅ done |
| 989 | `heart-crack` | `heart-crack.tsx` | The heart fills, cracks into two halves, empties, and closes up slowly as the tear heals. | ✅ done |
| 990 | `heart-handshake` | `heart-handshake.tsx` | the heart fills up until the hands are drawn white on it, two shakes, drains | ✅ done |
| 991 | `heart-minus` | `heart-minus.tsx` | The full heart beats twice, then the minus draws the filling out of it in two pulls. | ✅ done |
| 992 | `heart-off` | `heart-off.tsx` | The slash draws back, the heart fills and beats once, then the slash cuts across and it drains along the cut. | ✅ done |
| 993 | `heart-plus` | `heart-plus.tsx` | the plus pumps the heart full in two pushes, it beats lub-dub, drains | ✅ done |
| 994 | `heart-pulse` | `heart-pulse.tsx` | the trace sweeps across and leaves the heart solid with a white beat, lub-dub, the next sweep clears it | ✅ done |
| 995 | `heart-x` | `heart-x.tsx` | the heart fills and swells, the lifted X slams down, the heart is knocked back and the love drops out | ✅ done |
| 1005 | `hospital` | `hospital.tsx` | the tower goes dark as a screen, the white cross flattens into a heart trace with two beats and springs back | ✅ done |
| 1007 | `hotel` | `hotel.tsx` | rooms go dark, the two doors glide wide open under the awning and shut, then room lights come on one by one | ✅ done |
| 1010 | `house` | `house.tsx` | Dusk comes down over the house, the front door opens and light falls out, and then the dark lifts off again. | ✅ done |
| 1011 | `house-arrow-left` | `house-arrow-left.tsx` | night falls, the arrow darts in, the door shuts and the attic lamp goes on; day, next arrow arrives | ✅ done |
| 1012 | `house-arrow-right` | `house-arrow-right.tsx` | the arrow goes in as night falls, lamp on, lamp off, the door opens and the arrow shoots out; day | ✅ done |
| 1013 | `house-cog` | `house-cog.tsx` | the cog winds the night down and the door shut in two clicks, a third puts the lamp on, then winds it all back | ✅ done |
| 1014 | `house-heart` | `house-heart.tsx` | The house fills in around a white heart, the heart beats twice, and the house clears again. | ✅ done |
| 1025 | `image` | `image.tsx` | The sun goes down behind the mountain, which stays, and comes up over it again into its place. | ✅ done |
| 1026 | `image-down` | `image-down.tsx` | the arrow is drawn up behind the ridge, shoots down out of the mountain and stops hard; the jolt knocks the sun down, then it rises again | ✅ done |
| 1027 | `image-minus` | `image-minus.tsx` | the minus jabs into the picture and pokes the sun out of the sky; a new sun comes up | ✅ done |
| 1028 | `image-off` | `image-off.tsx` | the slash pulls back and the picture heals, the sun sets and rises, then the slash cuts through it again | ✅ done |
| 1029 | `image-play` | `image-play.tsx` | The triangle fills and gives a small kick, the sun runs out of the picture on the right and in again from the left, and the fill leaves through the tip. | ✅ done |
| 1030 | `image-plus` | `image-plus.tsx` | sun and mountain sink out of the frame, the plus clicks round a quarter turn and pushes the mountain up again, the sun pops up after it | ✅ done |
| 1031 | `image-sparkles` | `image-sparkles.tsx` | The sun goes down, the two sparkles swell and turn over with a twinkle, and the sun comes up again. | ✅ done |
| 1032 | `image-up` | `image-up.tsx` | the arrow ducks into its shaft as the sun sinks, then springs up and the sun shoots up into the sky with it | ✅ done |
| 1033 | `image-upscale` | `image-upscale.tsx` | the arrow shoots into its corner and the small picture grows to fill the whole dashed frame, holds, then shrinks back | ✅ done |
| 1034 | `images` | `images.tsx` | The picture in front is swiped away to the left and the next one slides in and comes to rest in its place. | ✅ done |
| 1064 | `land-plot` | `land-plot.tsx` | The flag is lowered and the boundary lines draw in, then it is hoisted again and the lines run out from under it. | ✅ done |
| 1067 | `laptop` | `laptop.tsx` | The lid closes and opens again, the screen lights up solid from the middle, and clears. | ✅ done |
| 1068 | `laptop-minimal` | `laptop-minimal.tsx` | The lid closes and opens again, the screen lights up solid from the middle, and clears. | ✅ done |
| 1069 | `laptop-minimal-check` | `laptop-minimal-check.tsx` | shut and opened again: the tick is flicked and the screen lights up solid with a white tick | ✅ done |
| 1188 | `mail` | `mail.tsx` | The flap opens, a letter rises out of the envelope to be read and slides back in, and the flap closes. | ✅ done |
| 1189 | `mail-badge` | `mail-badge.tsx` | The flap opens while the seal is lifted, then it closes and the seal is set back in place, solid for a moment. | ✅ done |
| 1190 | `mail-check` | `mail-check.tsx` | The flap opens, the tick is flicked out beside the envelope, and the flap closes again. | ✅ done |
| 1191 | `mail-clock` | `mail-clock.tsx` | The flap stands open while the clock face fills up like a timer, then it closes and the face clears again. | ✅ done |
| 1192 | `mail-dot` | `mail-dot.tsx` | The flap opens while the dot lifts, then it closes and the dot comes back to its corner, solid for a moment. | ✅ done |
| 1193 | `mail-exclamation-point` | `mail-exclamation-point.tsx` | The flap opens and a large exclamation mark rises out of the envelope, calls for attention and goes back in. | ✅ done |
| 1194 | `mail-minus` | `mail-minus.tsx` | The envelope opens and a letter pops up; the minus strikes it through, the cut widens until the letter is gone, and the flap closes. | ✅ done |
| 1195 | `mail-open` | `mail-open.tsx` | A written letter rises out of the open envelope in front of its flap, holds and slips back into the pocket | ✅ done |
| 1196 | `mail-pen` | `mail-pen.tsx` | With the flap open the pen writes a line in the envelope, then goes back to its corner as the flap closes. | ✅ done |
| 1197 | `mail-plus` | `mail-plus.tsx` | The envelope opens and a new letter pops up; the plus is pressed and appears on it in white, and the letter is packed in. | ✅ done |
| 1198 | `mail-question-mark` | `mail-question-mark.tsx` | The flap opens while the question mark is written afresh, and closes as its dot drops in. | ✅ done |
| 1199 | `mail-search` | `mail-search.tsx` | The lens comes over the envelope and grows, lines of text run up through the glass and stop on the right one, bold in the middle, and the lens goes home. | ✅ done |
| 1200 | `mail-send` | `mail-send.tsx` | The plane flies off as the flap opens, the next one comes out of the envelope into its place, and the flap closes. | ✅ done |
| 1201 | `mail-x` | `mail-x.tsx` | The flap opens on a letter, which is crossed out in two strokes and is gone, and the flap closes. | ✅ done |
| 1202 | `mailbox` | `mailbox.tsx` | You have got mail: the little door drops open on the dark inside, a white letter falls in with a thump and the flag swings up onto the roof; the letter is taken, the flag goes down and the door is shut. | ✅ done |
| 1203 | `mails` | `mails.tsx` | The back envelope and then the front one fill with ink as unread, then they are read and the ink runs out again. | ✅ done |
| 1205 | `map` | `map.tsx` | The map is folded shut panel by panel along its creases, then snapped wide open again. | ✅ done |
| 1206 | `map-minus` | `map-minus.tsx` | The map is folded shut along its creases, then snapped open again, and the minus shoots out with the last panel. | ✅ done |
| 1207 | `map-pin` | `map-pin.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards, then the ink opens up again from the middle. | ✅ done |
| 1208 | `map-pin-check` | `map-pin-check.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards and the tick is flicked out beside it, then the ink opens up again from the middle. | ✅ done |
| 1209 | `map-pin-check-inside` | `map-pin-check-inside.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards and the tick is flicked out in white, then the ink opens up again from the middle. | ✅ done |
| 1210 | `map-pin-house` | `map-pin-house.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards together with the house beside it, then the ink opens up again from the middle. | ✅ done |
| 1211 | `map-pin-minus` | `map-pin-minus.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards and the minus is struck out beside it, then the ink opens up again from the middle. | ✅ done |
| 1212 | `map-pin-minus-inside` | `map-pin-minus-inside.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards and the minus shoots out to both sides in white, then the ink opens up again from the middle. | ✅ done |
| 1213 | `map-pin-off` | `map-pin-off.tsx` | The slash draws back, the pin is lifted, set down and filled with ink; then the slash is struck through it and the ink opens up again. | ✅ done |
| 1214 | `map-pin-pen` | `map-pin-pen.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards while the pen writes a line beside it, then the ink opens up again from the middle. | ✅ done |
| 1291 | `monitor` | `monitor.tsx` | A line of light opens up until the whole screen is lit, a gleam runs over the glass, and the picture closes to a line and goes out. | ✅ done |
| 1292 | `monitor-activity` | `monitor-activity.tsx` | A bright point runs along the pulse line from left to right, wiping the old trace ahead of it and drawing the new one behind it, twice. | ✅ done |
| 1293 | `monitor-check` | `monitor-check.tsx` | The tick is drawn back and flicked across the screen big and bold, with a knock the monitor feels, then eases back to its size. | ✅ done |
| 1294 | `monitor-cloud` | `monitor-cloud.tsx` | The cloud turns solid and spreads out until the whole screen is lit with the cloud in white, then the ink draws back into the cloud. | ✅ done |
| 1295 | `monitor-cog` | `monitor-cog.tsx` | The cog winds back and turns two hard clicks, each one bringing the light of the screen up a step, then runs back as the light goes down. | ✅ done |
| 1296 | `monitor-dot` | `monitor-dot.tsx` | The dot is pressed in and springs back solid, two lines of a message shoot out of it across the screen, then run back in and the dot clears. | ✅ done |
| 1297 | `monitor-down` | `monitor-down.tsx` | Downloading: the arrow dives into the floor of the screen and the ink splashes up, a second one and a third come down after it, and with each of them the screen fills up further, until it is solid black and the last one stands in it in white: complete. Then it drains. | ✅ done |
| 1298 | `monitor-off` | `monitor-off.tsx` | The slash pulls back and the screen lights up solid; then the slash strikes through it and the light goes out from the cut to the corners. | ✅ done |
| 1299 | `monitor-pause` | `monitor-pause.tsx` | The two bars on the screen open like a gate and shut to their place in one firm move. | ✅ done |
| 1372 | `package` | `package.tsx` | The tape comes off and the lid slides open, something drops in, and the box is shut and taped up again. | ✅ done |
| 1373 | `package-2` | `package-2.tsx` | The box fills up solid from the floor to the lid, a white strip of tape is run over the top and down the front, and then the ink sinks away. | ✅ done |
| 1374 | `package-arrow-bend-up-left` | `package-arrow-bend-up-left.tsx` | The lid slides open and something drops in, then the lid is shut and taped, and the arrow shoots off round its bend to the left. | ✅ done |
| 1375 | `package-check` | `package-check.tsx` | The lid slides open, something drops in, the box is shut and taped up again, and the tick is flicked. | ✅ done |
| 1376 | `package-minus` | `package-minus.tsx` | The lid slides open, the minus jabs the box, something comes up and out of it, and the box is shut again. | ✅ done |
| 1377 | `package-open` | `package-open.tsx` | The flaps are folded shut and fly open again on the dark inside, and what was in the box comes up out of it. | ✅ done |
| 1378 | `package-pen` | `package-pen.tsx` | The pen runs back along the edge of the box, wiping the line out, draws it again in one stroke and returns to its place. | ✅ done |
| 1379 | `package-plus` | `package-plus.tsx` | The lid slides open, the plus drops into the box, and once it is shut and taped a new plus pops up. | ✅ done |
| 1380 | `package-question-mark` | `package-question-mark.tsx` | The lid slides open and a question mark looks up out of the dark while the one outside tilts its head, then the box is shut. | ✅ done |
| 1381 | `package-search` | `package-search.tsx` | The magnifying glass goes over the box and finds the label on its side, which lights up solid and clears again as the glass goes home. | ✅ done |
| 1382 | `package-x` | `package-x.tsx` | The lid slides open and something drops in, then the lid is shut and taped, and the X is struck across the box again in two bold strokes. | ✅ done |
| 1390 | `panel-bottom` | `panel-bottom.tsx` | The panel slides shut and comes back up from the bottom edge filled solid, then the ink draws slowly out of it. | ✅ done |
| 1391 | `panel-bottom-close` | `panel-bottom-close.tsx` | The panel fills up solid, the chevron draws back and pushes it shut against the bottom edge, and then both come back. | ✅ done |
| 1392 | `panel-bottom-dashed` | `panel-bottom-dashed.tsx` | The dashes of the divider run along the line while the panel slides shut against the bottom wall and back out to its place. | ✅ done |
| 1393 | `panel-bottom-open` | `panel-bottom-open.tsx` | The arrow pushes the panel open, up from the bottom edge, filled solid, then the ink draws slowly out of it. | ✅ done |
| 1394 | `panel-left` | `panel-left.tsx` | The panel slides shut and comes back out from the left edge filled solid, then the ink draws slowly out of it. | ✅ done |
| 1395 | `panel-left-close` | `panel-left-close.tsx` | The panel fills up while the chevron draws back, then the chevron pushes it shut against the left wall; after a beat both come back. | ✅ done |
| 1396 | `panel-left-dashed` | `panel-left-dashed.tsx` | The dashes run along the divider while the left panel slides shut against its wall and back out again. | ✅ done |
| 1397 | `panel-left-open` | `panel-left-open.tsx` | The arrow pushes the panel open, out from the left edge, filled solid, then the ink draws slowly out of it. | ✅ done |
| 1398 | `panel-left-right-dashed` | `panel-left-right-dashed.tsx` | The dashes run along both dividers while the left and right panels slide shut against their walls and back out again. | ✅ done |
| 1399 | `panel-right` | `panel-right.tsx` | The panel slides shut and comes back out from the right edge filled solid, then the ink draws slowly out of it. | ✅ done |
| 1400 | `panel-right-close` | `panel-right-close.tsx` | The panel fills up while the chevron draws back, then the chevron pushes it shut against the right wall; after a beat both come back. | ✅ done |
| 1401 | `panel-right-dashed` | `panel-right-dashed.tsx` | The dashes run along the divider while the right panel slides shut against its wall and back out again. | ✅ done |
| 1402 | `panel-right-open` | `panel-right-open.tsx` | The arrow pushes the panel open, out from the right edge, filled solid, then the ink draws slowly out of it. | ✅ done |
| 1403 | `panel-top` | `panel-top.tsx` | The panel slides shut and comes back down from the top edge filled solid, then the ink draws slowly out of it. | ✅ done |
| 1404 | `panel-top-bottom-dashed` | `panel-top-bottom-dashed.tsx` | The dashes run along both dividers while the top and bottom panels slide shut against their edges and back out again. | ✅ done |
| 1405 | `panel-top-close` | `panel-top-close.tsx` | The panel fills up while the chevron draws back, then the chevron pushes it shut against the top edge; after a beat both come back. | ✅ done |
| 1406 | `panel-top-dashed` | `panel-top-dashed.tsx` | The dashes run along the divider while the top panel slides shut against its edge and back out again. | ✅ done |
| 1407 | `panel-top-open` | `panel-top-open.tsx` | The arrow pushes the panel open, down from the top edge, filled solid, then the ink draws slowly out of it. | ✅ done |
| 1408 | `panels-left-bottom` | `panels-left-bottom.tsx` | The bottom panel and the left sidebar slide shut until the window is one empty pane, then the sidebar and the bottom panel slide back in. | ✅ done |
| 1409 | `panels-right-bottom` | `panels-right-bottom.tsx` | The bottom panel and the right sidebar slide shut until the window is one empty pane, then the sidebar and the bottom panel slide back in. | ✅ done |
| 1410 | `panels-top-left` | `panels-top-left.tsx` | The sidebar and the header slide shut until the window is one empty pane, then the header drops back in and the sidebar slides out under it. | ✅ done |
| 1433 | `person` | `person.tsx` | Arms and feet open out until the figure is spread wide, hold for a beat, and fold back in. | ✅ done |
| 1434 | `person-arms-spread` | `person-arms-spread.tsx` | The arms sink to the sides, sweep up past the shoulders and come down to rest, spread wide. | ✅ done |
| 1435 | `person-cycling` | `person-cycling.tsx` | The rider pedals two full turns with the spokes going round in the wheels and the wind streaming past behind, then coasts to a stop. | ✅ done |
| 1436 | `person-ellipse` | `person-ellipse.tsx` | The ring on the floor runs off to the front and a new one spreads out from the feet to take its place. | ✅ done |
| 1437 | `person-height` | `person-height.tsx` | The marks run up the scale from the floor, and the top one reaches across to the head to take the reading. | ✅ done |
| 1438 | `person-running` | `person-running.tsx` | The figure runs one full stride on each leg on the spot, arms driving against the legs. | ✅ done |
| 1439 | `person-sitting` | `person-sitting.tsx` | The seat reclines with the person in it and the legs come up, then it is brought upright again. | ✅ done |
| 1440 | `person-swimming` | `person-swimming.tsx` | Front crawl: both arms wheel over the head and through the water while the waves stream past | ✅ done |
| 1441 | `person-walking` | `person-walking.tsx` | The figure takes two long steps on the spot, arms swinging against the legs, and ends back in its stride. | ✅ done |
| 1442 | `person-walking-cane` | `person-walking-cane.tsx` | The cane is planted and the figure steps up past it, then the cane is lifted, swung forward and planted again. | ✅ done |
| 1443 | `person-walking-stick` | `person-walking-stick.tsx` | The stick is planted and the figure strides past it, then the stick is lifted, swung forward and planted again. | ✅ done |
| 1444 | `person-wheelchair` | `person-wheelchair.tsx` | The arm reaches back and pushes the wheel twice, the wheel spins and the chair rolls forward, then eases back into place. | ✅ done |
| 1445 | `person-wheelchair-mobility` | `person-wheelchair-mobility.tsx` | Reaches back and shoves the wheel round twice, body diving into each push, wheel coasting to a stop | ✅ done |
| 1446 | `persons-holding-hands` | `persons-holding-hands.tsx` | The two lift their joined hands high between them, hold them there and lower them again. | ✅ done |
| 1519 | `receipt` | `receipt.tsx` | drawn down into the till's printer slot, the receipt with its dollar sign chugs back out in four jerks and is torn off with a tilt | ✅ done |
| 1520 | `receipt-cent` | `receipt-cent.tsx` | drawn down into the till's printer slot, the receipt with its cent sign chugs back out in four jerks and is torn off with a tilt | ✅ done |
| 1521 | `receipt-euro` | `receipt-euro.tsx` | drawn down into the till's printer slot, the receipt with its euro sign chugs back out in four jerks and is torn off with a tilt | ✅ done |
| 1522 | `receipt-indian-rupee` | `receipt-indian-rupee.tsx` | drawn down into the till's printer slot, the receipt with its rupee sign chugs back out in four jerks and is torn off with a tilt | ✅ done |
| 1523 | `receipt-japanese-yen` | `receipt-japanese-yen.tsx` | drawn down into the till's printer slot, the receipt with its yen sign chugs back out in four jerks and is torn off with a tilt | ✅ done |
| 1524 | `receipt-pound-sterling` | `receipt-pound-sterling.tsx` | drawn down into the till's printer slot, the receipt with its pound sign chugs back out in four jerks and is torn off with a tilt | ✅ done |
| 1525 | `receipt-russian-ruble` | `receipt-russian-ruble.tsx` | drawn down into the till's printer slot, the receipt with its ruble sign chugs back out in four jerks and is torn off with a tilt | ✅ done |
| 1526 | `receipt-swiss-franc` | `receipt-swiss-franc.tsx` | drawn down into the till's printer slot, the receipt with its franc sign chugs back out in four jerks and is torn off with a tilt | ✅ done |
| 1527 | `receipt-text` | `receipt-text.tsx` | drawn into the printer slot and fed back out in jerks, each text line typed across just above the slot, then torn off with a tilt | ✅ done |
| 1528 | `receipt-turkish-lira` | `receipt-turkish-lira.tsx` | drawn down into the till's printer slot, the receipt with its lira sign chugs back out in four jerks and is torn off with a tilt | ✅ done |
| 1623 | `scroll` | `scroll.tsx` | The bottom roll winds up until the scroll is closed, holds a beat and runs back down. | ✅ done |
| 1624 | `scroll-text` | `scroll-text.tsx` | same roll-up as scroll; the roll covers the text lines and they come back one by one as it unrolls | ✅ done |
| 1652 | `shield` | `shield.tsx` | The shield fills up solid from its point to its rim, a glint of light crosses its face, and the ink sinks away again. | ✅ done |
| 1653 | `shield-ban` | `shield-ban.tsx` | Barred: the bar is drawn back like a bolt and slams home, two armour plates close in on it from both sides until the ban is a white slit in a solid shield, and after a beat they slide apart again. | ✅ done |
| 1654 | `shield-check` | `shield-check.tsx` | Protected: ink closes in from the rim until the shield is solid, the check is ticked on it in one white stroke and held, and the shield opens up again from the middle. | ✅ done |
| 1655 | `shield-cog` | `shield-cog.tsx` | The rim breaks into armour links that chase round the shield like a chain driven by the turning cog, then close up | ✅ done |
| 1656 | `shield-cog-corner` | `shield-cog-corner.tsx` | The cog is a winch: it reels the shield's rim in over the top, then spins back and pays it out again | ✅ done |
| 1657 | `shield-ellipsis` | `shield-ellipsis.tsx` | Passcode: a solid visor drops, the three dots are punched through it one by one, and it lifts open | ✅ done |
| 1658 | `shield-exclamation-point` | `shield-exclamation-point.tsx` | Alert: the stroke of the ! is raised and struck down on its dot, and the blow sends one alarm wave out of both sides of the shield, which thins out as it goes. | ✅ done |
| 1659 | `shield-half` | `shield-half.tsx` | A solid plate drops down the left half, falls away as its twin drops down the right half, then clears | ✅ done |
| 1660 | `shield-house` | `shield-house.tsx` | The house thumps down and protective waves spread from it across the shield; the rim flares as they arrive | ✅ done |
| 1661 | `shield-keyhole` | `shield-keyhole.tsx` | A vault: the keyhole turns a quarter and bolts shoot out of both sides, then it turns back and they slide home | ✅ done |
| 1662 | `shield-lock` | `shield-lock.tsx` | The shackle springs open and snaps shut, and the shield slams solid outwards from the padlock, then stands down | ✅ done |
| 1663 | `shield-minus` | `shield-minus.tsx` | One layer less: the rim swells to double plating while the minus draws in; the minus shoots back out and the extra layer comes off, spreading away and thinning out until nothing is left of it. | ✅ done |
| 1664 | `shield-off` | `shield-off.tsx` | Protection switched off: the slash pulls out, the shield closes up and turns solid from the rim inwards; then the slash strikes through it and the ink parts from the cut and drains away to both sides. | ✅ done |
| 1665 | `shield-plus` | `shield-plus.tsx` | One layer more: a second shield closes in from outside and clamps on while the plus draws in; the plus springs back to full size as the rim turns double thick, and the plating settles into the shield. | ✅ done |
| 1666 | `shield-question-mark` | `shield-question-mark.tsx` | Is it safe? The dot rises to the hook and the hook rolls back; then the question is written out again, the dot drops from its foot, and the rim of the shield firms up softly as it lands. | ✅ done |
| 1667 | `shield-user` | `shield-user.tsx` | The shield opens and sinks down both sides, runs up round the person again, closes over their head and turns bold for a moment. | ✅ done |
| 1668 | `shield-x` | `shield-x.tsx` | Struck out: the X is wiped off, then a blade slashes across the shield from the right and again from the left, each pass drawing one stroke of the X as it goes through. | ✅ done |
| 1890 | `sticker` | `sticker.tsx` | The sticker lifts a little and is pressed down flat, then the pressed corner curls up again. | ✅ done |
| 1891 | `sticky-note` | `sticky-note.tsx` | The corner of the note is peeled up wide and pressed down flat again, and two lines of text are written on it before they run out. | ✅ done |
| 1892 | `sticky-note-check` | `sticky-note-check.tsx` | Two lines are written on the note while the tick is drawn back, then the tick is flicked out with force and the note dips under it. | ✅ done |
| 1893 | `sticky-note-minus` | `sticky-note-minus.tsx` | Two lines are written on the note, then the minus strikes out with force and the second line is wiped off. | ✅ done |
| 1894 | `sticky-note-off` | `sticky-note-off.tsx` | The slash pulls out and two lines are written on the note, then the slash strikes back and the lines run off it. | ✅ done |
| 1895 | `sticky-note-plus` | `sticky-note-plus.tsx` | A line is written on the note, then the plus strikes out, one bar and then the other, and adds a second line. | ✅ done |
| 1896 | `sticky-note-x` | `sticky-note-x.tsx` | Two lines are written on the note, then the X is struck again in two strokes and each one wipes a line away. | ✅ done |
| 1897 | `sticky-notes` | `sticky-notes.tsx` | the front note goes back onto the one behind as a single stack, then is peeled off and slapped down next to it (slivers of the covered note removed) | ✅ done |
| 1938 | `tag` | `tag.tsx` | Two lines of text are written across the tag, stay a moment and run off again. | ✅ done |
| 1939 | `tag-plus` | `tag-plus.tsx` | The open side of the tag closes as the plus moves onto its middle, and then the plus goes back to its corner. | ✅ done |
| 1940 | `tag-x` | `tag-x.tsx` | The X slams down and the blow makes the outline whip back into its corner until only the X is left; a new tag runs out | ✅ done |
| 1941 | `tags` | `tags.tsx` | Two lines of text are written across the front tag, stay a moment and run off again. | ✅ done |
| 1975 | `thumbs-down` | `thumbs-down.tsx` | The thumb folds onto the fist and is jabbed down hard, ink runs down through the whole hand to the tip of the thumb, holds, and runs out the same way. | ✅ done |
| 1976 | `thumbs-up` | `thumbs-up.tsx` | The thumb folds onto the fist and is thrust up hard, ink runs up through the whole hand to the tip of the thumb, holds, and runs out the same way. | ✅ done |
| 1978 | `ticket` | `ticket.tsx` | the stub is ripped open down the perforation from the top, comes away to the right, and is laid back | ✅ done |
| 1979 | `ticket-check` | `ticket-check.tsx` | Ink closes in on the ticket, a white tick is drawn and the ticket opens again. | ✅ done |
| 1980 | `ticket-minus` | `ticket-minus.tsx` | The minus is struck, the ticket breaks into dashes along its edge and closes again. | ✅ done |
| 1981 | `ticket-percent` | `ticket-percent.tsx` | The price drops: the sign gives way to the discount, which climbs 10, 30, 50 as each number falls into place on the ticket, and the percent sign lands last. | ✅ done |
| 1982 | `ticket-plus` | `ticket-plus.tsx` | The plus turns a quarter, a second ticket comes out behind and slides back. | ✅ done |
| 1983 | `ticket-slash` | `ticket-slash.tsx` | Cancelled: the slash runs out both ways into a cut from edge to edge, the ticket comes apart in two halves, and they are fitted back together. | ✅ done |
| 1984 | `ticket-x` | `ticket-x.tsx` | A large X is struck across the ticket in two strokes and draws back to its place. | ✅ done |
| 1985 | `tickets` | `tickets.tsx` | Tickets for the show: the back ticket is tucked away and swings up wide from behind the front one, and the star of the show jumps out on the front ticket and takes a turn before it goes. | ✅ done |
| 1986 | `tickets-plane` | `tickets-plane.tsx` | the pair is fanned like tickets while the plane takes off behind the ticket's edge and flies back in from the perforation | ✅ done |
| 2163 | `zodiac-aquarius` | `zodiac-aquarius.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2164 | `zodiac-aries` | `zodiac-aries.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2165 | `zodiac-cancer` | `zodiac-cancer.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2166 | `zodiac-capricorn` | `zodiac-capricorn.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2167 | `zodiac-gemini` | `zodiac-gemini.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2168 | `zodiac-leo` | `zodiac-leo.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2169 | `zodiac-libra` | `zodiac-libra.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2170 | `zodiac-ophiuchus` | `zodiac-ophiuchus.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2171 | `zodiac-pisces` | `zodiac-pisces.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2172 | `zodiac-sagittarius` | `zodiac-sagittarius.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2173 | `zodiac-scorpio` | `zodiac-scorpio.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2174 | `zodiac-taurus` | `zodiac-taurus.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |
| 2175 | `zodiac-virgo` | `zodiac-virgo.tsx` | The sign thins to a fine line with its stars lit up like a constellation, and ink runs from star to star to draw it again. | ✅ done |

Improved in this batch (their rows above are updated): `calendar`, `calendar-1`, `calendar-arrow-down`, `calendar-arrow-left`, `calendar-arrow-right`, `calendar-arrow-up`, `calendar-check-2`, `calendar-chevrons-left`, `calendar-chevrons-right`, `calendar-clock`, `briefcase-plus`, `letter-a`, `letter-e`, `square-chart-gantt`, `square-code`, `square-dashed-bottom-code`, `square-divide`, `square-equal`, `square-kanban-plus`, `square-pause`, `square-sigma`, `file-axis-3d`, `file-chart-pie`, `file-clock`, `folder`, `folder-clock`, `folder-cog`.

## Batch 35 — 20 agents in parallel, by family (wave 3) (1154 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 357 | `case-lower` | `case-lower.tsx` | The two letters roll up to their capitals, stand there as AB for a moment and roll back. | ✅ done |
| 358 | `case-sensitive` | `case-sensitive.tsx` | The capital rolls down to lowercase as the small letter rolls up to a capital, and both roll back. | ✅ done |
| 359 | `case-upper` | `case-upper.tsx` | The two capitals roll down to lowercase, stand there as ab for a moment and roll back. | ✅ done |
| 361 | `cast` | `cast.tsx` | waves roll away, two fresh ones are thrown from the corner toward the screen (never touching it) and a solid play triangle starts on the screen | ✅ done |
| 558 | `cloud` | `cloud.tsx` | billows: a puff swells out of the big lobe, rolls over the top and sinks into the small one, which bulges as it takes it in | ✅ done |
| 559 | `cloud-backup` | `cloud-backup.tsx` | the history arrow winds up, spins one turn back in time, drawn in a little, and brakes into place (cloud-sync's turn reversed) | ✅ done |
| 561 | `cloud-cog` | `cloud-cog.tsx` | the cog drives the cloud: the outline breaks into chain links that run round as the cog makes a full turn, then closes up again | ✅ done |
| 565 | `cloud-fog` | `cloud-fog.tsx` | the fog streams across in two layers, top one right, bottom one left, each bank draining away as the next follows it in | ✅ done |
| 566 | `cloud-hail` | `cloud-hail.tsx` | Streaks and hailstones come down out of the cloud by turns and ease back into their places. | ✅ done |
| 578 | `cloudy` | `cloudy.tsx` | the far cloud sinks out of sight behind the near one, then rises out from behind it again (less time on the lone cloud) | ✅ done |
| 587 | `columns-2-plus-left` | `columns-2-plus-left.tsx` | the plus pushes in from the left edge and shoves the divider over, a solid new column drops in with the plus cut out of it, holds, runs out through the floor, and plus and divider glide back | ✅ done |
| 588 | `columns-2-plus-right` | `columns-2-plus-right.tsx` | the plus pushes in from the right edge and shoves the divider over, a solid new column drops in with the plus cut out of it, holds, runs out through the floor, and plus and divider glide back | ✅ done |
| 589 | `columns-3` | `columns-3.tsx` | Ink runs down the three columns one after another, leaving white gutters, and runs out through the floor. | ✅ done |
| 590 | `columns-3-cog` | `columns-3-cog.tsx` | As the cog turns, ink runs down the three columns one after another, and it runs out again as the cog turns back. | ✅ done |
| 591 | `columns-4` | `columns-4.tsx` | Ink runs down the four columns one after another, leaving white gutters, and runs out through the floor. | ✅ done |
| 613 | `corner-down-left` | `corner-down-left.tsx` | The arrowhead backs up its own pipe round the bend to a short down arrow, then shoots down, turns the corner left and runs past the end with its tail pulled along, and eases home | ✅ done |
| 614 | `corner-down-right` | `corner-down-right.tsx` | The arrowhead backs up its own pipe round the bend to a short down arrow, then shoots down, turns the corner right and runs past the end with its tail pulled along, and eases home | ✅ done |
| 615 | `corner-left-down` | `corner-left-down.tsx` | The arrowhead backs up its own pipe round the bend to a short left arrow, then shoots left, turns the corner down and runs past the end with its tail pulled along, and eases home | ✅ done |
| 616 | `corner-left-up` | `corner-left-up.tsx` | The arrowhead backs up its own pipe round the bend to a short left arrow, then shoots left, turns the corner up and runs past the end with its tail pulled along, and eases home | ✅ done |
| 617 | `corner-right-down` | `corner-right-down.tsx` | The arrowhead backs up its own pipe round the bend to a short right arrow, then shoots right, turns the corner down and runs past the end with its tail pulled along, and eases home | ✅ done |
| 618 | `corner-right-up` | `corner-right-up.tsx` | The arrowhead backs up its own pipe round the bend to a short right arrow, then shoots right, turns the corner up and runs past the end with its tail pulled along, and eases home | ✅ done |
| 619 | `corner-up-left` | `corner-up-left.tsx` | The arrowhead backs up its own pipe round the bend to a short up arrow, then shoots up, turns the corner left and runs past the end with its tail pulled along, and eases home | ✅ done |
| 620 | `corner-up-right` | `corner-up-right.tsx` | The arrowhead backs up its own pipe round the bend to a short up arrow, then shoots up, turns the corner right and runs past the end with its tail pulled along, and eases home | ✅ done |
| 686 | `door-closed` | `door-closed.tsx` | The handle is pressed down, the door swings open on its hinges, stands open for a moment and is drawn shut again. | ✅ done |
| 687 | `door-closed-cog` | `door-closed-cog.tsx` | The cog turns and winds the door open on its hinges, then turns back and draws it shut again. | ✅ done |
| 688 | `door-closed-locked` | `door-closed-locked.tsx` | The shackle springs open, the door swings open and is drawn shut, and the shackle clicks closed. | ✅ done |
| 689 | `door-closed-package` | `door-closed-package.tsx` | The parcel is lifted and set down on the doorstep, and the door swings open to take a look and is drawn shut again. | ✅ done |
| 690 | `door-open` | `door-open.tsx` | The door is drawn shut, the handle is pressed down, and it swings open again to where it stood. | ✅ done |
| 691 | `door-stairwell` | `door-stairwell.tsx` | The stairs fill in solid step by step from the bottom to the top, and clear again step by step on the way down. | ✅ done |
| 698 | `droplet` | `droplet.tsx` | drip: drawn up to a bead, swells, hangs, falls, splats and fills out into the full drop | ✅ done |
| 699 | `droplet-off` | `droplet-off.tsx` | the slash pulls back and the drop heals, drips once, and the slash strikes through it as it is full | ✅ done |
| 700 | `droplets` | `droplets.tsx` | drip, drip: the small drop and then the big one bead up, fall, splat and fill out | ✅ done |
| 704 | `ear` | `ear.tsx` | A note floats up and is taken in by the ear, and a bulge runs round the inner curl and down the outline until it thins away at the lobe. | ✅ done |
| 705 | `ear-off` | `ear-off.tsx` | The ear heals and a note heads for the opening; the slash strikes first and the note bounces off and drops | ✅ done |
| 706 | `earbuds` | `earbuds.tsx` | Sound fills the left bud from its stem up and leaves its tip in two waves, then the right one, and both run clear again. | ✅ done |
| 707 | `earbuds-off` | `earbuds-off.tsx` | The slash pulls back and sound fills both buds and leaves their tips in waves, then the slash strikes through and it drains away. | ✅ done |
| 732 | `expand` | `expand.tsx` | The four arrows shoot out to the corners with longer tails behind them, and the tails catch up. | ✅ done |
| 876 | `fullscreen` | `fullscreen.tsx` | The window draws in a little, then grows until its edges join the four corners into one big screen, and shrinks back to a window. | ✅ done |
| 889 | `gap-horizontal` | `gap-horizontal.tsx` | The two boxes close in a little, then move well apart so the gap between them grows, and settle back. | ✅ done |
| 890 | `gap-vertical` | `gap-vertical.tsx` | The two boxes, one above the other, close in a little, then move well apart so the gap grows, and settle back. | ✅ done |
| 936 | `grid-2x2` | `grid-2x2.tsx` | A solid tile travels round the four cells and sinks away where it started. | ✅ done |
| 937 | `grid-2x2-check` | `grid-2x2-check.tsx` | A solid tile goes through the cells, then the check is drawn and the tile sinks away. | ✅ done |
| 938 | `grid-2x2-plus` | `grid-2x2-plus.tsx` | A lit tile goes round the grid and into the empty fourth place, where the plus shows white on it, then moves on and sinks away. | ✅ done |
| 939 | `grid-2x2-x` | `grid-2x2-x.tsx` | A solid tile goes through the cells while the X lifts off, and sinks away as the X comes back down. | ✅ done |
| 940 | `grid-3x2` | `grid-3x2.tsx` | The top row is selected cell by cell and merged into one wide cell, then the dividers shoot back up and split it again | ✅ done |
| 941 | `grid-3x3` | `grid-3x3.tsx` | A wave grows a solid tile in each cell, and the same wave shrinks them back into the grid. | ✅ done |
| 942 | `grid-3x3-off` | `grid-3x3-off.tsx` | The slash draws back as tiles fill the grid, then it is drawn across again and the tiles shrink away. | ✅ done |
| 943 | `grid-lines` | `grid-lines.tsx` | A new line leaves each of the four and moves out by one cell, so the cross becomes a full grid, then they slide back in. | ✅ done |
| 944 | `grid-lines-horizontal` | `grid-lines-horizontal.tsx` | A new line leaves each of the two and moves out by one row until four stand evenly spaced, then they slide back in. | ✅ done |
| 945 | `grid-lines-vertical` | `grid-lines-vertical.tsx` | A new line leaves each of the two and moves out by one column until four stand evenly spaced, then they slide back in. | ✅ done |
| 946 | `grip` | `grip.tsx` | The dots draw together as if gripped, are moved a little way as one block, and spread out again. | ✅ done |
| 947 | `grip-horizontal` | `grip-horizontal.tsx` | The dots draw together as if gripped, are lifted as one block, and spread out again. | ✅ done |
| 948 | `grip-vertical` | `grip-vertical.tsx` | The dots draw together as if gripped, are lifted as one block, and spread out again. | ✅ done |
| 976 | `haze` | `haze.tsx` | the haze rises in drifting layers and swallows the sun up to its brow, then sinks back and the rays shoot out one after another | ✅ done |
| 979 | `heading-1` | `heading-1.tsx` | A line of plain text becomes a level 1 heading: the H grows from body size to its own size in bold and the 1 is written in beside it. | ✅ done |
| 980 | `heading-2` | `heading-2.tsx` | A line of plain text becomes a level 2 heading: the H grows from body size to its own size in bold and the 2 is written in beside it. | ✅ done |
| 981 | `heading-3` | `heading-3.tsx` | A line of plain text becomes a level 3 heading: the H grows from body size to its own size in bold and the 3 is written in beside it. | ✅ done |
| 982 | `heading-4` | `heading-4.tsx` | A line of plain text becomes a level 4 heading: the H grows from body size to its own size in bold and the 4 is written in beside it. | ✅ done |
| 983 | `heading-5` | `heading-5.tsx` | A line of plain text becomes a level 5 heading: the H grows from body size to its own size in bold and the 5 is written in beside it. | ✅ done |
| 984 | `heading-6` | `heading-6.tsx` | A line of plain text becomes a level 6 heading: the H grows from body size to its own size in bold and the 6 is written in beside it. | ✅ done |
| 985 | `headphone-off` | `headphone-off.tsx` | Notes play from the healed headphones until the slash is drawn across again and they shrink away. | ✅ done |
| 986 | `headphones` | `headphones.tsx` | The cups thump in turn and send out notes, thump together once, and everything draws in again. | ✅ done |
| 987 | `headset` | `headset.tsx` | The earcups fill as the caller speaks, then the microphone slides out and a speech bubble opens and closes. | ✅ done |
| 1041 | `italic` | `italic.tsx` | A text selection sweeps over the letter, which shows as a cut-out; inside it the letter clicks upright, is thrown into italic, and the selection runs off | ✅ done |
| 1042 | `iteration-ccw` | `iteration-ccw.tsx` | arrow is pulled back round its loop like a toy car, let go, runs the lap anticlockwise laying its line behind it | ✅ done |
| 1043 | `iteration-cw` | `iteration-cw.tsx` | arrow is pulled back round its loop like a toy car, let go, runs the lap clockwise laying its line behind it | ✅ done |
| 1051 | `key` | `key.tsx` | The key makes a clean quarter turn, holds for a moment and turns back. | ✅ done |
| 1052 | `key-round` | `key-round.tsx` | The key makes a clean quarter turn, holds for a moment and turns back. | ✅ done |
| 1053 | `key-square` | `key-square.tsx` | The key makes a clean quarter turn, holds for a moment and turns back. | ✅ done |
| 1054 | `keyboard` | `keyboard.tsx` | the first key switches the backlight on (white keys on black), keys flare as they are typed, the space bar thump puts it out | ✅ done |
| 1055 | `keyboard-music` | `keyboard-music.tsx` | Three piano keys fill solid one by one, then all together as a held chord that leans the keyboard down | ✅ done |
| 1056 | `keyboard-off` | `keyboard-off.tsx` | heals, backlight on, typing along the top row; the slash strikes and the light drains along the cut | ✅ done |
| 1073 | `layer-arrow-down` | `layer-arrow-down.tsx` | the sheet is picked (solid), the arrow shoots down and takes that layer out from under it, and it sinks away | ✅ done |
| 1074 | `layer-arrow-up` | `layer-arrow-up.tsx` | the sheet is picked (solid), the arrow shoots up and takes that layer off the top, and it is gone over the top | ✅ done |
| 1075 | `layers` | `layers.tsx` | Filled layer by layer: ink is poured over the stack, the top sheet soaks up its fill, then the one under it, then the last, until all three lie there solid black with clean gaps in between; then it drains away through the bottom in the same order. | ✅ done |
| 1076 | `layers-2` | `layers-2.tsx` | Printed: the top sheet is inked solid black, comes down flat on the sheet below, and when it is peeled up again it is blank and has left all its ink on the lower one, which dries away. | ✅ done |
| 1077 | `layers-arrow-down` | `layers-arrow-down.tsx` | Sent down the stack: the arrow is drawn back up and the top layer is picked, solid black; then the arrow shoots down and takes it along, from the top of the pile right to the bottom, white on the layer it carries, and the layer sinks away below. | ✅ done |
| 1078 | `layers-arrow-up` | `layers-arrow-up.tsx` | Brought up the stack: the arrow is drawn back down and the bottom layer is picked, solid black; then the arrow shoots up and takes it along, from the bottom of the pile right to the top, white on the layer it carries, and the layer is gone over the top. | ✅ done |
| 1079 | `layers-minus` | `layers-minus.tsx` | Two layers less: ink is poured over the stack until all three sheets are solid black, then the minus jabs at it and the bottom sheet is gone, jabs again and the middle one is gone too, and one sheet is left; after a beat they drop back out and the ink drains away. | ✅ done |
| 1080 | `layers-plus` | `layers-plus.tsx` | Two layers more: ink is poured over the stack until all three sheets are solid black and they slip together into a single one; then the plus is pressed and a second sheet drops out from under it, pressed again and there is a third; then the ink drains away. | ✅ done |
| 1081 | `layout-arrow-down` | `layout-arrow-down.tsx` | The arrow runs down the column, each tile goes solid as it passes, and the tiles empty again in the same order. | ✅ done |
| 1082 | `layout-arrow-right` | `layout-arrow-right.tsx` | The arrow runs along the row, each tile goes solid as it passes, and the tiles empty again in the same order. | ✅ done |
| 1083 | `layout-dashboard` | `layout-dashboard.tsx` | Widgets are resized: the left gutter slides up while the right one slides down (mirrored layout), and back | ✅ done |
| 1084 | `layout-freeform` | `layout-freeform.tsx` | Drag and drop: a mouse pointer comes up to the right tile, grabs it (it goes solid in its grip), drags it down into the free corner and lets go, has a look, then changes its mind and drags it back to where it was. | ✅ done |
| 1085 | `layout-grid` | `layout-grid.tsx` | The crossing of the gutters is dragged to one corner and then to the other, so the tiles grow and shrink before the grid comes back even. | ✅ done |
| 1086 | `layout-grid-circles` | `layout-grid-circles.tsx` | The four circles draw together a little and travel round to the next corner, clockwise. | ✅ done |
| 1087 | `layout-grid-plus` | `layout-grid-plus.tsx` | The plus is punched into the empty corner, a fourth tile opens there and nudges its neighbours, and it folds back into the plus. | ✅ done |
| 1088 | `layout-list` | `layout-list.tsx` | the list loads: text lines are pulled back into their pictures, then each picture comes in solid and shoots out its two lines, row by row | ✅ done |
| 1089 | `layout-panel-left` | `layout-panel-left.tsx` | navigating: a sidebar entry lights up and the tile beside it fills; the pick drops to the next entry and the other tile fills | ✅ done |
| 1090 | `layout-panel-top` | `layout-panel-top.tsx` | switching tabs: a header tab lights up and the tile under it fills; the pick moves to the other tab and the other tile fills | ✅ done |
| 1091 | `layout-template` | `layout-template.tsx` | the template is filled in: header, wide block, narrow block flood solid one after another, hold, then clear out in the same order | ✅ done |
| 1133 | `line-dot-bottom-vertical` | `line-dot-bottom-vertical.tsx` | The dot takes in most of its line and fills up with it, then the line runs out again as the dot empties. | ✅ done |
| 1134 | `line-dot-left-horizontal` | `line-dot-left-horizontal.tsx` | The dot takes in most of its line and fills up with it, then the line runs out again as the dot empties. | ✅ done |
| 1135 | `line-dot-right-horizontal` | `line-dot-right-horizontal.tsx` | The dot takes in most of its line and fills up with it, then the line runs out again as the dot empties. | ✅ done |
| 1136 | `line-dot-top-vertical` | `line-dot-top-vertical.tsx` | The dot takes in most of its line and fills up with it, then the line runs out again as the dot empties. | ✅ done |
| 1137 | `line-height` | `line-height.tsx` | The lines above and below close in until the letter is squashed flat, then it springs up tall and pushes them far apart. | ✅ done |
| 1138 | `line-squiggle` | `line-squiggle.tsx` | The line is taken back to its first S and drawn on from there, over the hill and round the loop, in one go. | ✅ done |
| 1139 | `line-style` | `line-style.tsx` | The dots and dashes close up into solid lines, then the lines snap apart again: first into dashes, then into dots. | ✅ done |
| 1178 | `lock` | `lock.tsx` | Locked up tight: the shackle springs out and swings wide open, hangs there, then slams shut, and with the click the whole lock turns solid black with a white keyhole; then the ink runs back out through the keyhole. | ✅ done |
| 1179 | `lock-keyhole` | `lock-keyhole.tsx` | The shackle swings open and snaps shut, and the lock turns solid around a white keyhole before the ink runs back out through it. | ✅ done |
| 1180 | `lock-keyhole-open` | `lock-keyhole-open.tsx` | The shackle closes, a key turns in the keyhole, and the shackle opens again as the ink runs out of the lock. | ✅ done |
| 1181 | `lock-open` | `lock-open.tsx` | Click, and it is free: the open shackle is slammed shut and the lock turns solid black, holds, then the shackle springs open again with a click that sparks at its tip and all the ink runs out of the lock. | ✅ done |
| 1182 | `log-in` | `log-in.tsx` | The arrow goes in through the doorway and the room closes up behind it, then the wall opens again and the arrow comes back out. | ✅ done |
| 1183 | `log-out` | `log-out.tsx` | The arrow goes out through the doorway and the door closes behind it, then it opens again and the arrow stretches back in. | ✅ done |
| 1222 | `margin` | `margin.tsx` | Keep your distance: the box swells until it fills the whole page; then the margins inflate out of all four edges like airbags, solid black, and squeeze it down to a little square, and let go, leaving just the right amount of white space. | ✅ done |
| 1223 | `margin-bottom` | `margin-bottom.tsx` | Keep your distance: the box stretches out until it touches the bottom edge; then the margin inflates out of that edge like an airbag, solid black, shoves the box clear off it, and let go, leaving just the right amount of white space. | ✅ done |
| 1224 | `margin-horizontal` | `margin-horizontal.tsx` | Keep your distance: the box stretches out until it touches the edges on both sides; then the margins inflate out of the left and the right edge like airbags, solid black, and squeeze it flat between them, and let go, leaving just the right amount of white space. | ✅ done |
| 1225 | `margin-left` | `margin-left.tsx` | Keep your distance: the box stretches out until it touches the left edge; then the margin inflates out of that edge like an airbag, solid black, shoves the box clear off it, and let go, leaving just the right amount of white space. | ✅ done |
| 1226 | `margin-right` | `margin-right.tsx` | Keep your distance: the box stretches out until it touches the right edge; then the margin inflates out of that edge like an airbag, solid black, shoves the box clear off it, and let go, leaving just the right amount of white space. | ✅ done |
| 1227 | `margin-top` | `margin-top.tsx` | Keep your distance: the box stretches out until it touches the top edge; then the margin inflates out of that edge like an airbag, solid black, shoves the box clear off it, and let go, leaving just the right amount of white space. | ✅ done |
| 1228 | `margin-vertical` | `margin-vertical.tsx` | Keep your distance: the box stretches out until it touches the edges on both sides; then the margins inflate out of the top and the bottom edge like airbags, solid black, and squeeze it flat between them, and let go, leaving just the right amount of white space. | ✅ done |
| 1274 | `mic` | `mic.tsx` | Sound waves run in from both sides and fill the capsule in two steps, then the level sinks back. | ✅ done |
| 1275 | `mic-audio-lines` | `mic-audio-lines.tsx` | bars hush to dots while the voice fills the mic, then a tall crest rolls from the centre bars outwards | ✅ done |
| 1276 | `mic-off` | `mic-off.tsx` | The slash draws back, a sound wave starts to fill the mic, and the slash comes down as the level sinks away. | ✅ done |
| 1277 | `mic-signal` | `mic-signal.tsx` | The waves go quiet, the mic fills up, and the waves go out again one after the other before it empties. | ✅ done |
| 1307 | `moon` | `moon.tsx` | phases: the shadow slides off to a full moon with craters, holds, and slides back (shorter hold) | ✅ done |
| 1308 | `moon-star` | `moon-star.tsx` | the moon waxes full and its star spins out in the light; the shadow returns and the star flares up again (shorter hold) | ✅ done |
| 1317 | `mouse` | `mouse.tsx` | The wheel is rolled down out of sight and the next turn of it comes in at the top. | ✅ done |
| 1318 | `mouse-left` | `mouse-left.tsx` | The left button is pressed in and ink spreads from it over the whole mouse, then draws back into the button. | ✅ done |
| 1319 | `mouse-off` | `mouse-off.tsx` | The slash draws back, the wheel is rolled down once, and the slash comes down again. | ✅ done |
| 1320 | `mouse-pointer` | `mouse-pointer.tsx` | The pointer draws back, darts forward and turns solid at the click, then opens again from the middle. | ✅ done |
| 1321 | `mouse-pointer-2` | `mouse-pointer-2.tsx` | The pointer draws back, darts forward and turns solid at the click, then opens again from the middle. | ✅ done |
| 1322 | `mouse-pointer-2-off` | `mouse-pointer-2-off.tsx` | The slash draws back and the pointer winds up to click, but the slash comes down across it as it lands. | ✅ done |
| 1323 | `mouse-pointer-ban` | `mouse-pointer-ban.tsx` | The pointer darts forward to click, and the sign turns solid with its bar struck across in white. | ✅ done |
| 1324 | `mouse-pointer-click` | `mouse-pointer-click.tsx` | sparks fly off as the pointer draws back, it darts in, clicks solid and fresh sparks burst out | ✅ done |
| 1325 | `mouse-right` | `mouse-right.tsx` | The right button is pressed in and ink spreads from it over the whole mouse, then draws back into the button. | ✅ done |
| 1349 | `nfc` | `nfc.tsx` | The waves draw in to four short marks and open out again one after another, from near to far. | ✅ done |
| 1463 | `pilcrow` | `pilcrow.tsx` | The bowl of the paragraph mark fills with solid ink and its two stems strike down in bold, one after the other, before the ink runs back out. | ✅ done |
| 1464 | `pilcrow-left` | `pilcrow-left.tsx` | the arrow backs up to where the line begins and the mark is inked solid, then it runs left leaving a line of words behind it, which close up into its shaft as the ink dries | ✅ done |
| 1465 | `pilcrow-right` | `pilcrow-right.tsx` | the arrow backs up to where the line begins and the mark is inked solid, then it runs right leaving a line of words behind it, which close up into its shaft as the ink dries | ✅ done |
| 1488 | `pointer` | `pointer.tsx` | The pointing finger is pressed down and three short rays spring out above its tip, then the finger comes up again. | ✅ done |
| 1489 | `pointer-off` | `pointer-off.tsx` | The slash pulls back and the finger presses down and lifts, then the slash comes down through the hand again. | ✅ done |
| 1511 | `radio` | `radio.tsx` | The transmitter pulses twice, and each time a new pair of waves pushes the one before it outwards. | ✅ done |
| 1512 | `radio-off` | `radio-off.tsx` | The slash pulls back and the transmitter sends out a wave, then the slash comes down through it again. | ✅ done |
| 1513 | `radio-receiver` | `radio-receiver.tsx` | turned on and playing: the aerial swings up, and on each beat the light swells, the set thumps and a music note jumps out of its top and floats away | ✅ done |
| 1514 | `radio-tower` | `radio-tower.tsx` | The mast pulses twice, and each time a new pair of waves pushes the one before it outwards. | ✅ done |
| 1537 | `recycle` | `recycle.tsx` | three arrows wind back, then chase one another one full turn round the triangle and brake | ✅ done |
| 1538 | `redo` | `redo.tsx` | The arrow is drawn back over its arc, leaps over it again a little past its place and eases home. | ✅ done |
| 1539 | `redo-2` | `redo-2.tsx` | The arrow is drawn back towards the bend, shoots out past its place pulling its tail along, and glides home. | ✅ done |
| 1540 | `redo-dot` | `redo-dot.tsx` | The arrow is drawn back over its arc and leaps over the dot, which swells as it passes and settles again. | ✅ done |
| 1541 | `refresh-ccw` | `refresh-ccw.tsx` | The arrows wind back and gather their tails in, then whirl once round anticlockwise with the tails streaming out behind until the ring is whole again. | ✅ done |
| 1542 | `refresh-ccw-dot` | `refresh-ccw-dot.tsx` | The arrows wind back and whirl once round while the dot in the middle swells, and everything eases home. | ✅ done |
| 1543 | `refresh-cw` | `refresh-cw.tsx` | The arrows wind back and gather their tails in, then whirl once round clockwise with the tails streaming out behind until the ring is whole again. | ✅ done |
| 1544 | `refresh-cw-off` | `refresh-cw-off.tsx` | The slash pulls out and the arrows wind back and start their lap, but half way round the slash strikes down and stops them dead. | ✅ done |
| 1548 | `repeat` | `repeat.tsx` | Two arrows pull back, then chase each other one full lap clockwise round the track, each head steering through the corners behind its own line | ✅ done |
| 1549 | `repeat-1` | `repeat-1.tsx` | repeat's lap as a lap counter: the 1 is wiped at the start and written back as the lap completes; heads now steer cleanly through the corners | ✅ done |
| 1550 | `repeat-2` | `repeat-2.tsx` | Two arrows pull back down their sides, then chase each other one full lap round the square, heads steering cleanly through the corners | ✅ done |
| 1578 | `rows-2` | `rows-2.tsx` | Ink runs along the two rows one after another, leaving white gutters, and runs out at the far side. | ✅ done |
| 1579 | `rows-2-plus-bottom` | `rows-2-plus-bottom.tsx` | the plus pushes in from the bottom edge and shoves the divider up, a solid new row sweeps in from the left with the plus cut out of it, holds, runs out on the right, and plus and divider glide back | ✅ done |
| 1580 | `rows-2-plus-top` | `rows-2-plus-top.tsx` | the plus pushes in from the top edge and shoves the divider down, a solid new row sweeps in from the left with the plus cut out of it, holds, runs out on the right, and plus and divider glide back | ✅ done |
| 1581 | `rows-3` | `rows-3.tsx` | Ink runs along the three rows one after another, leaving white gutters, and runs out at the far side. | ✅ done |
| 1582 | `rows-4` | `rows-4.tsx` | Ink runs along the four rows one after another, leaving white gutters, and runs out at the far side. | ✅ done |
| 1583 | `rss` | `rss.tsx` | the dot winds back into its corner and punches twice, each punch throwing a new wave that shoves the others outward | ✅ done |
| 1585 | `ruler` | `ruler.tsx` | The ruler swings level, a line is ruled along its edge with each mark jumping out to count it off, and it swings back as the line runs off the end. | ✅ done |
| 1586 | `ruler-dimension-line` | `ruler-dimension-line.tsx` | The end of the dimension line slides in as the ruler marks draw back, then it is pulled out to full length and the marks drop in behind it. | ✅ done |
| 1603 | `scan` | `scan.tsx` | The four brackets spread, a laser line sweeps down and back up between them, and the brackets snap in and lock on before they open out again. | ✅ done |
| 1604 | `scan-barcode` | `scan-barcode.tsx` | A laser line runs down the bars and leaves them bold, the brackets close in, and the bars slim down again from the top. | ✅ done |
| 1605 | `scan-box` | `scan-box.tsx` | A scanner line runs down the box, which turns solid behind it, and the brackets snap in on it before everything opens up again. | ✅ done |
| 1606 | `scan-eye` | `scan-eye.tsx` | The eye looks to one side and the other, the brackets close in and the pupil widens, and everything eases open. | ✅ done |
| 1607 | `scan-face` | `scan-face.tsx` | Face ID: the face rolls once around, the brackets lock and the eyes blink | ✅ done |
| 1608 | `scan-heart` | `scan-heart.tsx` | A laser line runs down the heart and leaves it solid, it gives one beat, and the ink runs out again. | ✅ done |
| 1609 | `scan-line` | `scan-line.tsx` | The brackets spread and the line runs up, sweeps all the way down and comes back to the middle, where the brackets snap in on it. | ✅ done |
| 1610 | `scan-qr-code` | `scan-qr-code.tsx` | A laser line runs down the code and leaves its square solid, the brackets close in, and the ink runs out again. | ✅ done |
| 1611 | `scan-search` | `scan-search.tsx` | The magnifier looks round the corners and fills with ink as the brackets close in on it, then everything opens again. | ✅ done |
| 1612 | `scan-square` | `scan-square.tsx` | A laser line runs down the square and leaves it solid, the brackets close in, and the ink runs out again. | ✅ done |
| 1613 | `scan-text` | `scan-text.tsx` | A laser line sweeps down and writes each line out again, and the brackets close in and ease open. | ✅ done |
| 1625 | `search` | `search.tsx` | The lines of a list race up through the glass and stop on the right one, thick and solid in the middle, before the list runs on. | ✅ done |
| 1626 | `search-check` | `search-check.tsx` | The glass sweeps over a list whose lines race through it, and the tick is flicked across it as it settles. | ✅ done |
| 1627 | `search-code` | `search-code.tsx` | The angle brackets run up out of the glass, indented lines of code come through it and stop for a beat, then they run on and the brackets are back. | ✅ done |
| 1628 | `search-exclamation-point` | `search-exclamation-point.tsx` | The glass sweeps over a list whose lines race through it, and the exclamation mark comes down into it again as it settles. | ✅ done |
| 1629 | `search-slash` | `search-slash.tsx` | The glass sweeps over a list whose lines race through it, and the slash is drawn across the empty glass as it settles. | ✅ done |
| 1630 | `search-sparkles` | `search-sparkles.tsx` | The two sparkles draw in, a big solid one opens inside the glass and closes, and the two open out again. | ✅ done |
| 1631 | `search-x` | `search-x.tsx` | The glass sweeps over a list whose lines race through it, and the x is struck again with two strokes as it settles. | ✅ done |
| 1636 | `separator-horizontal` | `separator-horizontal.tsx` | the line withdraws and the two halves close into a diamond, then the line shoots out from the middle and drives them apart | ✅ done |
| 1637 | `separator-vertical` | `separator-vertical.tsx` | the line withdraws and the two halves close into a diamond, then the line shoots out from the middle and drives them apart | ✅ done |
| 1688 | `signal` | `signal.tsx` | Full signal: the four bars drop to the baseline and shoot up again thick, one after another, stand at full strength for a beat and settle to their normal weight. | ✅ done |
| 1689 | `signal-high` | `signal-high.tsx` | The three bars drop and shoot up again thick one after another, a single dot comes up where the last bar is missing, and it goes out again. | ✅ done |
| 1690 | `signal-low` | `signal-low.tsx` | The one bar drops and shoots up thick, dots come up in the places of the three missing bars, and the dots go out again from the far end. | ✅ done |
| 1691 | `signal-medium` | `signal-medium.tsx` | Both bars drop and shoot up again thick, dots come up where the other two bars are missing, and the dots go out again from the far end. | ✅ done |
| 1724 | `spline` | `spline.tsx` | the top anchor is picked (turns solid) and dragged down with the curve following, then put back | ✅ done |
| 1725 | `spline-pointer` | `spline-pointer.tsx` | the pointer moves to the curve, pulls it down by the middle until it is taut, lets go and the curve snaps back | ✅ done |
| 1900 | `stretch-horizontal` | `stretch-horizontal.tsx` | the two boxes shrink to a short and a longer width, then are pulled out to the full width one after the other | ✅ done |
| 1901 | `stretch-vertical` | `stretch-vertical.tsx` | the two boxes shrink to a short and a longer height, then are pulled out to the full height one after the other | ✅ done |
| 1902 | `strikethrough` | `strikethrough.tsx` | a selection sweeps over the S (white in solid ink), the strike comes off, is shot through it again, and the selection runs off | ✅ done |
| 1903 | `stroke-line-cap-butt` | `stroke-line-cap-butt.tsx` | the thick stroke is pulled back along its dashed path, then runs out and stops dead flat where the path ends | ✅ done |
| 1904 | `stroke-line-cap-round` | `stroke-line-cap-round.tsx` | the thick stroke is pulled back, runs out to the path's last point and pauses cut flat, then the round cap swells out around it | ✅ done |
| 1905 | `stroke-line-cap-square` | `stroke-line-cap-square.tsx` | the thick stroke is pulled back, runs out to the path's last point and pauses, then the square cap extends past it | ✅ done |
| 1906 | `stroke-line-join-bevel` | `stroke-line-join-bevel.tsx` | the edges run on until they meet in a point, then the point is sliced off and the loose tip flies away | ✅ done |
| 1907 | `stroke-line-join-miter` | `stroke-line-join-miter.tsx` | the corner is cut back flat, then the two outer edges shoot on until they meet in the sharp point | ✅ done |
| 1908 | `stroke-line-join-round` | `stroke-line-join-round.tsx` | a compass arm reaches out from the path's corner, swings back wiping the outer corner away, then swings round and draws it as one round arc | ✅ done |
| 1909 | `stroke-width` | `stroke-width.tsx` | the two heavy strokes thin down to lines, then the weight goes up bar by bar: medium, then full | ✅ done |
| 1910 | `subscript` | `subscript.tsx` | The 2 goes back to full size on the same line as the x, stands there for a beat, and is set small below the line again. | ✅ done |
| 1919 | `superscript` | `superscript.tsx` | The 2 goes back to full size on the same line as the x, stands there for a beat, and is set small above the line again. | ✅ done |
| 1957 | `text-align-center` | `text-align-center.tsx` | The lines change length twice as the text flows, always centred. | ✅ done |
| 1958 | `text-align-end` | `text-align-end.tsx` | The lines change length twice as the text flows, always flush right. | ✅ done |
| 1959 | `text-align-justify` | `text-align-justify.tsx` | The lines draw in to ragged lengths, then are pulled flush to both edges. | ✅ done |
| 1960 | `text-align-justify-center` | `text-align-justify-center.tsx` | The lines draw in to ragged lengths, then are pulled flush to both edges, with the last line kept centred. | ✅ done |
| 1961 | `text-align-justify-end` | `text-align-justify-end.tsx` | The lines draw in to ragged lengths, then are pulled flush to both edges, with the last line kept right. | ✅ done |
| 1962 | `text-align-justify-start` | `text-align-justify-start.tsx` | The lines draw in to ragged lengths, then are pulled flush to both edges, with the last line kept left. | ✅ done |
| 1963 | `text-align-start` | `text-align-start.tsx` | The lines change length twice as the text flows, always flush left. | ✅ done |
| 1964 | `text-cursor` | `text-cursor.tsx` | The curls draw in to a plain bar, it blinks once and the curls run out again. | ✅ done |
| 1965 | `text-cursor-input` | `text-cursor-input.tsx` | The cursor types a line into the field in three steps and runs back over it. | ✅ done |
| 1966 | `text-initial` | `text-initial.tsx` | The A shrinks to an ordinary letter with the text running under it, then swells into a drop cap and shoves both lines aside | ✅ done |
| 1967 | `text-pen` | `text-pen.tsx` | The pen drags back along the last line taking the ink off, then rewrites it in three small strokes and returns | ✅ done |
| 1968 | `text-quote` | `text-quote.tsx` | The quoted lines draw back for a large quotation mark, then run out again and wipe it away. | ✅ done |
| 1969 | `text-search` | `text-search.tsx` | The magnifying glass slides out over the middle line and, as it moves back, the words appear behind it highlighted in bold. | ✅ done |
| 1970 | `text-wrap` | `text-wrap.tsx` | The arrow is pulled back to its own row, then runs right, swings round the bend and pushes the wrapped word out | ✅ done |
| 2001 | `touchpad` | `touchpad.tsx` | A fingertip lands, glides across the pad and lifts, and the left button is pressed. | ✅ done |
| 2002 | `touchpad-off` | `touchpad-off.tsx` | A fingertip glides across the pad until the slash strikes and the lines part. | ✅ done |
| 2039 | `type` | `type.tsx` | The arms of the T draw in to a text cursor, it blinks softly and the arms run out again. | ✅ done |
| 2040 | `type-outline` | `type-outline.tsx` | The hollow T is lifted and struck onto the page, prints solid, and the ink drains out from the top | ✅ done |
| 2043 | `underline` | `underline.tsx` | The U hops while the line gathers under it, slams down and squeezes the line out to both sides | ✅ done |
| 2093 | `vector-polygon` | `vector-polygon.tsx` | one corner is picked (turns solid) and dragged deep into the shape with its two edges following, then dragged back | ✅ done |
| 2094 | `vector-square` | `vector-square.tsx` | the bottom-right handle is picked (turns solid) and dragged in so the whole box shrinks to the opposite corner, then dragged back out | ✅ done |
| 2176 | `zoom-in` | `zoom-in.tsx` | The lens comes closer and its plus is magnified, big and bold, then it moves back. | ✅ done |
| 2177 | `zoom-out` | `zoom-out.tsx` | The lens draws back into the distance and gets small, then comes back. | ✅ done |

Improved in this batch (their rows above are updated): `map-pin-minus`, `building-complex`, `building-complex-plus`, `church`, `factory`, `mail-clock`, `mail-dot`, `image`, `image-sparkles`, `heart-handshake`, `person-height`, `sticky-note-plus`, `sticky-note-x`, `sticky-notes`, `package-2`, `package-plus`, `package-x`, `clipboard-pen`, `land-plot`, `shield-cog`, `shield-cog-corner`, `laptop-minimal-check`, `ticket-minus`, `sticky-note-minus`.

## Batch 36 — 20 agents in parallel, by family (wave 4) (1352 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 296 | `bus-front` | `bus-front.tsx` | The headlights come on, the windscreen goes dark and its sign rolls to 42, then it all clears again. | ✅ done |
| 341 | `car-battery` | `car-battery.tsx` | A solid level climbs the battery in three steps until it is full, holds and drains away again. | ✅ done |
| 342 | `car-front` | `car-front.tsx` | The two headlights light up wide, dim and light up again, and go down to their size. | ✅ done |
| 343 | `car-taxi-front` | `car-taxi-front.tsx` | The sign on the roof lights up and a chequered band runs across the front of the cab. | ✅ done |
| 344 | `caravan` | `caravan.tsx` | Dusk comes down over the caravan with its window lit, the light goes on in the door, and day breaks again. | ✅ done |
| 350 | `carets-to-axis-dashed-horizontal` | `carets-to-axis-dashed-horizontal.tsx` | The carets back off while the dashes bunch into a short bar between them, then pinch it and the dashes squirt back out to their places | ✅ done |
| 351 | `carets-to-axis-dashed-vertical` | `carets-to-axis-dashed-vertical.tsx` | Same squeeze sideways: the dashes bunch up, the carets pinch them and they fly back out along the axis | ✅ done |
| 352 | `carets-to-axis-horizontal` | `carets-to-axis-horizontal.tsx` | The carets back off while the axis gathers into a short bar, then pinch it and it squirts out to full length | ✅ done |
| 353 | `carets-to-axis-vertical` | `carets-to-axis-vertical.tsx` | Same squeeze sideways: the gathered axis is pinched by the carets and shoots out up and down | ✅ done |
| 354 | `carrot` | `carrot.tsx` | Two bites are taken off the tip, each flicking the leaves a little, and the carrot grows back to its point. | ✅ done |
| 355 | `carton` | `carton.tsx` | The drink rises in the front of the carton with a small wave on its surface, and goes down again. | ✅ done |
| 356 | `carton-off` | `carton-off.tsx` | The slash pulls back, the drink rises in the carton, and the slash comes down again as the drink runs out. | ✅ done |
| 367 | `chart-area` | `chart-area.tsx` | A surge rolls through the data from left to right, point by point, and ends as the high on the right | ✅ done |
| 373 | `chart-bell-curve` | `chart-bell-curve.tsx` | The area under the curve fills in from left to right until the bell is solid, and clears away the same way. | ✅ done |
| 380 | `chart-gantt` | `chart-gantt.tsx` | A deadline line drops in and drives the task bars back against the axis, then backs off and they slide out to their dates | ✅ done |
| 386 | `chart-no-axes-combined` | `chart-no-axes-combined.tsx` | Everything sinks low and flat, then the columns shoot up one after another and lift the trend line above them | ✅ done |
| 387 | `chart-no-axes-gantt` | `chart-no-axes-gantt.tsx` | The tasks draw in to their first days, then run out to full length as bold bars one after another, and slim down again. | ✅ done |
| 389 | `chart-quadrant` | `chart-quadrant.tsx` | The dividers swing a quarter turn like a revolving door and carry every item into the next quadrant | ✅ done |
| 391 | `chart-scatter` | `chart-scatter.tsx` | finding the trend: the scattered points fall into line, a trend line is struck through them, and they scatter back | ✅ done |
| 435 | `circle` | `circle.tsx` | Ink closes in from the ring until the circle is a solid disc, stays lit for a beat and opens up again from the middle. | ✅ done |
| 457 | `circle-divide` | `circle-divide.tsx` | The sign gathers into one ball that splits in two, and the bar shoots out between the halves. | ✅ done |
| 459 | `circle-dot` | `circle-dot.tsx` | This one: a radio button. The dot goes out, a pointer glides in and clicks, and at the click the dot bursts in big and solid, nearly filling the ring; the pointer leaves and it settles to its size: selected. | ✅ done |
| 462 | `circle-equal` | `circle-equal.tsx` | The two bars go out of balance, first one longer and then the other, and even out to exactly the same length. | ✅ done |
| 486 | `circle-letter-p-off` | `circle-letter-p-off.tsx` | The slash pulls out and the P rises whole, until the slash comes back down through it and sets it in its place. | ✅ done |
| 500 | `circle-pause` | `circle-pause.tsx` | The two bars open like a gate and shut to their place in one firm move. | ✅ done |
| 501 | `circle-percent` | `circle-percent.tsx` | Ink sweeps once round the circle like a pie chart filling up, stands full for a beat, and runs out the way it came. | ✅ done |
| 507 | `circle-power` | `circle-power.tsx` | the upright is pushed in like a plunger and the arc goes out; it pops up and a fresh charge races round the arc (square-power) | ✅ done |
| 508 | `circle-question-mark` | `circle-question-mark.tsx` | The hook of the question mark reels down into its dot and springs back out larger in one sweep before it settles. | ✅ done |
| 509 | `circle-slash` | `circle-slash.tsx` | the slash winds back and strikes from rim to rim, the ring's halves slip apart along the cut, hang and slide back (square-slash) | ✅ done |
| 510 | `circle-slash-2` | `circle-slash-2.tsx` | nothing left: the slash pulls out, the ring fills up like a glass, the slash strikes and the contents part along the cut and are wiped out to the rim | ✅ done |
| 511 | `circle-small` | `circle-small.tsx` | The ring closes in to a solid dot, grows big and bold as if switched on, then settles to its own size and opens up again from the middle. | ✅ done |
| 514 | `circle-stop` | `circle-stop.tsx` | Ink closes in from the ring until the button is solid with a white stop square, the square is pressed in and comes back, and the button opens up again. | ✅ done |
| 517 | `circle-x` | `circle-x.tsx` | Ink closes in until the button is solid while the X is struck across it in white with two strokes, and it opens up again. | ✅ done |
| 521 | `clef-alto` | `clef-alto.tsx` | The outer bar is plucked like a string, swings a few times and comes to rest, giving the rest of the clef one push. | ✅ done |
| 522 | `clef-bass` | `clef-bass.tsx` | A note head runs along the clef from the head to the tail, and the two dots swell as it passes them. | ✅ done |
| 523 | `clef-treble` | `clef-treble.tsx` | A note head runs along the whole clef from the tail into the curl, laying the line down again behind it. | ✅ done |
| 534 | `clipboard-type` | `clipboard-type.tsx` | T draws in its arms into a text cursor, jumps to the line start, types a word in three strokes, blinks, backspaces and opens into the T again (new) | ✅ done |
| 535 | `clipboard-x` | `clipboard-x.tsx` | The X lifts off, tilted, and slams back down, and the blow floods the whole board with ink, which then clears. | ✅ done |
| 598 | `cone` | `cone.tsx` | a thick solid slice starts at the tip, sweeps down the cone growing with it, rests on the base and is drawn back up to nothing | ✅ done |
| 635 | `cuboid` | `cuboid.tsx` | the far end is rammed back along the block to a short stub, holds, then it is extruded out to full length again | ✅ done |
| 639 | `cylinder` | `cylinder.tsx` | an engine piston: the top drops all the way down the bore with a thud and is fired back up | ✅ done |
| 652 | `decimals-arrow-left` | `decimals-arrow-left.tsx` | One decimal fewer: a second zero is drawn out of the first as the arrow winds back, then the arrow shoots left and slams it back in, knocking the number | ✅ done |
| 653 | `decimals-arrow-right` | `decimals-arrow-right.tsx` | One decimal more: the second zero slips inside the first as the arrow winds up, then the arrow shoots right and pulls it out into place, tugging the number along | ✅ done |
| 659 | `diameter` | `diameter.tsx` | The far end is reeled in like a tape measure and the ring shrinks back with it, then the tape shoots across and both halves of the ring sweep round to meet its end | ✅ done |
| 671 | `diff` | `diff.tsx` | The upright is pulled out and the bars close up into an equals sign, then the upright stabs down through the top bar and knocks the lower one away: plus over minus | ✅ done |
| 672 | `disc` | `disc.tsx` | ink burns outwards over the disc until it is solid, two flashes of light sweep round on it, and it clears from the hub | ✅ done |
| 673 | `disc-2` | `disc-2.tsx` | the vinyl is laid down black in one sweep round the label, its light is scratched back and forth, then it is let go to spin clear | ✅ done |
| 674 | `disc-3` | `disc-3.tsx` | flicked and spun up, the disc goes solid black and its two shine marks race round as white streaks, then it clears again | ✅ done |
| 675 | `disc-album` | `disc-album.tsx` | a black vinyl slides out of the sleeve, spins with light on its grooves, slips back in (overflow) | ✅ done |
| 677 | `divide` | `divide.tsx` | The dots draw back, then punch into the bar from both sides and break it into two equal halves that fly apart, hang there and ease back together | ✅ done |
| 692 | `dot` | `dot.tsx` | The dot ducks, leaps up, falls back and lands with one round ripple that spreads and thins away | ✅ done |
| 701 | `drum` | `drum.tsx` | The sticks strike the head in turn, left and right, and then both together, and the drum gives a little under each hit. | ✅ done |
| 714 | `eighth-note` | `eighth-note.tsx` | struck, the head fills solid; struck again, a second flag flicks out (a sixteenth); then it folds in and drains | ✅ done |
| 715 | `eighth-notes` | `eighth-notes.tsx` | the heads are struck da-dum and fill; struck together, a second beam shoots across; then it runs back and they drain | ✅ done |
| 716 | `eject` | `eject.tsx` | The triangle presses down on the bar, which goes solid, then pushes back up and carries the load out through its tip. | ✅ done |
| 718 | `ellipse` | `ellipse.tsx` | The ellipse draws in its width and grows tall, passing through a circle, then eases back out wide. | ✅ done |
| 719 | `ellipsis` | `ellipsis.tsx` | The first dot swings over the other two and lands at the far end as they move up a place. | ✅ done |
| 720 | `ellipsis-vertical` | `ellipsis-vertical.tsx` | The top dot swings round the other two and lands at the bottom as they move up a place. | ✅ done |
| 723 | `equal` | `equal.tsx` | the top bar grows long and the bottom one short; the surplus piece breaks off, tumbles onto the short one and makes them equal | ✅ done |
| 724 | `equal-approximately` | `equal-approximately.tsx` | ripples run along the wavy bars while their lengths trade places, long and short, and come out about the same | ✅ done |
| 725 | `equal-approximately-not` | `equal-approximately-not.tsx` | the slash pulls back, one rippling bar runs long and the other short, the slash strikes, stops the ripples and jolts the sign | ✅ done |
| 726 | `equal-not` | `equal-not.tsx` | Slash pulls back, top bar runs out long while the bottom one draws in short (plainly unequal), the slash strikes through, bars even out | ✅ done |
| 727 | `eraser` | `eraser.tsx` | Tipped up on its corner, it scrubs right along its ground line in two hard strokes until the line is rubbed out, then slides home leaving the line behind it | ✅ done |
| 731 | `exclamation-mark` | `exclamation-mark.tsx` | The stem draws up and comes down hard, the mark stands in heavy type for a beat and eases back to its normal weight. | ✅ done |
| 747 | `fast-forward` | `fast-forward.tsx` | Solid arrow-shaped bursts stream through both triangles, faster and faster, and the last one carries the pair out to the right (rewind should mirror this) | ✅ done |
| 810 | `film` | `film.tsx` | The strip runs through the gate one frame at a time, and one of the frames that comes past holds a solid play mark. | ✅ done |
| 871 | `forklift` | `forklift.tsx` | a crate lands on the forks, the truck noses down under the weight, the forks carry it up the mast and set it down | ✅ done |
| 951 | `guitar` | `guitar.tsx` | A pick strums down across the twanging strings and two music notes spring out, one after the other | ✅ done |
| 952 | `guitar-electric` | `guitar-electric.tsx` | A pick sweeps across the strings, they ring, and a lightning bolt answers above the guitar. | ✅ done |
| 953 | `half-note` | `half-note.tsx` | Struck twice, it runs through the note values: the head fills up (quarter), a flag flicks out (eighth), then it returns to a half note | ✅ done |
| 974 | `hash` | `hash.tsx` | The two uprights are drawn up and strike back down, then the two crossbars shoot across them, all bold for a moment. | ✅ done |
| 997 | `helicopter` | `helicopter.tsx` | Rotors spin up and it lifts straight off out of the frame, the downwash curling away along the ground, then lands | ✅ done |
| 998 | `hexagon` | `hexagon.tsx` | The space inside turns by one side as it closes, holds solid, and turns open again. | ✅ done |
| 999 | `highlighter` | `highlighter.tsx` | The marker stands up on its chisel tip and sweeps across, laying a thick solid band; the band sits a beat and dries off from its start as the marker swings back | ✅ done |
| 1006 | `hot-air-balloon` | `hot-air-balloon.tsx` | the envelope sags, the burner flame roars up out of the basket and the hot air fills it out taut, then it eases back | ✅ done |
| 1038 | `infinity` | `infinity.tsx` | Line opens and chases its own tail round the eight for two laps until head catches tail | ✅ done |
| 1049 | `kayak` | `kayak.tsx` | A paddler pops up in the cockpit and strokes one side then the other, wet blades solid, leaving rings on the water | ✅ done |
| 1057 | `lambda` | `lambda.tsx` | The sign is written over in bold, one stroke after the other, and slims back to its normal weight. | ✅ done |
| 1234 | `medal` | `medal.tsx` | Gold is poured down over the disc with the 1 standing out in white, and runs out again below. | ✅ done |
| 1273 | `metronome` | `metronome.tsx` | The weighted arm swings fully over and back, twice, with tick strokes sparking off the weight at each end | ✅ done |
| 1288 | `minus` | `minus.tsx` | The bar gets shorter from both ends in two even steps, waits, and runs back out to its full length. | ✅ done |
| 1311 | `moped` | `moped.tsx` | The front wheel lifts a little as it pulls away, the road runs past below, and it comes down level again. | ✅ done |
| 1313 | `motorbike` | `motorbike.tsx` | The motorbike lifts its front wheel while the road runs past under it, and comes down level as it slows. | ✅ done |
| 1359 | `numbers` | `numbers.tsx` | The digits 1, 2 and 3 are written again in order in a bold stroke that settles to its normal weight. | ✅ done |
| 1362 | `octagon` | `octagon.tsx` | The space inside turns by one side as it closes, holds solid, and turns open again. | ✅ done |
| 1363 | `octagon-exclamation-point` | `octagon-exclamation-point.tsx` | The exclamation mark jumps up as the sign floods solid around it, comes down again, and the sign clears from the middle out. | ✅ done |
| 1364 | `octagon-minus` | `octagon-minus.tsx` | The minus punches out into a wide white bar as the sign floods solid, then the sign clears from the middle out. | ✅ done |
| 1365 | `octagon-pause` | `octagon-pause.tsx` | The two bars open like a gate and shut to their place in one firm move. | ✅ done |
| 1366 | `octagon-x` | `octagon-x.tsx` | The X lifts off and slams back down, the sign floods solid around it, then it clears from the middle out. | ✅ done |
| 1367 | `omega` | `omega.tsx` | Big O: feet reel in, the ring closes and swells into a big O, then opens and sets its feet down | ✅ done |
| 1383 | `paint-bucket` | `paint-bucket.tsx` | Rocks back, tips over its lip and pours a fat stream into a pool while the paint inside stays level; the tail falls away and one last drop falls into its place | ✅ done |
| 1384 | `paint-gun` | `paint-gun.tsx` | Swings up, the trigger is squeezed and it sweeps down, specks streaking out and a solid coat growing down the wall; the coat runs off and a last puff of specks spreads to rest | ✅ done |
| 1385 | `paint-roller` | `paint-roller.tsx` | The roller is pulled down the wall leaving a wide solid band of paint, which runs dry from the top as the roller goes back. | ✅ done |
| 1386 | `paintbrush` | `paintbrush.tsx` | Cocked back, then swept down and round in an arc, leaving one fat curved brushstroke that runs dry from its start as the brush comes back | ✅ done |
| 1387 | `paintbrush-vertical` | `paintbrush-vertical.tsx` | The brush is swept across in an arc, leaving a thick curve of paint that runs dry from where it began as the brush comes back. | ✅ done |
| 1414 | `parentheses` | `parentheses.tsx` | Three dots are typed between them as they make room, then they clap shut over the dots and reopen empty | ✅ done |
| 1418 | `pause` | `pause.tsx` | The two bars open like a gate and shut to their place in one firm move. | ✅ done |
| 1421 | `pen` | `pen.tsx` | Picked up, signs a tall wave that calms into a flourish, rolling upright as it writes with the nib on the ink; the ink dries off and the pen swings home | ✅ done |
| 1422 | `pen-line` | `pen-line.tsx` | Set down at the start of the line, which draws back to meet it, then rules the line out again in one confident stroke, tipping upright, and swings home | ✅ done |
| 1423 | `pen-off` | `pen-off.tsx` | The slash pulls back and the pen heals and starts to sign like pen; the slash strikes, knocks it back to its place and cuts it, and the ink is gone | ✅ done |
| 1431 | `percent` | `percent.tsx` | Slash winds back, swings half a turn like a bat and knocks both zeros round into each other's places | ✅ done |
| 1447 | `phi` | `phi.tsx` | Stem is drawn up out of the ring, held, then driven back down through it, dragging the ring down the rod before it slides home | ✅ done |
| 1457 | `pi` | `pi.tsx` | pulls its legs into its roof and 3 .1 4 rolls down out of it, then rolls up again | ✅ done |
| 1458 | `piano` | `piano.tsx` | A run up the five white keys, then a held chord that sinks the piano; a note flies out on each | ✅ done |
| 1460 | `picture-in-picture` | `picture-in-picture.tsx` | The arrow pushes the small window out over the corner of the screen, where it fills up solid, then it is drawn back in. | ✅ done |
| 1461 | `picture-in-picture-2` | `picture-in-picture-2.tsx` | The small window glides into the big screen, which closes behind it, then goes back to its corner and fills up solid before it opens. | ✅ done |
| 1472 | `plane` | `plane.tsx` | The plane draws away along its nose with three streaks of air behind it, and comes gliding back. | ✅ done |
| 1473 | `plane-landing` | `plane-landing.tsx` | The runway rushes past as the plane levels out and touches down, slows to a stop, and the plane goes back up onto its approach. | ✅ done |
| 1474 | `plane-off` | `plane-off.tsx` | The slash pulls back and the plane draws away with streaks of air behind it, then comes back and is crossed out again. | ✅ done |
| 1475 | `plane-takeoff` | `plane-takeoff.tsx` | The plane settles on the runway, the ground rushes past under it, and it lifts its nose and climbs again. | ✅ done |
| 1477 | `play` | `play.tsx` | The triangle fills up solid from flat side to tip like a track running, kicks once, and the fill runs out through the tip | ✅ done |
| 1478 | `play-off` | `play-off.tsx` | the slash pulls out, the triangle heals and fills up like play; the slash strikes, cuts the ink off and the rest runs back to the start | ✅ done |
| 1485 | `plus` | `plus.tsx` | The arms draw in, then grow in two firm steps until the plus fills its frame, and ease back. | ✅ done |
| 1503 | `pyramid` | `pyramid.tsx` | Three courses of stone are set on top of one another until it stands solid, then the ink drains off from the top down. | ✅ done |
| 1505 | `question-mark` | `question-mark.tsx` | The ink of the hook runs down into the dot, which swells with it, while the next question is written in behind it. | ✅ done |
| 1506 | `quote` | `quote.tsx` | The two marks go out to the ends of three lines of text as they are typed, then come back together and open up. | ✅ done |
| 1510 | `radical` | `radical.tsx` | Bar is reeled back, an x drops into the space, and the bar shoots out over it to take it under the root | ✅ done |
| 1515 | `radius` | `radius.tsx` | Like compasses: the radius swings back rubbing the circle out, then sweeps round again drawing it | ✅ done |
| 1529 | `rectangle-circle` | `rectangle-circle.tsx` | Ink runs into the part the circle and the rectangle share, waits there, and runs on out through the rest of the circle. | ✅ done |
| 1530 | `rectangle-ellipsis` | `rectangle-ellipsis.tsx` | The three dots are deleted, and a text cursor steps along and types them again one after another. | ✅ done |
| 1531 | `rectangle-goggles` | `rectangle-goggles.tsx` | Light runs over the visor: the lens darkens, two bright streaks glide across it, and it clears again. | ✅ done |
| 1532 | `rectangle-horizontal` | `rectangle-horizontal.tsx` | The two short sides slide in until the shape is a square, then shoot back out to full width. | ✅ done |
| 1533 | `rectangle-horizontal-play` | `rectangle-horizontal-play.tsx` | square-play's story: triangle fills and kicks, the thick progress band runs round inside the wide screen | ✅ done |
| 1534 | `rectangle-horizontal-plus` | `rectangle-horizontal-plus.tsx` | The plus is pressed in and pushes ink out to the edge until the card is solid, and the ink clears from the middle. | ✅ done |
| 1535 | `rectangle-vertical` | `rectangle-vertical.tsx` | The top and bottom slide in until the shape is a square, then shoot back out to full height. | ✅ done |
| 1536 | `rectangle-vertical-arrow-down` | `rectangle-vertical-arrow-down.tsx` | Ink floods the panel from the top as the arrow drops out at the bottom and the next one comes in behind it, then the ink runs out. | ✅ done |
| 1546 | `regex` | `regex.tsx` | Star means repeat: the asterisk clicks round twice and each click repeats the character box, up to three in a row, then they shut back into one | ✅ done |
| 1556 | `rewind` | `rewind.tsx` | solid arrow bursts stream backwards through both triangles, faster and faster, and the last carries the pair out left (fast-forward mirrored) | ✅ done |
| 1561 | `rocket` | `rocket.tsx` | The rocket settles back, its engine lights and pushes it up along its nose, and it glides back to its place. | ✅ done |
| 1563 | `roller-coaster` | `roller-coaster.tsx` | the posts duck away, a big three-car train climbs, plunges, loops and shoots out, and the posts spring back up behind it | ✅ done |
| 1588 | `sailboat` | `sailboat.tsx` | the sail is lowered to the boom, then hauled up the mast in three pulls to a full solid sail | ✅ done |
| 1617 | `scooter` | `scooter.tsx` | The front wheel lifts over a bump and comes down, and the back wheel follows it over. | ✅ done |
| 1632 | `section` | `section.tsx` | The section sign steps to the margin in bold and three lines of its clause are set beside it, then the text clears and the sign returns. | ✅ done |
| 1669 | `ship` | `ship.tsx` | Under way: the waves run past below and the ship rides them, sinking into the trough and lifting over the crest until the water is calm again. | ✅ done |
| 1670 | `ship-cargo` | `ship-cargo.tsx` | Loaded up: the cargo stacks up solid on the deck and the ship settles deeper into the running waves under the weight; then it is unloaded from the top and the ship floats up level again. | ✅ done |
| 1671 | `ship-wheel` | `ship-wheel.tsx` | A fist grips the top handle, winds back and hauls the wheel hard over, holds it, then lets go and the wheel runs back to midships | ✅ done |
| 1685 | `shuffle` | `shuffle.tsx` | both arrows are drawn back to the left, then shoot along their lanes and cross, swapping top and bottom | ✅ done |
| 1687 | `sigma` | `sigma.tsx` | Adding up: three dots come in from the right one after another and join the total in the middle of the sign, which grows with each of them, stands for a beat and closes to nothing. | ✅ done |
| 1698 | `sixteenth-notes` | `sixteenth-notes.tsx` | the heads are struck in turn, da-da-da-da, the solid ink jumping between them; the last beat fills both, then they drain | ✅ done |
| 1699 | `skip-back` | `skip-back.tsx` | Previous track: the triangle fills up from its flat side to its tip, pushes against the bar and moves it on a little; then the fill runs out through the tip as they ease back. | ✅ done |
| 1700 | `skip-forward` | `skip-forward.tsx` | Next track: the triangle fills up from its flat side to its tip, pushes against the bar and moves it on a little; then the fill runs out through the tip as they ease back. | ✅ done |
| 1702 | `slash` | `slash.tsx` | The slash is drawn back up into its top corner, then struck down from corner to corner in one bold stroke. | ✅ done |
| 1718 | `sparkle` | `sparkle.tsx` | The star makes a smooth quarter turn, and as it stops four short glints fly off between its points. | ✅ done |
| 1719 | `sparkles` | `sparkles.tsx` | The big star catches the light with a smooth quarter turn while the two small ones dim, and then the plus and the ring flare up in turn. | ✅ done |
| 1879 | `star` | `star.tsx` | The star is pressed in tight and springs back filled with solid ink from its base to its tip while five short rays burst out between its points, then the ink drains. | ✅ done |
| 1880 | `star-check` | `star-check.tsx` | leans back as the tick winds in; the tick flicks out and light floods from it across the star | ✅ done |
| 1881 | `star-half` | `star-half.tsx` | tips back, light runs in from the left point and stops at the middle while the empty half is traced out: a half rating | ✅ done |
| 1882 | `star-minus` | `star-minus.tsx` | springs up shining; the minus jabs into it, knocks it back and its light runs out from the top | ✅ done |
| 1883 | `star-off` | `star-off.tsx` | The slash pulls out and the star lights up, then the slash strikes through it again and the light draws away from the cut on both sides. | ✅ done |
| 1884 | `star-plus` | `star-plus.tsx` | the plus is lifted and dropped in with weight, and the star fills with light from the bottom up | ✅ done |
| 1885 | `star-x` | `star-x.tsx` | The star lights up as the X lifts off it, then the X slams back down and drives the light out of the star, away from where it hit. | ✅ done |
| 1887 | `step-back` | `step-back.tsx` | step-forward mirrored | ✅ done |
| 1888 | `step-forward` | `step-forward.tsx` | the bar taps the triangle three times, each tap moves it a notch and fills another third | ✅ done |
| 1942 | `tally-1` | `tally-1.tsx` | The old mark is wiped away and a pencil writes one mark afresh, then lifts off and fades. | ✅ done |
| 1943 | `tally-2` | `tally-2.tsx` | The old marks are wiped away and a pencil writes two marks afresh, then lifts off and fades. | ✅ done |
| 1944 | `tally-3` | `tally-3.tsx` | The old marks are wiped away and a pencil writes three marks afresh, then lifts off and fades. | ✅ done |
| 1945 | `tally-4` | `tally-4.tsx` | The old marks are wiped away and a pencil writes four marks afresh, then lifts off and fades. | ✅ done |
| 1946 | `tally-5` | `tally-5.tsx` | The old marks are wiped away and a pencil writes five marks, the last one struck through the others afresh, then lifts off and fades. | ✅ done |
| 1947 | `tangent` | `tangent.tsx` | both handles are pulled into one solid point, it runs down the curve and back, then shoots the handles out along the tangent; they open into rings | ✅ done |
| 2000 | `torus` | `torus.tsx` | The ring tips away until it is seen almost from the side, swings up to face you with its hole wide open, then lies back down. | ✅ done |
| 2006 | `tractor` | `tractor.tsx` | The tyre lugs stand out as the wheels roll and the ground runs by. | ✅ done |
| 2008 | `trailer` | `trailer.tsx` | A load rises behind the slats, the road runs by and the load sinks away. | ✅ done |
| 2009 | `train-front` | `train-front.tsx` | full speed at night: the headlights flicker on and flare, the rails stretch out ahead and the sleepers stream in under the train (overflow intentional) | ✅ done |
| 2010 | `train-front-tunnel` | `train-front-tunnel.tsx` | Slips back into the tunnel until only two glaring headlights show in the dark, then rushes out to fill the tunnel mouth | ✅ done |
| 2011 | `train-high-speed` | `train-high-speed.tsx` | Draws back along the track until just the nose shows, then shoots in at full speed with air streaking over the nose | ✅ done |
| 2012 | `train-track` | `train-track.tsx` | The line is taken up, gathering the sleepers into one, then laid again a length of rail and one sleeper at a time | ✅ done |
| 2013 | `tram-front` | `tram-front.tsx` | Runs off down its rails to the vanishing point, the rails stretching out behind it, then rolls back and pulls in | ✅ done |
| 2025 | `triangle` | `triangle.tsx` | The sides draw back into the three corners, then run out again one after another, corner to corner, until the triangle closes. | ✅ done |
| 2026 | `triangle-dashed` | `triangle-dashed.tsx` | The dashes run round the outline and stretch until they join into one whole triangle, then break up into dashes again. | ✅ done |
| 2027 | `triangle-exclamation-point` | `triangle-exclamation-point.tsx` | Ink closes in, a white stem comes down, its dot lands and the triangle opens again. | ✅ done |
| 2028 | `triangle-right` | `triangle-right.tsx` | The long side runs off, the right-angle mark is drawn and the long side is drawn again. | ✅ done |
| 2029 | `trophy` | `trophy.tsx` | The cup fills up, a white star shows on it and the cup drains. | ✅ done |
| 2030 | `truck` | `truck.tsx` | A parcel is slid into the truck, the road runs by under the wheels, and the parcel is slid out again. | ✅ done |
| 2031 | `truck-electric` | `truck-electric.tsx` | The bolt strikes three times, each strike filling the body a third more with solid charge until it is full | ✅ done |
| 2070 | `user-round-key` | `user-round-key.tsx` | The key swings level and is pushed in, the person turns solid round it, and the key swings back as they open up again. | ✅ done |
| 2071 | `user-round-minus` | `user-round-minus.tsx` | The minus draws back and is struck again, and the person breaks up into dashes, an empty seat, before closing up whole. | ✅ done |
| 2072 | `user-round-pen` | `user-round-pen.tsx` | The pen runs back along the shoulders, wiping the line out, writes it again in one stroke and returns to its place. | ✅ done |
| 2073 | `user-round-plus` | `user-round-plus.tsx` | The plus turns and closes up, a second person steps out from behind the first, then steps back as the plus opens again. | ✅ done |
| 2074 | `user-round-search` | `user-round-search.tsx` | The magnifying glass flies up over the head and shows it enlarged, two eyes looking back and blinking, then goes home. | ✅ done |
| 2075 | `user-round-shield` | `user-round-shield.tsx` | The shield swings up over the person and turns solid as it stops a ball, then opens up to an outline and is lowered. | ✅ done |
| 2076 | `user-round-star` | `user-round-star.tsx` | The star leaps up and lands solid, the person lights up with it, and the shine runs back into the star, which opens up again. | ✅ done |
| 2077 | `user-round-stethoscope` | `user-round-stethoscope.tsx` | The doctor listens with closed eyes while a heart and the chest piece beat together twice, then both shrink away. | ✅ done |
| 2078 | `user-round-x` | `user-round-x.tsx` | The X is struck again one stroke after the other, and on the second the person's outline breaks up into dashes, an empty seat, then closes up whole again | ✅ done |
| 2079 | `user-search` | `user-search.tsx` | The magnifying glass flies up over the head and shows it enlarged, two eyes looking back and blinking, then goes home. | ✅ done |
| 2080 | `user-shield` | `user-shield.tsx` | The shield swings up over the person and turns solid as it stops a ball, then opens up to an outline and is lowered. | ✅ done |
| 2081 | `user-star` | `user-star.tsx` | The star leaps up and lands solid, the person lights up with it, and the shine runs back into the star, which opens up again. | ✅ done |
| 2082 | `user-x` | `user-x.tsx` | The X is struck again one stroke after the other, and on the second the person's outline breaks up into dashes, an empty seat, then closes up whole again | ✅ done |
| 2083 | `users` | `users.tsx` | The person in front turns into a solid avatar, the one behind follows, and both open up again. | ✅ done |
| 2084 | `users-collaboration` | `users-collaboration.tsx` | The line at the top runs to the person on the right, who turns solid, the line at the bottom runs back to the one on the left, and both open up again. | ✅ done |
| 2085 | `users-round` | `users-round.tsx` | The person in front turns into a solid avatar, the one behind follows, and both open up again. | ✅ done |
| 2086 | `users-round-collaboration` | `users-round-collaboration.tsx` | The line at the top runs to the person on the right, who turns solid, the line at the bottom runs back to the one on the left, and both open up again. | ✅ done |
| 2090 | `van` | `van.tsx` | A parcel is slid into the van, the road runs by under the wheels, and the parcel is slid out again. | ✅ done |
| 2091 | `variable` | `variable.tsx` | x takes a value: the brackets clap shut on it and open with a 7 inside, then clap again and the x is back | ✅ done |
| 2101 | `video` | `video.tsx` | The lens is drawn in and pushed out to focus, and the record light comes on and pulses once. | ✅ done |
| 2102 | `video-off` | `video-off.tsx` | The slash pulls out, the clapperboard claps and the red light comes on, then the slash is drawn across and the light shrinks away. | ✅ done |
| 2103 | `videotape` | `videotape.tsx` | tape lifts and drops in with a clunk, the left reel empties onto the swelling right one, then it is ejected as it winds back | ✅ done |
| 2159 | `x` | `x.tsx` | The X reaches out a little, draws together to half its size and opens up again. | ✅ done |
| 2160 | `x-line-top` | `x-line-top.tsx` | scissor lift: the crossed legs fold flat and the platform sinks, then they push it up to the top | ✅ done |

Improved in this batch (their rows above are updated): `user`, `user-check`, `user-cog`, `user-exclamation-point`, `user-group`, `user-key`, `user-lock`, `user-minus`, `user-pen`, `user-plus`, `user-round`, `user-round-arrow-left`, `user-round-check`, `user-round-clock`, `user-round-cog`, `user-round-exclamation-point`, `user-round-group`, `clipboard`, `clipboard-check`, `clipboard-clock`, `clipboard-copy`, `clipboard-list`, `clipboard-minus`, `clipboard-paste`, `clipboard-pen`, `clipboard-pen-line`, `clipboard-plus`, `folder-archive`, `folder-bookmark`, `folder-check`, `folder-clock`, `folder-code`, `folder-cog`, `folder-dot`, `folder-down`, `folder-git`, `folder-git-2`, `folder-heart`, `folder-input`, `folder-kanban`, `folder-key`, `folder-lock`, `folder-minus`, `file-archive`, `file-axis-3d`, `file-badge`, `file-box`, `file-braces`, `file-braces-corner`, `file-chart-column`, `file-chart-column-increasing`, `file-chart-line`, `file-chart-pie`, `file-check`, `file-check-corner`, `file-clock`, `file-code`, `shield`, `shield-ban`, `shield-check`, `shield-cog`, `shield-cog-corner`, `shield-ellipsis`, `shield-exclamation-point`, `shield-half`, `shield-house`, `shield-keyhole`, `shield-lock`, `shield-minus`, `shield-off`, `shield-plus`, `shield-question-mark`, `shield-user`, `shield-x`, `ear`, `ear-off`, `earbuds`, `earbuds-off`, `headphones`, `headphone-off`, `headset`, `mic`, `mic-off`, `letter-j`, `letter-n`, `letter-q`, `letter-s`, `letter-z`, `square-exclamation-point`, `circle-exclamation-point`, `anchor`, `briefcase`, `house-heart`, `tag`, `tag-plus`, `tag-x`, `tags`, `shopping-bag`, `mail-question-mark`, `monitor-check`, `monitor-cloud`, `monitor-cog`, `fullscreen`, `italic`, `grid-3x3`, `grid-3x3-off`, `grip-horizontal`, `scan-square`, `door-closed-cog`, `stroke-line-join-round`, `layout-list`, `layout-panel-left`, `layout-panel-top`, `layout-template`, `cloud-cog`, `cloud-hail`, `haze`, `radio-receiver`, `cloudy`, `moon`, `moon-star`, `key`, `repeat`, `repeat-1`, `repeat-2`, `text-quote`, `line-dot-bottom-vertical`, `line-dot-left-horizontal`, `line-dot-right-horizontal`, `line-dot-top-vertical`, `pilcrow-left`, `pilcrow-right`, `text-align-center`, `text-align-end`, `text-align-justify`, `text-align-justify-center`, `text-align-justify-end`.

## Batch 37 — 20 agents in parallel, by family (wave 5) (1499 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 281 | `broccoli` | `broccoli.tsx` | The crown draws back to a bud, grows out again floret by floret, and its two creases are drawn back in. | ✅ done |
| 290 | `bug-stop` | `bug-stop.tsx` | Puts on the ladybird coat and scurries until stop is pressed solid and it freezes mid-stride | ✅ done |
| 291 | `bug-x` | `bug-x.tsx` | Puts on the ladybird coat and runs until the X slams down and it drops dead | ✅ done |
| 297 | `cable` | `cable.tsx` | The upper plug fills with power, sends one surge down the cable and its loops, and the lower plug fills as it arrives. | ✅ done |
| 300 | `cake-slice` | `cake-slice.tsx` | The two layers of filling draw back and are spread across the slice again, and the cherry is set on top. | ✅ done |
| 332 | `candy` | `candy.tsx` | The sweet rolls over in its wrapper, its stripes running round it, and the twisted ends turn with it. | ✅ done |
| 333 | `candy-cane` | `candy-cane.tsx` | The peppermint stripes run down the cane like a barber pole and slow to a stop. | ✅ done |
| 334 | `candy-off` | `candy-off.tsx` | The slash pulls back and the sweet rolls over in its wrapper, then the slash comes down through it. | ✅ done |
| 396 | `cheese` | `cheese.tsx` | The holes close up until it is one plain wedge, then open again one after another. | ✅ done |
| 397 | `chef-hat` | `chef-hat.tsx` | the crown sags onto its band, then two breaths of air puff it back up to a full cloud while the pleats pull straight | ✅ done |
| 398 | `cherry` | `cherry.tsx` | The two cherries fill with solid colour one just after the other, hang there ripe for a beat, and the colour sinks away again. | ✅ done |
| 430 | `chocolate-bar` | `chocolate-bar.tsx` | the top row of squares snaps off and is carried away, and the next row is pushed up out of the wrapper (leaves the frame on purpose) | ✅ done |
| 519 | `citrus` | `citrus.tsx` | the wedge is squeezed twice and fat drops of juice squirt out of the cut face | ✅ done |
| 583 | `coffee` | `coffee.tsx` | coffee pours in and fills the mug solid, steam curls off it, then it is sipped away | ✅ done |
| 599 | `construction` | `construction.tsx` | A warning lamp swells up on the left post and then on the right, while the stripes run one place along the board. | ✅ done |
| 621 | `cpu` | `cpu.tsx` | The pins pump in and out in turn, and the core closes in until it is solid, holds, and opens again from the middle. | ✅ done |
| 622 | `cpu-ai` | `cpu-ai.tsx` | The pins pump in and out in turn while the letters AI run back and a star opens in their place, then it closes and the letters are written back. | ✅ done |
| 630 | `croissant` | `croissant.tsx` | a mug of coffee pops up in its crook, the croissant dunks its end in it and comes up with that end soaked solid | ✅ done |
| 632 | `cross` | `cross.tsx` | A pulse: the cross fills up solid and a heartbeat trace runs through it in white before it empties back to its outline | ✅ done |
| 633 | `crosshair` | `crosshair.tsx` | A target appears off centre, the four marks slide after it and bring it to the middle, close in on it, and open up again as it goes. | ✅ done |
| 636 | `cup-soda` | `cup-soda.tsx` | The cup fills dark with soda, is drunk down in two gulps that run up the straw, and its level rises back into place. | ✅ done |
| 637 | `cupcake` | `cupcake.tsx` | The frosting sinks into the case and the cherry lands on the rim; it is piped back tier by tier, tossing the ripe cherry up to the top | ✅ done |
| 655 | `dessert` | `dessert.tsx` | The old drips are drawn back up, thick dark sauce runs down over the scoop, and its colour clears from the top down to the outline. | ✅ done |
| 676 | `display-port` | `display-port.tsx` | The port stretches up into a monitor with a stand, a line of content is written on the screen, and it all folds back down into the port. | ✅ done |
| 680 | `dock` | `dock.tsx` | The bar parts into three apps, they swell one after another as if a pointer ran along them, and close up into the bar again. | ✅ done |
| 681 | `dog` | `dog.tsx` | The dog perks up its ears and lets its tongue hang out, gives one pant and a blink, and then the tongue slips back in. | ✅ done |
| 682 | `doghouse` | `doghouse.tsx` | A pup looks out of the doorway, blinks once, and goes back inside. | ✅ done |
| 685 | `donut` | `donut.tsx` | Dark glaze wells up over the donut, sprinkles rain down on it one after another, and the glaze runs off again. | ✅ done |
| 696 | `drill` | `drill.tsx` | Drilling into a wall: the wall comes up, the drill bores in with its bit whirring and chips tumbling, then pulls out and leaves a clean hole | ✅ done |
| 702 | `drumstick` | `drumstick.tsx` | A flame licks up at the drumstick and browns it from the bottom up, the fire dies down and the colour runs out again. | ✅ done |
| 711 | `egg` | `egg.tsx` | A crack runs across the shell, the top lifts off to show the yolk, and it closes up whole again. | ✅ done |
| 712 | `egg-fried` | `egg-fried.tsx` | The white fries solid outwards from the yolk, which swells bright in the middle, and draws in to the yolk again. | ✅ done |
| 713 | `egg-off` | `egg-off.tsx` | The slash pulls back, the egg is cracked open to show the yolk and closed, and the slash comes down across it. | ✅ done |
| 728 | `ethernet-port` | `ethernet-port.tsx` | Plugged in: a plug slides up into the port and fills it solid, traffic blinks across its contacts twice, and the plug drops out again | ✅ done |
| 746 | `fan` | `fan.tsx` | The blades draw back a touch, whirl through one full turn and run down again. | ✅ done |
| 748 | `faucet` | `faucet.tsx` | The handle is twisted open, water fills the pipe and runs out of the spout, then the handle closes and the pipe runs dry. | ✅ done |
| 749 | `feather` | `feather.tsx` | Ink is drawn up the quill until the feather is solid with a light shaft, then runs down again. | ✅ done |
| 813 | `fish` | `fish.tsx` | it swishes its tail and blows two bubbles, its eye following each one up until it pops | ✅ done |
| 814 | `fish-off` | `fish-off.tsx` | the slash pulls back, the fish heals, swims and blows a bubble, then the slash slices down, bursts the bubble and stops it dead | ✅ done |
| 815 | `fish-symbol` | `fish-symbol.tsx` | The lines run back towards the nose, then one arc is drawn over the back and the other answers it under the belly, crossing it at the tail. | ✅ done |
| 816 | `fishing-hook` | `fishing-hook.tsx` | a fish swims in, bites and tugs the hook up and down, then slips off, turns round and darts away (leaves the frame on purpose) | ✅ done |
| 817 | `fishing-rod` | `fishing-rod.tsx` | a fish bites, the rod bows, the reel cranks and hauls it up wriggling, then it drops back and the line runs down (leaves the frame on purpose) | ✅ done |
| 824 | `flashlight` | `flashlight.tsx` | The flashlight swings down to aim, a wide beam of light opens out of it, closes again into the lens, and the flashlight swings back up. | ✅ done |
| 825 | `flashlight-off` | `flashlight-off.tsx` | The slash pulls out, the flashlight aims and its beam opens, sinks, tries once more and goes out, and the flashlight is crossed out again. | ✅ done |
| 870 | `footprints` | `footprints.tsx` | the right print is swept away, a foot rolls heel to toe over the left one, then the other foot stamps a fresh right print | ✅ done |
| 892 | `gavel` | `gavel.tsx` | Order, order: the gavel winds back over a sound block and slams down on it twice, each blow ringing out | ✅ done |
| 897 | `ghost` | `ghost.tsx` | The ghost fades until only its eyes are left, they look around down low, and it is suddenly back with wide eyes and an open mouth. | ✅ done |
| 916 | `glass-water` | `glass-water.tsx` | Water rises from the bottom of the glass up to its water line, stands for a moment and drains away again. | ✅ done |
| 929 | `gpu` | `gpu.tsx` | The connector powers up and blades unfold around the two fans, spin, slow down and fold away. | ✅ done |
| 931 | `grape` | `grape.tsx` | Colour runs down the bunch from the stem, row by row, and clears behind itself. | ✅ done |
| 949 | `groceries` | `groceries.tsx` | The greens sink into the crate, a loaf and a bottle of milk rise in their place, then they change back. | ✅ done |
| 954 | `ham` | `ham.tsx` | The cut face turns solid and stays behind as a slice while the ham draws back, then they close up again. | ✅ done |
| 955 | `hamburger` | `hamburger.tsx` | The burger is thrown open into its layers, which drop back one by one with a clap (intentional overflow at the top) | ✅ done |
| 956 | `hammer` | `hammer.tsx` | The hammer is raised over a nail, knocks it halfway in, then flush into the wood | ✅ done |
| 970 | `hard-drive` | `hard-drive.tsx` | Writing: the disk fills up solid block by block with a light blinking as each block lands, then it is wiped clean | ✅ done |
| 971 | `hard-drive-download` | `hard-drive-download.tsx` | The arrow plunges into the drive and fills it, and the next arrow comes down while the lights blink. | ✅ done |
| 972 | `hard-drive-upload` | `hard-drive-upload.tsx` | The arrow is loaded into the drive and soon rises out of it again while the lights blink. | ✅ done |
| 973 | `hard-hat` | `hard-hat.tsx` | The shell lifts off its brim, clicks back into place, and the hat fills solid for a moment. | ✅ done |
| 978 | `hdmi-port` | `hdmi-port.tsx` | A connector goes into the port, the port fills with signal, and the cable is drawn out again. | ✅ done |
| 996 | `heater` | `heater.tsx` | solid heat climbs up the body with knobs and slats left bright, hot air streams off the top, then it cools down | ✅ done |
| 1003 | `hop` | `hop.tsx` | The cone draws its scales in under the cap, then sprouts them again tier by tier, each bursting out solid and ripe before it opens | ✅ done |
| 1004 | `hop-off` | `hop-off.tsx` | The hop sprouts its scales again tier by tier until the slash is drawn across and stops it. | ✅ done |
| 1020 | `ice-cream-bowl` | `ice-cream-bowl.tsx` | Chocolate runs down over the three scoops until they are coated, sets for a beat, and is licked off again. | ✅ done |
| 1021 | `ice-cream-cone` | `ice-cream-cone.tsx` | Chocolate runs down over the scoop, dripping, until it is coated, sets for a beat, and is licked off again. | ✅ done |
| 1058 | `lamp` | `lamp.tsx` | The shade fills with light and a solid beam pours out of it, then the light is drawn back up into the shade. | ✅ done |
| 1059 | `lamp-ceiling` | `lamp-ceiling.tsx` | The shade fills with light and a solid beam pours out of it, then the light is drawn back up into the shade. | ✅ done |
| 1060 | `lamp-desk` | `lamp-desk.tsx` | The shade fills with light and a solid beam pours out of it, then the light is drawn back up into the shade. | ✅ done |
| 1061 | `lamp-floor` | `lamp-floor.tsx` | The shade fills with light and a solid beam pours out of it, then the light is drawn back up into the shade. | ✅ done |
| 1062 | `lamp-wall-down` | `lamp-wall-down.tsx` | The shade fills with light and a solid beam pours out of it, then the light is drawn back up into the shade. | ✅ done |
| 1063 | `lamp-wall-up` | `lamp-wall-up.tsx` | The shade fills with light and a solid beam pours out of it, then the light is drawn back up into the shade. | ✅ done |
| 1130 | `lightbulb` | `lightbulb.tsx` | The current climbs into the filament and the bulb lights up with rays around it, then the rays draw in and the light drains back into the socket. | ✅ done |
| 1131 | `lightbulb-off` | `lightbulb-off.tsx` | The slash draws back and the bulb lights up; then the slash is struck through it, the rays draw in and the light drains away. | ✅ done |
| 1132 | `lighthouse` | `lighthouse.tsx` | the lamp lights and its beam swings right, passes behind the tower, comes out left and turns to the front, where all the rays burst out | ✅ done |
| 1185 | `lollipop` | `lollipop.tsx` | The stick is pulled out, the candy unrolls into a strand of rope and is wound up again round and round, then the stick is jabbed back in | ✅ done |
| 1204 | `mango` | `mango.tsx` | The colour spreads from the stem until the fruit is solid, a knife scores it into cubes, and the colour draws back into the stem. | ✅ done |
| 1231 | `martini` | `martini.tsx` | The glass fills, an olive drops in with a splash and bobs, then the glass is drunk dry | ✅ done |
| 1237 | `memory-stick` | `memory-stick.tsx` | a slot rises, the stick is pressed into it with a click and fills solid with data left to right, chips cut out, then empties | ✅ done |
| 1282 | `midi-port` | `midi-port.tsx` | the five pins thump in turn like keys while a quaver and a beamed pair hop in the middle, then all five strike a chord | ✅ done |
| 1284 | `milk` | `milk.tsx` | Milk is poured in through the neck up to the shoulders, then drunk in two gulps with air bubbles glugging up through it | ✅ done |
| 1285 | `milk-off` | `milk-off.tsx` | The slash pulls back and milk is poured in, but the slash cuts down, stops the pour dead and the milk drains away | ✅ done |
| 1289 | `mirror-rectangular` | `mirror-rectangular.tsx` | The glints slide out across the glass, a broad band of light sweeps over it, and the glints come back in behind it. | ✅ done |
| 1290 | `mirror-round` | `mirror-round.tsx` | The glints slide out across the glass, a broad band of light sweeps over it, and the glints come back in behind it. | ✅ done |
| 1309 | `mop` | `mop.tsx` | a drop splats into a puddle, the mop swings over, scrubs and soaks it up, its strands filling solid, then drying out | ✅ done |
| 1310 | `mop-sparkles` | `mop-sparkles.tsx` | like mop, with the sparkles going out before the spill and flashing back one by one once it is clean | ✅ done |
| 1314 | `mound-shovel` | `mound-shovel.tsx` | the shovel digs into the mound twice, a sprout shoots up beside it, opens two leaves and ducks back under | ✅ done |
| 1360 | `nut` | `nut.tsx` | The cap of the acorn is popped off to show the round top of the nut, and is set back on. | ✅ done |
| 1361 | `nut-off` | `nut-off.tsx` | The slash pulls out and the cap pops off the acorn, then the slash comes down, knocks the cap back on and cuts it again. | ✅ done |
| 1371 | `origami` | `origami.tsx` | The folds of the crane are turned over to their dark side one after another, and turned back in the same order. | ✅ done |
| 1389 | `panda` | `panda.tsx` | The black markings come in on both ears and round both eyes, stay for a beat and draw back to the lines. | ✅ done |
| 1419 | `paw-print` | `paw-print.tsx` | The big pad and the three toes are pressed down in solid ink one after another, and slowly dry from the middle. | ✅ done |
| 1420 | `pc-case` | `pc-case.tsx` | The power button is pressed and the whole case lights up solid, both drives start one after the other, and the light draws back into the button. | ✅ done |
| 1432 | `perfume-bottle` | `perfume-bottle.tsx` | the rubber bulb is squeezed twice and each time a fan of mist bursts out of the nozzle | ✅ done |
| 1459 | `pickaxe` | `pickaxe.tsx` | It is brought down on a rock twice, cracking it and then splitting it in two, and swings back as the halves crumble away. | ✅ done |
| 1462 | `piggy-bank` | `piggy-bank.tsx` | Two coins drop through the slot and the savings rise inside the pig until it is full, then sink away again. | ✅ done |
| 1471 | `pizza` | `pizza.tsx` | The slice is lifted off the pizza and the cheese stretches into three strings that snap one after another before it settles home | ✅ done |
| 1482 | `plug` | `plug.tsx` | A socket comes down, the prongs are pushed home and the power fills the plug, then it drains away and the socket lets go. | ✅ done |
| 1483 | `plug-2` | `plug-2.tsx` | A socket comes down, the prongs are pushed home and the power fills the plug, then it drains away and the socket lets go. | ✅ done |
| 1484 | `plug-zap` | `plug-zap.tsx` | The bolt runs down into the plug, which fills up solid and passes the charge down the cord as the next bolt comes in. | ✅ done |
| 1486 | `pocket-knife` | `pocket-knife.tsx` | The corkscrew and the blade fold away into the handle, then swing out again one after the other. | ✅ done |
| 1490 | `popcorn` | `popcorn.tsx` | The heap drops into the bucket and three fluffy kernels burst high out over the rim, each rebuilding its part of the heap where it lands while the bucket kicks | ✅ done |
| 1491 | `popsicle` | `popsicle.tsx` | Chocolate runs down over the ice from the tip with a dripping edge, sets for a beat, and draws back off. | ✅ done |
| 1493 | `power` | `power.tsx` | The upright goes in, the ring turns once round, and the upright comes back up as the button lights up solid and opens again. | ✅ done |
| 1494 | `power-off` | `power-off.tsx` | The slash pulls back, the button starts up and lights, then the slash strikes through it and the light opens up and is gone. | ✅ done |
| 1496 | `printer` | `printer.tsx` | The finished sheet goes back in, the blank one is fed down through the printer and comes out at the front with a bold line of text, and the next blank sheet rises. | ✅ done |
| 1497 | `printer-3d` | `printer-3d.tsx` | The print head comes down on its beam and lays two solid layers across the bed, which set into the finished part | ✅ done |
| 1498 | `printer-check` | `printer-check.tsx` | Sheet is pulled in, the printer climbs up a page of text lines and the tick is flicked on when it is done | ✅ done |
| 1499 | `printer-x` | `printer-x.tsx` | Paper jam: the page buckles into a concertina under the printer, and the X lifts and slams down to cancel the job | ✅ done |
| 1507 | `rabbit` | `rabbit.tsx` | The ears fold back while it shuts its eye, then prick up one after the other as its tail bobs. | ✅ done |
| 1517 | `rat` | `rat.tsx` | It draws its tail in round the curl and lets it slide out again behind it, with a blink in between. | ✅ done |
| 1518 | `ratio` | `ratio.tsx` | A portrait screen lights up, turns into the landscape frame while its play button stays upright, and switches off. | ✅ done |
| 1545 | `refrigerator` | `refrigerator.tsx` | The door swings open on full shelves, stays open for a beat and swings gently shut. | ✅ done |
| 1559 | `robot-arm` | `robot-arm.tsx` | The arm swings down and reaches out with its claw open, the claw closes, and the arm swings back up. | ✅ done |
| 1560 | `robot-vacuum` | `robot-vacuum.tsx` | The sensor sweeps once round the room with a beam behind it while the side brushes whisk to and fro. | ✅ done |
| 1562 | `rocking-chair` | `rocking-chair.tsx` | The chair rocks back and forth on its runners, a little less each time, and comes to rest. | ✅ done |
| 1589 | `salad` | `salad.tsx` | The bowl flicks up, the lettuce turns over in a low toss, and everything drops back in. | ✅ done |
| 1590 | `sandwich` | `sandwich.tsx` | The top slice lifts, lettuce and ham are laid in, and the top comes down and closes it again. | ✅ done |
| 1615 | `scissors` | `scissors.tsx` | The scissors open a little wider and snip twice, then ease open again. | ✅ done |
| 1616 | `scissors-line-dashed` | `scissors-line-dashed.tsx` | Three snips along the dashed line, one dash fed in and swallowed per bite | ✅ done |
| 1621 | `screw` | `screw.tsx` | Driven into the wood up to its head with the thread winding round the shaft, held tight, then wound back out | ✅ done |
| 1622 | `screwdriver` | `screwdriver.tsx` | The screwdriver spins about its own length, its blade narrowing to its edge and widening again twice. | ✅ done |
| 1644 | `settings` | `settings.tsx` | Adjusting: the gear winds back a little, then turns half way round in one smooth sweep and slows to a stop on its teeth. | ✅ done |
| 1645 | `settings-2` | `settings-2.tsx` | The sliders pass each other to the far ends, home in on the middle, light up solid in tune, and slide back | ✅ done |
| 1651 | `shelving-unit` | `shelving-unit.tsx` | Restocking: the box on each shelf is pushed off at one side by a row of new ones coming in from the other, the upper shelf first and the lower one the other way round, and the last box stops just where the first one stood. | ✅ done |
| 1679 | `shower-head` | `shower-head.tsx` | The drops under the head stretch into streaks and the water pours at full pressure, then the tap closes and the drops slow down smoothly until they hang still. | ✅ done |
| 1681 | `shrimp` | `shrimp.tsx` | Turning pink: the colour runs through the shrimp from its head round to its tail, leaving only the seams of its shell and its eye open, and runs on out the same way. | ✅ done |
| 1682 | `shrimp-off` | `shrimp-off.tsx` | No shrimp: the slash pulls out and the shrimp is whole again, the colour runs through it from head to tail, and the slash strikes across it; the colour parts from the cut and drains away to both sides. | ✅ done |
| 1701 | `skull` | `skull.tsx` | Danger: ink closes in from the rim until the skull is solid with its sockets and nose shining white, it is held for a beat, and opens up again from the middle. | ✅ done |
| 1710 | `snail` | `snail.tsx` | Startled, the snail reels itself in: head, feelers and foot are wound into the shell while the spiral turns like a winch; after a beat it unwinds and comes calmly back out. | ✅ done |
| 1712 | `soap-dispenser-droplet` | `soap-dispenser-droplet.tsx` | two pumps fill the drop with soap, half and then to the brim, and it foams off into bubbles as it empties | ✅ done |
| 1713 | `sofa` | `sofa.tsx` | Upholstered: the fabric colour rises over the sofa from the seat to the back, with the seams of the cushions and arms showing white, stays for a beat and runs down out of it again. | ✅ done |
| 1715 | `soup` | `soup.tsx` | Served hot: the bowl fills with soup to the brim while the steam drifts up off it, one wisp after another; new wisps rise in their place and the bowl is emptied again. | ✅ done |
| 1875 | `squirrel` | `squirrel.tsx` | holds an acorn under its chin, nibbles it from the top, swallows the rest and savours it with a happy eye | ✅ done |
| 1993 | `toilet` | `toilet.tsx` | The cistern fills, the lid opens, the water flushes into the bowl and drains. | ✅ done |
| 1997 | `toothbrush` | `toothbrush.tsx` | Paste runs along the bristles, the brush scrubs twice and two bubbles float off. | ✅ done |
| 1998 | `toothbrush-sparkles` | `toothbrush-sparkles.tsx` | Paste runs along the bristles, the brush scrubs twice and the sparkles come back one by one. | ✅ done |
| 2003 | `towel-rack` | `towel-rack.tsx` | the dry towel is whisked up, a soaking wet one drops down dark with water and dries from top to bottom | ✅ done |
| 2005 | `toy-brick` | `toy-brick.tsx` | The two studs are pressed flush one after the other and come up again. | ✅ done |
| 2035 | `turtle` | `turtle.tsx` | pulls its head in, the shell drops flat over its legs, the head peeks out and it stands up again | ✅ done |
| 2087 | `utensils` | `utensils.tsx` | The fork and knife swing over and are laid one across the other, then swing back side by side. | ✅ done |
| 2088 | `utensils-crossed` | `utensils-crossed.tsx` | The fork and knife uncross, stand side by side for a moment, and are laid across each other again. | ✅ done |
| 2095 | `vegan` | `vegan.tsx` | The plant draws back into the ground, a drop of water falls, and it shoots up again and opens a solid leaf | ✅ done |
| 2123 | `washing-machine` | `washing-machine.tsx` | the drum speeds up, a T-shirt tumbles behind the door while the machine rattles and suds pop out, then it winds down | ✅ done |
| 2137 | `wheat` | `wheat.tsx` | The ear ripens from the stem up until it is solid, and the colour runs on out through the tip. | ✅ done |
| 2138 | `wheat-off` | `wheat-off.tsx` | The slash pulls out and the ear ripens, then the slash is drawn through it and the colour runs out at the tip. | ✅ done |
| 2153 | `wine` | `wine.tsx` | The last sip goes down, wine is poured in and fills the bowl solid, swirls up both sides of the glass and settles at its line | ✅ done |
| 2154 | `wine-off` | `wine-off.tsx` | The slash pulls out and the glass fills to its line, then the slash is drawn across it and the wine sinks away. | ✅ done |
| 2156 | `worm` | `worm.tsx` | The worm draws its tail up and gets short and plump, then stretches out to its full length again. | ✅ done |

Improved in this batch (their rows above are updated): `square-equal`, `circle-fading-play`, `rectangle-horizontal-play`, `image-play`, `arrow-up-z-a`, `arrows-from-axis-horizontal`, `arrows-from-axis-vertical`, `audio-waveform`, `award`, `axis-3d`, `azerbaijani-manat`, `backpack`, `badge`, `badge-cent`, `badge-check`, `badge-dollar-sign`, `badge-euro`, `badge-exclamation-point`, `badge-indian-rupee`, `badge-info`, `badge-japanese-yen`, `badge-minus`, `badge-percent`, `badge-plus`, `badge-pound-sterling`, `badge-question-mark`, `badge-russian-ruble`, `badge-swiss-franc`, `badge-turkish-lira`, `badge-x`, `baggage-claim`, `rewind`, `play-off`, `circle-play`, `square-play`, `eighth-note`, `eighth-notes`, `sixteenth-notes`, `text-align-start`, `text-align-justify-start`, `equal`, `equal-approximately`, `equal-approximately-not`, `carrot`, `roller-coaster`, `disc`, `disc-2`, `disc-3`, `rectangle-ellipsis`, `clipboard-clock`, `ad`, `airplay`, `alarm-clock-minus`, `alarm-clock-plus`, `align-center-horizontal`, `align-center-vertical`, `align-end-horizontal`, `align-end-vertical`, `align-horizontal-distribute-center`, `align-horizontal-distribute-end`, `align-horizontal-distribute-start`, `align-horizontal-justify-center`, `align-horizontal-justify-end`, `align-horizontal-justify-start`, `align-horizontal-space-around`, `align-horizontal-space-between`, `align-start-horizontal`, `align-start-vertical`, `align-vertical-distribute-center`, `align-vertical-distribute-end`, `align-vertical-distribute-start`, `align-vertical-justify-center`, `align-vertical-justify-end`, `align-vertical-justify-start`, `align-vertical-space-around`, `align-vertical-space-between`, `ambulance`, `ampersand`, `ampersands`, `antenna`, `app-window-mac-minus`, `app-window-mac-plus`, `app-window-mac-x`, `app-window-minus`, `app-window-plus`, `app-window-x`, `armenian-dram`, `arrow-big-down`, `arrow-big-down-dash`, `arrow-big-left`, `arrow-big-left-dash`, `arrow-big-right`, `arrow-big-right-dash`, `arrow-big-up`, `arrow-big-up-dash`, `arrow-down-0-1`, `arrow-down-1-0`, `arrow-down-a-z`, `arrow-down-up`, `arrow-down-z-a`, `arrow-left-right`, `arrow-right-left`, `arrow-up-0-1`, `arrow-up-1-0`, `arrow-up-a-z`, `arrow-up-down`, `user`, `user-check`, `user-exclamation-point`, `user-key`, `user-lock`, `user-pen`, `user-shield`, `user-round-key`, `user-round-pen`, `user-round-shield`, `tally-1`, `tally-2`, `tally-3`, `tally-4`, `tally-5`, `hash`, `circle-question-mark`, `circle-slash-2`, `circle-small`, `chart-bell-curve`, `chart-no-axes-gantt`, `chart-scatter`, `rectangle-horizontal`, `rectangle-horizontal-plus`, `rectangle-vertical`, `rectangle-vertical-arrow-down`, `torus`, `triangle`, `triangle-dashed`, `triangle-exclamation-point`, `trailer`, `train-front`, `truck`, `truck-electric`, `bus-front`, `car-front`, `car-taxi-front`, `caravan`, `carton`, `carton-off`, `helicopter`, `kayak`, `ellipse`, `octagon`, `octagon-exclamation-point`, `octagon-minus`, `octagon-pause`, `octagon-x`, `medal`, `trophy`, `clef-alto`, `clef-bass`, `clef-treble`, `disc-album`, `eject`, `skip-back`, `skip-forward`, `step-back`, `step-forward`, `video`, `video-off`, `sailboat`, `ship`, `ship-cargo`, `pi`, `quote`, `sigma`, `circle-equal`.

## Batch 38 — by family (wave 6) (1621 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 239 | `book-user` | `book-user.tsx` | A new page comes down over the person, and behind it the next one appears as a solid avatar that opens up into the outline. | ✅ done |
| 243 | `bookmark-minus` | `bookmark-minus.tsx` | Drops back in solid ink, the minus cuts it in two and the halves fall out one after the other (bookmark base) | ✅ done |
| 251 | `bot-minus` | `bot-minus.tsx` | The minus is pressed down and the antenna sinks into the head; the robot looks up for it, and it comes back out. | ✅ done |
| 254 | `bot-x` | `bot-x.tsx` | The X drops onto the robot, its eyes become two small crosses and its antenna droops, then it reboots. | ✅ done |
| 258 | `bowling` | `bowling.tsx` | The ball rolls back and bowls into the pin, which tips over on its edge and rocks back upright. | ✅ done |
| 260 | `box-dashed` | `box-dashed.tsx` | The dashes stretch until they join into a finished box, then draw back to their places. | ✅ done |
| 267 | `brain` | `brain.tsx` | An idea spreads from the middle until the whole brain is lit and light shoots off the top, then it draws back in. | ✅ done |
| 269 | `brain-cog` | `brain-cog.tsx` | The cog turns and the work spreads out from it until the whole brain is lit, then draws in again. | ✅ done |
| 271 | `brick-wall` | `brick-wall.tsx` | Solid bricks are laid course by course until the wall stands, then the ink runs down out of it. | ✅ done |
| 272 | `brick-wall-fire` | `brick-wall-fire.tsx` | The flame roars up and its heat spreads through the wall to the far corners, then the bricks cool again. | ✅ done |
| 273 | `brick-wall-shield` | `brick-wall-shield.tsx` | A cannonball flies at the wall, the shield leaps in front of it, takes the hit with a solid flash and the ball bounces off, then it returns to its post | ✅ done |
| 274 | `bridge` | `bridge.tsx` | The bridge is taken down to its towers, then the cable, the hangers and the deck are put back in turn. | ✅ done |
| 339 | `captions-off` | `captions-off.tsx` | The slash pulls back and the next line is written word by word, then the slash comes down through it. | ✅ done |
| 366 | `certificate` | `certificate.tsx` | The two lines of text are written again, and ink closes in on the seal until it is solid, holds and opens up again. | ✅ done |
| 434 | `cinema` | `cinema.tsx` | The curtains sweep shut across the screen and open again on the play button, which is solid now, and then its ink runs out through the tip. | ✅ done |
| 557 | `closed-caption` | `closed-caption.tsx` | The two Cs are wiped off, two lines of subtitles are written across the screen, and the Cs are written back. | ✅ done |
| 585 | `coins` | `coins.tsx` | The two coins roll against each other once round while they turn solid, and open up again as they come to rest. | ✅ done |
| 593 | `command` | `command.tsx` | A gap races once round all four loops, each one fills up solid as it passes, and they open up again together. | ✅ done |
| 595 | `component` | `component.tsx` | The four diamonds draw apart, slide in and lock together into one big solid diamond, then come apart into four pieces again. | ✅ done |
| 600 | `contact` | `contact.tsx` | A new page comes down over the person, and behind it the next one appears as a solid avatar that opens up into the outline. | ✅ done |
| 601 | `contact-round` | `contact-round.tsx` | A new page comes down over the person, and behind it the next one appears as a solid avatar that opens up into the outline. | ✅ done |
| 623 | `creative-commons` | `creative-commons.tsx` | The ring fills into a solid seal, the two Cs are written on it in white one after the other, and it opens up again. | ✅ done |
| 631 | `crop` | `crop.tsx` | The two corner brackets slide apart round a solid area, then close in and trim it to the final square, which holds for a beat and clears. | ✅ done |
| 634 | `crown` | `crown.tsx` | The crown turns solid point by point from left to right, a glint flashes on either side of the top, and the ink sinks away. | ✅ done |
| 640 | `dam` | `dam.tsx` | The sluice opens: the reservoir sinks line by line while the river rushes off in waves that keep their round ends (no longer sliced at the right edge), a bolt flickers on, then it fills up again | ✅ done |
| 654 | `delete` | `delete.tsx` | The X makes way for three typed characters, which are rubbed out one by one from the right, and the X is struck back in. | ✅ done |
| 684 | `dome` | `dome.tsx` | The observatory at night: the dome slides open and the telescope runs out through the gap, a star lights up right in front of it and twinkles; then it draws back in and the dome shuts. | ✅ done |
| 693 | `download` | `download.tsx` | The arrow dives into the tray, which fills as the next arrow is already coming down, then empties. | ✅ done |
| 694 | `drafting-compass` | `drafting-compass.tsx` | the compass plants its needle mid-frame and swings once round, drawing a perfect circle that is then wiped | ✅ done |
| 695 | `drama` | `drama.tsx` | The comedy mask closes in until it is solid with a light face, and as it opens up again the tragedy mask behind it has its turn. | ✅ done |
| 697 | `drone` | `drone.tsx` | The four rotors whirl up to speed as solid discs, the drone turns once on the spot, and the rotors run down. | ✅ done |
| 703 | `dumbbell` | `dumbbell.tsx` | The dumbbell levels out, is pressed up overhead, held there, and is lowered back to where it lay. | ✅ done |
| 710 | `eclipse` | `eclipse.tsx` | The moon glides across the sun and darkens until it is one black disc with a thin ring of light round it, then glides back and clears. | ✅ done |
| 717 | `elevator` | `elevator.tsx` | The up arrow answers the call, the doors slide apart, stand open for a moment and slide shut. | ✅ done |
| 722 | `engine` | `engine.tsx` | The block turns solid with three pistons pumping in turn inside it, then opens up to an outline again. | ✅ done |
| 730 | `ev-charger` | `ev-charger.tsx` | power fills the charger in three gulps with the bolt in reverse, and each gulp sends a fat pulse along the cable | ✅ done |
| 734 | `eye` | `eye.tsx` | The eye looks left, then right, and comes back to the middle with its pupil wide and shining before it narrows again. | ✅ done |
| 735 | `eye-closed` | `eye-closed.tsx` | The lashes fold in as the lid lifts, then it comes down shut and the lashes grow back out of it. | ✅ done |
| 736 | `eye-dashed` | `eye-dashed.tsx` | the dashes wink out, leaving the pupil alone looking left and right for them, and they come back one by one | ✅ done |
| 737 | `eye-off` | `eye-off.tsx` | The slash pulls out, the eye looks left and right and its pupil goes wide, then the slash comes down and shuts it off. | ✅ done |
| 750 | `fence` | `fence.tsx` | A brush paints the pickets solid one after another and goes on down out of sight, then the paint slides off. | ✅ done |
| 751 | `ferris-wheel` | `ferris-wheel.tsx` | cabins hang on every spoke and ride once right round, staying upright, then are gone | ✅ done |
| 811 | `fingerprint-pattern` | `fingerprint-pattern.tsx` | A scan line opens out and sweeps down over the print, leaving a padlock that springs open, then sweeps back up and closes, leaving the print as it was. | ✅ done |
| 812 | `fire-extinguisher` | `fire-extinguisher.tsx` | The hose swings up and takes aim, the handle is squeezed, foam shoots out, and the hose drops back. | ✅ done |
| 818 | `flag` | `flag.tsx` | The flag is furled in to its pole and unfurls again solid, its free edge riding the waves, stands for a beat, and the ink blows off through the edge. | ✅ done |
| 819 | `flag-off` | `flag-off.tsx` | The slash pulls out, the flag turns solid from the pole outward, the slash is drawn through it again and the ink runs out at the free edge. | ✅ done |
| 820 | `flag-triangle-left` | `flag-triangle-left.tsx` | The pennant is let down its pole and run up again to the top, turning solid on the way, stands for a beat, and the ink runs out through its tip. | ✅ done |
| 821 | `flag-triangle-right` | `flag-triangle-right.tsx` | The pennant is let down its pole and run up again to the top, turning solid on the way, stands for a beat, and the ink runs out through its tip. | ✅ done |
| 822 | `flame` | `flame.tsx` | The flame ducks and flares up as fire rises in it until it burns solid, licks to one side and the other, and dies down again. | ✅ done |
| 823 | `flame-kindling` | `flame-kindling.tsx` | The flame flares up over the sticks as fire rises in it until it burns solid, licks to one side and the other, and dies down again. | ✅ done |
| 831 | `focus` | `focus.tsx` | The brackets spread and the ring opens wide, then both close in at once, the ring down to a sharp solid point, and everything eases back. | ✅ done |
| 868 | `football` | `football.tsx` | The ball turns and slows to a stop while its patches turn black from the middle one outwards, and clear again in the same order. | ✅ done |
| 869 | `football-helmet` | `football-helmet.tsx` | The shell is painted from the face back, leaving a white stripe over the top, and the colour runs off at the back. | ✅ done |
| 872 | `form` | `form.tsx` | The form is filled in row by row, each field filling from left to right, then both are sent off together and the form is empty again. | ✅ done |
| 873 | `forward` | `forward.tsx` | The arrow is drawn back towards its bend, shoots out past its place, pulling its tail up behind it, and glides home. | ✅ done |
| 874 | `frame` | `frame.tsx` | The right and bottom lines run up to the top left corner, then are dragged out to full size with the area between them solid, and the new frame clears. | ✅ done |
| 875 | `fuel` | `fuel.tsx` | The tank in the pump fills with fuel, then it is pumped out in three gulps that bulge along the hose while the level drops, and a last drop falls from the nozzle | ✅ done |
| 877 | `funnel` | `funnel.tsx` | Dark liquid is poured in at the top, runs down until the funnel is full, and drains away out of its foot. | ✅ done |
| 878 | `funnel-plus` | `funnel-plus.tsx` | The plus makes a quarter turn as dark liquid is poured in at the top, fills the funnel, and drains away out of its foot. | ✅ done |
| 879 | `funnel-x` | `funnel-x.tsx` | The funnel fills with dark liquid, the X is struck again with two strokes, and the liquid drains away out of the foot. | ✅ done |
| 880 | `galaxy` | `galaxy.tsx` | The two arms wind up into the ring round the core and swing out again, and the stars shine brighter as the arms come round. | ✅ done |
| 886 | `gamepad` | `gamepad.tsx` | The D-pad goes down thick to the left and then to the right, and the two buttons are pressed one after the other. | ✅ done |
| 887 | `gamepad-2` | `gamepad-2.tsx` | The D-pad goes down thick to the left and then to the right, and the two buttons are pressed one after the other. | ✅ done |
| 888 | `gamepad-directional` | `gamepad-directional.tsx` | A thumb rolls once round the pad, and each key goes down and closes up solid, then opens again as the thumb moves on. | ✅ done |
| 891 | `gauge` | `gauge.tsx` | The needle drops to zero, sweeps right round the dial, filling it in behind it, and comes back to its reading as the ink closes up. | ✅ done |
| 893 | `gem` | `gem.tsx` | A broad band of shine passes slantwise across the stone once from left to right. | ✅ done |
| 898 | `gift` | `gift.tsx` | The lid goes up with its bow on, a heart rises out of the box and sinks back in, and the lid closes again. | ✅ done |
| 917 | `glasses` | `glasses.tsx` | The lenses tint dark, a glint runs across them, and the tint slides off again. | ✅ done |
| 927 | `goal` | `goal.tsx` | The flag is pulled up and planted hard in the middle of the target, solid, and the blow runs outward through the two rings. | ✅ done |
| 928 | `golf-ball` | `golf-ball.tsx` | The ball rolls once: its dimples travel up out of sight and the next ones come round from below and slow down into place. | ✅ done |
| 930 | `graduation-cap` | `graduation-cap.tsx` | The cap is tossed up with its tassel trailing behind and comes gently back down. | ✅ done |
| 950 | `group` | `group.tsx` | The two shapes drift apart, then come together as the brackets close in and turn solid as one. | ✅ done |
| 967 | `handle-bottom-right` | `handle-bottom-right.tsx` | The outline of a panel is drawn round the handle, the handle drags its corner in and back out, and the outline draws away again. | ✅ done |
| 975 | `hat-glasses` | `hat-glasses.tsx` | The hat is pulled down low and the glasses tint dark, then the hat goes back up and the lenses clear. | ✅ done |
| 977 | `hd` | `hd.tsx` | Picture breaks into blocks, sharpens to 8-bit letters, then full HD sweeps across, bright and crisp | ✅ done |
| 1000 | `hiking-stick` | `hiking-stick.tsx` | The stick is lifted and planted in two steady strides while the path runs in under it. | ✅ done |
| 1001 | `hockey-stick` | `hockey-stick.tsx` | The puck drops onto the blade, and the stick bats it back up to where it was. | ✅ done |
| 1002 | `hole` | `hole.tsx` | The floor comes up to the rim, drops away and the depth turns dark, then it settles as it was. | ✅ done |
| 1008 | `hourglass` | `hourglass.tsx` | Sand settles in the bottom, the glass is turned over once, and the sand runs through and away. | ✅ done |
| 1009 | `hourglass-cog` | `hourglass-cog.tsx` | The cog turns the glass over once, and the sand runs through and away. | ✅ done |
| 1022 | `ice-skate` | `ice-skate.tsx` | The boot fills up solid with its laces showing white, the runner glides, and the boot empties again. | ✅ done |
| 1035 | `import` | `import.tsx` | Matches download: arrow dives in, box fills solid, a tick is cut into it, empties, next arrow comes | ✅ done |
| 1036 | `inbox` | `inbox.tsx` | A letter drops into the tray and slides down behind its front, and the tray dips under it and eases back. | ✅ done |
| 1039 | `info` | `info.tsx` | The "i" ducks down under its dot, then stands up tall and bold with the dot held high, and settles. | ✅ done |
| 1040 | `inspection-panel` | `inspection-panel.tsx` | The four screws open into slotted heads one after another, turn once and close up again. | ✅ done |
| 1045 | `jacket` | `jacket.tsx` | The slider runs down the zip, the front falls open on the dark lining, and it is closed and zipped up again. | ✅ done |
| 1047 | `joystick` | `joystick.tsx` | The stick is gripped, pulled to the left and thrown to the right while the button is pressed, and glides back upright. | ✅ done |
| 1048 | `kanban` | `kanban.tsx` | A card moves from the first column to the middle and on to the last, a tick is drawn beside it, and the tick runs off again. | ✅ done |
| 1066 | `languages` | `languages.tsx` | The Chinese character is rubbed out and written again stroke by stroke, and the A answers it in the same way. | ✅ done |
| 1070 | `laser` | `laser.tsx` | The rays close in round the spot and the beam draws back; then it shoots in, the spot swells and the rays burst outwards. | ✅ done |
| 1071 | `lasso` | `lasso.tsx` | The loop is pulled half in, swept closed again, and runs as the marching dashes of a selection for a beat. | ✅ done |
| 1072 | `lasso-select` | `lasso-select.tsx` | The loop is pulled half in and swept round to the pointer, which clicks and fills, and the loop marches as a dashed selection before it joins up again. | ✅ done |
| 1094 | `lectern` | `lectern.tsx` | The head of the microphone swells and three waves of sound roll out of it over the lectern. | ✅ done |
| 1095 | `lens` | `lens.tsx` | The blades of the aperture turn in from the rim, close down to a small six-sided opening, hold, and turn back out until the glass is clear. | ✅ done |
| 1096 | `lens-concave` | `lens-concave.tsx` | Three rays of light run into the lens side by side and are bent apart behind it. | ✅ done |
| 1097 | `lens-convex` | `lens-convex.tsx` | Three rays of light run into the lens side by side and are bent together to one point behind it. | ✅ done |
| 1117 | `letter-spacing` | `letter-spacing.tsx` | The margins close in until the letter is squeezed thin, then it spreads out and pushes them far apart. | ✅ done |
| 1125 | `letters` | `letters.tsx` | A, B and C trade places around their triangle, then return to their order and turn bold one after another. | ✅ done |
| 1126 | `library` | `library.tsx` | One book after another is tipped up out of the row and slides back in, and the last one stands up straight and leans back. | ✅ done |
| 1127 | `library-big` | `library-big.tsx` | The leaning book stands up straight, fills with ink from the bottom up, and empties again as it leans back against the others. | ✅ done |
| 1128 | `life-buoy` | `life-buoy.tsx` | The ring makes a clean half turn while its four straps spread into broad solid bands, and they draw in to lines again as it comes to rest. | ✅ done |
| 1129 | `ligature` | `ligature.tsx` | The i hops off the f and takes the drop from its hook as its own dot, then hops back and they lock into one, bold for a beat | ✅ done |
| 1172 | `loader` | `loader.tsx` | A beat runs round the clock twice, drawing each spoke in and making it bold as it passes. | ✅ done |
| 1173 | `loader-circle` | `loader-circle.tsx` | The ring reels in to a short bold arc that whips round, then pays out into the thin ring again. | ✅ done |
| 1174 | `loader-pinwheel` | `loader-pinwheel.tsx` | Blown on: two whole turns with every other blade filling solid one by one, emptying as it runs down | ✅ done |
| 1175 | `locate` | `locate.tsx` | The dial hunts both ways, swings home, its four marks jab in, and a solid map pin drops into the ring | ✅ done |
| 1176 | `locate-fixed` | `locate-fixed.tsx` | The dial turns both ways, hunting, swings home and locks on, and the target in the middle fills up solid. | ✅ done |
| 1177 | `locate-off` | `locate-off.tsx` | The slash pulls back, the dial hunts, locks on and gets its pin, and the slash strikes through and wipes it out | ✅ done |
| 1184 | `logs` | `logs.tsx` | The top line scrolls away, the others move up and a new entry is written at the bottom, twice. | ✅ done |
| 1187 | `magnet` | `magnet.tsx` | The two poles fill with ink and the lines of the field are drawn in towards them, one after the other. | ✅ done |
| 1678 | `shovel` | `shovel.tsx` | One clean dig: the shovel is drawn back as the ground comes up, is driven into it, and is lifted out again with its blade full of earth, which slides off as it comes to rest. | ✅ done |
| 1923 | `sword` | `sword.tsx` | The sword is drawn back and thrust along its own line while light runs up the blade to the point and off it. | ✅ done |
| 1924 | `swords` | `swords.tsx` | The two swords are drawn apart, strike together with one spark over the crossing, and ease back. | ✅ done |
| 1995 | `tool-case` | `tool-case.tsx` | The two tools drop into the case one after the other and come up again. | ✅ done |
| 1996 | `toolbox` | `toolbox.tsx` | The catches flick up, the lid lifts and comes down, and the catches close again. | ✅ done |
| 2049 | `unplug` | `unplug.tsx` | Plug and socket are pushed together, power spreads through both, then they are pulled apart and it drains into the cords. | ✅ done |
| 2051 | `usb` | `usb.tsx` | The hub swells and sends a ball, a block and an arrowhead up their own branches; each end lights up big in its shape (packets in flight are small at 24px, the ends read well) | ✅ done |
| 2052 | `usb-c-port` | `usb-c-port.tsx` | A cable comes up to the port, the contact swells until the port is solid, and both draw back again. | ✅ done |
| 2157 | `wrench` | `wrench.tsx` | A nut is set in the jaws, the wrench turns it twice, and lets it go as it comes back to rest. | ✅ done |
| 2158 | `wrench-off` | `wrench-off.tsx` | The wrench starts to turn a nut, until the slash is drawn across it and the nut is let go. | ✅ done |
| 2161 | `zap` | `zap.tsx` | The charge shoots down the bolt in one strike, glows solid for a moment and runs out through the tip. | ✅ done |
| 2162 | `zap-off` | `zap-off.tsx` | The bolt charges up, the slash strikes through it, and the rest of the charge runs out through the tip. | ✅ done |

Improved in this batch (their rows above are updated): `binary`, `binoculars`, `biohazard`, `blend`, `blender`, `blinds`, `bluetooth-searching`, `book`, `book-a`, `book-audio`, `book-bookmark`, `book-check`, `book-dashed`, `book-down`, `book-exclamation-point`, `book-headphones`, `book-heart`, `book-image`, `book-key`, `book-lock`, `book-minus`, `book-plus`, `book-search`, `book-text`, `book-type`, `book-up`, `book-up-2`, `book-x`, `bookmark`, `bookmark-check`, `bookmark-off`, `bookmark-plus`, `bookmark-x`, `boom-box`, `bot`, `bot-check`, `balcony`, `ban`, `bandage`, `bangladeshi-taka`, `banknote`, `banknote-arrow-down`, `banknote-arrow-up`, `banknote-check`, `banknote-x`, `barrel`, `baseline`, `basketball`, `battery`, `battery-exclamation-point`, `battery-full`, `battery-low`, `battery-medium`, `battery-plus`, `beach-ball`, `beaker`, `bed`, `bed-double`, `bed-single`, `beef`, `beef-off`, `beer`, `beer-off`, `belarusian-ruble`, `cable`, `ham`, `armenian-dram`.

## Batch 39 — by family (wave 7) (1739 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 428 | `chevrons-up` | `chevrons-up.tsx` | Both chevrons draw back, the front one shoots up, the back one catches it up, and together they glide home. | ✅ done |
| 1229 | `mars` | `mars.tsx` | The arrow is drawn in, bold ink runs once round the ring from where the arrow leaves it, and the arrow shoots out to its corner. | ✅ done |
| 1230 | `mars-stroke` | `mars-stroke.tsx` | The arrow is drawn in, bold ink runs once round the ring from where the arrow leaves it, the arrow shoots out to its corner and the bar strikes across it. | ✅ done |
| 1235 | `megaphone` | `megaphone.tsx` | It is lifted a little, the voice runs through it as a wave of ink, and two sound waves leave the horn. | ✅ done |
| 1236 | `megaphone-off` | `megaphone-off.tsx` | The slash draws back and the voice sets off through the horn, but the slash comes down and the ink runs back. | ✅ done |
| 1238 | `menu` | `menu.tsx` | The top and bottom lines swing together into a bold X while the middle one draws in, hold a beat, and open back out into the menu. | ✅ done |
| 1239 | `merge` | `merge.tsx` | The arrow is wound down to where the branches meet, both branches fill up bold from the bottom together, and the arrow shoots up with the strength of both. | ✅ done |
| 1283 | `milestone` | `milestone.tsx` | Ink runs along the signpost to its tip, a tick is written on it in white, and the ink runs on out of the tip. | ✅ done |
| 1312 | `mosque` | `mosque.tsx` | Shadow climbs until the mosque stands as a silhouette with its door and window lit and a star beside it, then day returns. | ✅ done |
| 1326 | `mouth` | `mouth.tsx` | The lips open on a row of teeth, close half way, open a little wider and close again in one smooth movement. | ✅ done |
| 1327 | `mouth-off` | `mouth-off.tsx` | The slash draws back and the lips open to speak, then they close and the slash comes down. | ✅ done |
| 1342 | `navigation` | `navigation.tsx` | The arrow turns off, swings back onto its heading while ink runs through it from tail to tip, and the ink runs on out of the tip. | ✅ done |
| 1343 | `navigation-off` | `navigation-off.tsx` | The slash pulls out and the arrow swings round and starts to fill, then the slash strikes across it and the ink runs back out. | ✅ done |
| 1344 | `navigation-vertical` | `navigation-vertical.tsx` | The arrow turns off, swings back onto its heading while ink runs through it from tail to tip, and the ink runs on out of the tip. | ✅ done |
| 1345 | `navigation-vertical-off` | `navigation-vertical-off.tsx` | The slash pulls out and the arrow swings round and starts to fill, then the slash strikes across it and the ink runs back out. | ✅ done |
| 1348 | `newspaper` | `newspaper.tsx` | The page rolls up to the next front page with a big picture, stops for a beat and rolls on until the first one is back. | ✅ done |
| 1351 | `non-binary` | `non-binary.tsx` | A bold stroke runs once round the ring, up the stem and across the two strokes of the star, then everything settles to its normal weight. | ✅ done |
| 1368 | `opacity` | `opacity.tsx` | Halftone dots swell row by row until the square is 100% black, then thin out again | ✅ done |
| 1369 | `option` | `option.tsx` | The line reels in from the way down, the top line closes instead and runs straight on, then it is switched back. | ✅ done |
| 1370 | `orbit` | `orbit.tsx` | The two bodies travel half way round the middle with their trails and come to rest in each other's place. | ✅ done |
| 1388 | `palette` | `palette.tsx` | The four dabs of paint swell and are drawn together into one thick stroke, which runs dry and leaves each dab in its place. | ✅ done |
| 1411 | `paper-bag` | `paper-bag.tsx` | The bag gets fuller in three steps, stands full for a beat and empties again. | ✅ done |
| 1413 | `parasol` | `parasol.tsx` | The parasol folds down tight against its pole and is snapped open again, its ribs running down the canopy. | ✅ done |
| 1415 | `park` | `park.tsx` | The sun goes down behind the picnic table, comes up again solid and climbs back to its place. | ✅ done |
| 1416 | `parking-meter` | `parking-meter.tsx` | A coin drops in, the handle turns, the dial fills with time and ticks away slice by slice | ✅ done |
| 1417 | `party-popper` | `party-popper.tsx` | Confetti is sucked back into the cone, it squats and trembles, then BANG: streamers and extra confetti fly out | ✅ done |
| 1468 | `pin` | `pin.tsx` | Pulled out, a sheet of paper slips under it, and it is driven through the sheet; then the sheet whisks away | ✅ done |
| 1469 | `pin-off` | `pin-off.tsx` | the slash draws back, the pin is driven through a sheet of paper as in pin, then the slash strikes, cuts it and the sheet comes loose and drops away | ✅ done |
| 1487 | `podium` | `podium.tsx` | The middle block sinks level with the others, then rises over them again, the 1 is written above it and it fills up solid. | ✅ done |
| 1495 | `presentation` | `presentation.tsx` | The columns of a chart grow on the slide one after another, hold for a beat and go down again. | ✅ done |
| 1500 | `projector` | `projector.tsx` | The beams draw into the lens, the lamp lights up solid and throws them out far, then it dims and they draw back. | ✅ done |
| 1501 | `proportions` | `proportions.tsx` | one photo cropped square, opened to 4:3, then to full screen, each format uncovering more of the view | ✅ done |
| 1502 | `puzzle` | `puzzle.tsx` | The neighbouring pieces grow in from two corners, the piece turns solid with them, then it opens up and they draw back. | ✅ done |
| 1504 | `qr-code` | `qr-code.tsx` | A scanning line runs down the code and leaves its three corner squares solid, then draws in as they open up again. | ✅ done |
| 1508 | `radar` | `radar.tsx` | the arm sweeps a dark scope open with a plane flying on it and a blinking echo, then a second sweep wipes it clean | ✅ done |
| 1509 | `radiation` | `radiation.tsx` | Energy washes out from the core through the three blades, once in a quick wave and once filling them, then runs off. | ✅ done |
| 1547 | `remove-formatting` | `remove-formatting.tsx` | The letter thickens to bold, and as the x is struck again it slims back down to plain text. | ✅ done |
| 1552 | `replace` | `replace.tsx` | A solid tile grows in the empty slot, runs off after the arrow and fills the box below, which drains to its outline again. | ✅ done |
| 1553 | `replace-all` | `replace-all.tsx` | A solid tile grows in the empty slot, runs off after the arrow and fills the three boxes below one after another. | ✅ done |
| 1554 | `reply` | `reply.tsx` | The arrow is drawn back towards its bend, shoots out past its place pulling its tail along, and glides home. | ✅ done |
| 1555 | `reply-all` | `reply-all.tsx` | Both arrowheads are drawn back, shoot out one after the other pulling the tail along, and glide home. | ✅ done |
| 1557 | `ribbon` | `ribbon.tsx` | Ink runs along the ribbon from one tail, round the loop and down the other tail, then runs off the same way. | ✅ done |
| 1558 | `road` | `road.tsx` | Dark tarmac runs up the road and the white lines come towards you, then slow to a stop as the tarmac runs off over the horizon. | ✅ done |
| 1584 | `rugby-ball` | `rugby-ball.tsx` | The ball turns about its long axis, so its laces roll away over one side and come round again on the other. | ✅ done |
| 1591 | `satellite` | `satellite.tsx` | A wave rises from the ground to the satellite, ink runs through it from end to end, and a new wave takes its place. | ✅ done |
| 1592 | `satellite-dish` | `satellite-dish.tsx` | waves are gathered into the feed and flood the dish in two steps, then it sends them out again | ✅ done |
| 1600 | `scale` | `scale.tsx` | The beam tips to one side and then the other, a little less each time, and comes to rest dead level. | ✅ done |
| 1601 | `scale-3d` | `scale-3d.tsx` | Both handles and the depth line run in to the corner, then each axis is stretched out in turn: up, across and in depth. | ✅ done |
| 1602 | `scaling` | `scaling.tsx` | The corner is pulled in along the arrow so the box gets smaller, then dragged out again before it eases home. | ✅ done |
| 1618 | `scratch-blocks` | `scratch-blocks.tsx` | Ink runs down through the first block and on into the one snapped on below it, and out again in the same order. | ✅ done |
| 1633 | `send` | `send.tsx` | Sent: the paper plane is drawn back and shoots off up and away into the distance with a trail behind it, and comes gliding back in from the other side to settle in its place. | ✅ done |
| 1634 | `send-horizontal` | `send-horizontal.tsx` | Sent: the paper plane is drawn back and shoots off straight ahead into the distance with a trail behind it, and comes gliding back in from the other side to settle in its place. | ✅ done |
| 1646 | `shapes` | `shapes.tsx` | Each shape shows what it is made of: the triangle turns over all its corners, the square turns one side on and the circle runs once round itself, one after another, and each ends just as it began. | ✅ done |
| 1647 | `share` | `share.tsx` | The arrow is pressed deep into the box and shoots up out of it, bold and on a long shaft, whose tail follows it out. | ✅ done |
| 1648 | `share-2` | `share-2.tsx` | The first node fills solid and sends a thick pulse down both lines at once, and the other two fill solid as it reaches them; then all three open again. | ✅ done |
| 1650 | `shell` | `shell.tsx` | The shell grows: its spiral is wound back in to the small coil it started from, and then it grows out again ring by ring to its full size and closes at the lip. | ✅ done |
| 1672 | `shirt` | `shirt.tsx` | Another design: three stripes run across the shirt one after another, it wears them for a beat, and they run on and out at the other side. | ✅ done |
| 1680 | `shredder` | `shredder.tsx` | The page is pulled down through the slot while its ribbons run out below, and the next page comes down softly into its place. | ✅ done |
| 1686 | `shuttlecock` | `shuttlecock.tsx` | Struck: the shuttlecock tips back a little and then tumbles over once, feathers round the cork, the way it turns in the air after a hit, and slows down cork first. | ✅ done |
| 1693 | `signature` | `signature.tsx` | A pen writes the signature again in one go and lifts off, fading as it leaves. | ✅ done |
| 1694 | `signpost` | `signpost.tsx` | the board lights up solid with a white arrow left, no, right, then both ways at once | ✅ done |
| 1695 | `signpost-big` | `signpost-big.tsx` | Both arms draw back behind the post, then the left one shoots out, followed by the right one. | ✅ done |
| 1696 | `siren` | `siren.tsx` | Alarm: the light goes round inside the dome twice, sweeping across it from side to side, and each ray stretches out in turn in the direction the light is facing. | ✅ done |
| 1697 | `siren-off` | `siren-off.tsx` | Silenced: the slash pulls out and the siren is whole again; its light sweeps in across the dome and the rays go out in turn, and the slash strikes through it: the light parts from the cut and drains away to both sides. | ✅ done |
| 1703 | `slice` | `slice.tsx` | The knife is drawn back and slashes down, and a solid sheet falls open in two halves on either side of the blade, then closes up behind it. | ✅ done |
| 1704 | `sliders-horizontal` | `sliders-horizontal.tsx` | Trying another mix: the three knobs glide along their tracks to a new setting one after another, stay there for a beat and glide back to where they were set. | ✅ done |
| 1705 | `sliders-vertical` | `sliders-vertical.tsx` | Trying another mix: the three knobs glide along their tracks to a new setting one after another, stay there for a beat and glide back to where they were set. | ✅ done |
| 1714 | `solar-panel` | `solar-panel.tsx` | The sun lights up, its rays reach out, and the four cells of the panel fill up one after another, then run down again. | ✅ done |
| 1716 | `space` | `space.tsx` | The space bar: two letters come up side by side, the bar is pressed and they move apart to leave a space between them; then they sink back behind it. | ✅ done |
| 1721 | `speech` | `speech.tsx` | Sound waves leave the mouth twice, each one pushing the wave in front of it further out. | ✅ done |
| 1722 | `spell-check` | `spell-check.tsx` | Spelling checked: the check is drawn back and a wavy line runs in under the letter; it is wiped off again and the check is ticked in one stroke. | ✅ done |
| 1723 | `spell-check-2` | `spell-check-2.tsx` | Spelling checked: the wavy line under the letter is wiped off, a check is ticked in its place and held, and it gives way again to the line under the next word. | ✅ done |
| 1726 | `split` | `split.tsx` | The two arrows run back down their lines into a single one, which runs up the stem and splits smoothly at the fork. | ✅ done |
| 1727 | `spool` | `spool.tsx` | Thread is wound on turn by turn, a needle is stuck through it for safe keeping, then pulled out and the thread runs off | ✅ done |
| 1728 | `sport-shoe` | `sport-shoe.tsx` | One stride: the shoe rolls down towards the ground, its sole bending at the ball of the foot, and pushes off again, and the speed line shoots out behind it. | ✅ done |
| 1729 | `spotlight` | `spotlight.tsx` | Switched on: the beam opens out of the lamp and lights the corner of the stage solid; after a beat it draws back into the lamp and leaves the three rays. | ✅ done |
| 1876 | `stairs-arrow-down-left` | `stairs-arrow-down-left.tsx` | The flight and the arrow draw back to the top, then the stairs come down again one step at a time and the arrow reaches further with each. | ✅ done |
| 1877 | `stairs-arrow-up-right` | `stairs-arrow-up-right.tsx` | The flight and the arrow draw back to the bottom, then the stairs climb again one step at a time and the arrow reaches further up with each. | ✅ done |
| 1878 | `stamp` | `stamp.tsx` | The stamp is lifted and fills with ink, is brought down to print the line afresh, and the ink runs out of it as it eases up again. | ✅ done |
| 1886 | `steering-wheel` | `steering-wheel.tsx` | The wheel is turned hard over to the left, held through the bend, and runs back to straight ahead. | ✅ done |
| 1898 | `stone` | `stone.tsx` | The shade falls on one face of the stone after another as the light goes round it, and runs out where it came in. | ✅ done |
| 1911 | `summary` | `summary.tsx` | The three text lines are sucked into the pipe, a drop swells with each and is pushed out through the arrow; the page refills | ✅ done |
| 1920 | `swatch-book` | `swatch-book.tsx` | The cards fold shut on their pin, fan out again, and the middle one is picked: colour floods it and it gets a tick | ✅ done |
| 1922 | `switch-camera` | `switch-camera.tsx` | The frame swings round half a turn the way its arrows point while the lens closes, opens wide to focus on the new view, and settles. | ✅ done |
| 1934 | `table-tennis` | `table-tennis.tsx` | The ball hops onto the solid bat, is tapped back up once, and glides home to its corner as the rubber clears. | ✅ done |
| 1948 | `target` | `target.tsx` | An arrow sticks in the dead centre and the hit runs out through the rings, then the arrow is drawn out and the colour draws back into the rim. | ✅ done |
| 1949 | `telescope` | `telescope.tsx` | The tube tilts up on its stand, its front end fills with the light it gathers, and the light clears as it comes down again. | ✅ done |
| 1950 | `tennis-ball` | `tennis-ball.tsx` | The ball turns once round while its two sides colour in from the rim to the seam, and the colour draws back as it slows to a stop. | ✅ done |
| 1951 | `tent` | `tent.tsx` | The door drops, the poles fold up narrow, are spread wide again and the door opens between them. | ✅ done |
| 1952 | `tent-tree` | `tent-tree.tsx` | The sun turns into a crescent moon while light fills the tent, then the light sinks back as the sun returns. | ✅ done |
| 1953 | `terminal` | `terminal.tsx` | The line pulls together into a cursor, blinks once and types itself out again on its own baseline. | ✅ done |
| 1971 | `theater` | `theater.tsx` | The curtains sweep shut, stay a moment and part again. | ✅ done |
| 1977 | `tic-tac-toe` | `tic-tac-toe.tsx` | the board is wiped, X, O and X are played stroke by stroke, a line is struck through the winning pair, then the last O gets its go | ✅ done |
| 1987 | `timeline` | `timeline.tsx` | a marker runs down the dotted line drawing it solid, each event jumps out in solid ink with its headline, then the past fades from the top | ✅ done |
| 1988 | `timer` | `timer.tsx` | the button is pressed, the hand sweeps round filling the dial, it rings solid with a white hand and sound arcs, and a second turn wipes it clean | ✅ done |
| 1989 | `timer-off` | `timer-off.tsx` | The slash pulls out, the dial fills with time, the slash strikes and the time runs back out. | ✅ done |
| 1990 | `timer-reset` | `timer-reset.tsx` | the dial fills as in timer, then the arrow winds up and races once round the ring, wiping the time back to zero (leaves the frame by .5u on purpose) | ✅ done |
| 1991 | `toggle-left` | `toggle-left.tsx` | The knob flicks across to the right and the track fills solid behind it, switched on; it holds, then the knob slides home and the track empties. | ✅ done |
| 1992 | `toggle-right` | `toggle-right.tsx` | The knob slides across to the left, then flicks back to the right and the track fills solid behind it, switched on; it holds, then clears. | ✅ done |
| 1994 | `tombstone` | `tombstone.tsx` | The stone darkens from the ground, the two lines are engraved in white and the shade sinks away. | ✅ done |
| 2004 | `tower-control` | `tower-control.tsx` | The radar bar turns and its beam passes over the windows and back. | ✅ done |
| 2007 | `traffic-cone` | `traffic-cone.tsx` | Paint runs round the tip and foot, leaving the white band, then runs off again. | ✅ done |
| 2014 | `transgender` | `transgender.tsx` | Bold ink runs from the foot of the cross up the stem and once round the ring, the two arrows shoot out as it passes them, and the bars strike through. | ✅ done |
| 2015 | `trash` | `trash.tsx` | The lid lifts, the ribs drop through while new ones come down from the rim, and the lid closes. | ✅ done |
| 2016 | `trash-leaf` | `trash-leaf.tsx` | The lid lifts, the leaf turns solid from its stem, the lid closes and the colour sinks back. | ✅ done |
| 2017 | `trash-off` | `trash-off.tsx` | The slash pulls out and the lid lifts, then the slash strikes and the lid drops shut. | ✅ done |
| 2032 | `tube-lotion` | `tube-lotion.tsx` | Lotion is pressed out through the cap while the dark level in the tube sinks and rises again. | ✅ done |
| 2034 | `turntable` | `turntable.tsx` | The disc spreads over the platter, the arm swings on while light runs round, then goes home. | ✅ done |
| 2047 | `ungroup` | `ungroup.tsx` | The two shapes move together and turn solid as one, then come apart, clear and ease home. | ✅ done |
| 2050 | `upload` | `upload.tsx` | The arrow ducks into the filling tray and shoots off into the distance, and the next one rises behind it. | ✅ done |
| 2089 | `utility-pole` | `utility-pole.tsx` | Current climbs the pole, runs out along the braces and the crossarm to the insulators, and is gone the same way. | ✅ done |
| 2092 | `vault` | `vault.tsx` | The wheel winds back and spins half a turn, and the four bolts shoot out into the corners of the door before easing back. | ✅ done |
| 2096 | `venetian-mask` | `venetian-mask.tsx` | Ink closes in from the rim until the mask is solid with only the eyes open, and opens up again. | ✅ done |
| 2097 | `venus` | `venus.tsx` | Bold ink runs from the foot of the cross up the stem and once round the ring, and the bar of the cross strikes through. | ✅ done |
| 2098 | `venus-and-mars` | `venus-and-mars.tsx` | Bold ink runs from the foot of the cross up the stem and once round the ring, the arrow shoots out as it passes, and the bar of the cross strikes through. | ✅ done |
| 2099 | `vibrate` | `vibrate.tsx` | The phone rattles in two short bursts and the marks beside it swell with each one. | ✅ done |
| 2100 | `vibrate-off` | `vibrate-off.tsx` | The slash pulls out and the phone starts to rattle, until the slash is drawn across it and it lies still. | ✅ done |
| 2104 | `view` | `view.tsx` | The eye shuts to a line and the frame closes in on it, then the eye opens wide with a big solid iris and the frame springs open with it. | ✅ done |

Improved in this batch (their rows above are updated): `bot-off`, `bot-plus`, `box`, `boxes`, `boxing-glove`, `braces`, `brackets`, `brain-off`, `briefcase-business`, `briefcase-conveyor-belt`, `briefcase-medical`, `briefcase-plus`, `broom`, `broom-sparkles`, `brush-cleaning`, `bubbles`, `bug`, `bug-off`, `bug-play`, `building`, `bus`, `cable-car`, `calendar-check`, `calendar-off`, `book-user`, `bookmark-minus`, `birdhouse`, `chess-knight`, `chess-pawn`, `chess-queen`, `chess-rook`, `chevron-down`, `chevron-first`, `chevron-last`, `chevron-left`, `chevron-right`, `chevron-up`, `chevrons-down`, `chevrons-down-up`, `chevrons-from-axis-dashed-horizontal`, `chevrons-from-axis-dashed-vertical`, `chevrons-from-axis-horizontal`, `chevrons-from-axis-vertical`, `chevrons-left`, `chevrons-left-right`, `chevrons-right`, `chevrons-right-left`, `chevrons-to-axis-dashed-horizontal`, `chevrons-to-axis-dashed-vertical`, `chevrons-to-axis-horizontal`, `chevrons-to-axis-vertical`, `chevrons-up-down`, `circle-arrow-down`, `circle-arrow-down-left-exit`, `circle-arrow-down-right-exit`, `circle-arrow-left`, `circle-arrow-right`, `circle-arrow-up`, `circle-arrow-up-left-exit`, `circle-arrow-up-right-exit`, `circle-check`, `circle-check-big`, `circle-chevron-down`, `circle-chevron-left`, `circle-chevron-right`, `circle-chevron-up`, `circle-chevrons-down`, `circle-chevrons-left`, `circle-chevrons-right`, `circle-chevrons-up`, `calendar-search`, `calendar-x`, `camera`, `camera-off`, `can-soda`, `cap`, `carets-from-axis-dashed-horizontal`, `carets-from-axis-dashed-vertical`, `carets-from-axis-horizontal`, `carets-from-axis-vertical`, `cassette-tape`, `cat`, `cctv`, `cctv-off`, `chart-bar`, `chart-bar-big`, `chart-bar-decreasing`, `chart-bar-increasing`, `chart-bar-stacked`, `chart-candlestick`, `chart-column-big`, `chart-column-stacked`, `chart-line`, `chart-network`, `chart-no-axes-column`, `chart-no-axes-column-decreasing`, `chart-no-axes-column-increasing`, `chart-pie`, `check`, `check-check`, `check-line`, `chess-bishop`, `bug-stop`, `bug-x`.

## Batch 40 — by family (wave 8) (1871 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 280 | `bring-to-front` | `bring-to-front.tsx` | The middle card is pulled out from behind the other two and laid down on top of them. | ✅ done |
| 335 | `cannabis` | `cannabis.tsx` | Ink rises out of the stem into every fingertip of the leaf and runs out through the tips. | ✅ done |
| 336 | `cannabis-off` | `cannabis-off.tsx` | The slash pulls back and ink rises into the leaf, then the slash comes down through it and the ink runs out. | ✅ done |
| 345 | `card-sim` | `card-sim.tsx` | The chip is wiped away and three signal bars climb up in its place, then go down as the chip comes back. | ✅ done |
| 579 | `clover` | `clover.tsx` | Ink fills the four leaves one after another, and they open up again from the middle. | ✅ done |
| 592 | `combine` | `combine.tsx` | The two sheets shoot into the square one after the other, filling it by half each time, the arrow fires the lot across and it lands as one solid block | ✅ done |
| 607 | `copy-check` | `copy-check.tsx` | The front sheet slides onto the one behind, the tick is flicked out as ink runs over the page, and the copy is pulled off solid and laid in its place. | ✅ done |
| 608 | `copy-minus` | `copy-minus.tsx` | The front sheet slides onto the one behind, the minus draws in and shoots out as ink runs over the page, and the copy is pulled off solid and laid in its place. | ✅ done |
| 609 | `copy-plus` | `copy-plus.tsx` | The front sheet slides onto the one behind, the plus is pressed in as ink runs over the page, and the copy is pulled off solid and laid in its place. | ✅ done |
| 610 | `copy-slash` | `copy-slash.tsx` | The front sheet slides onto the one behind, the slash draws back and is struck again as ink runs over the page, and the copy is pulled off solid and laid in its place. | ✅ done |
| 611 | `copy-x` | `copy-x.tsx` | The front sheet slides onto the one behind, the X lifts off and slams back down as ink runs over the page, and the copy is pulled off solid and laid in its place. | ✅ done |
| 612 | `copyleft` | `copyleft.tsx` | The ring fills into a solid seal as the backwards C is drawn on it in white, and it opens up again. | ✅ done |
| 624 | `credit-card` | `credit-card.tsx` | The card dips into a slot, the ink climbs up it until it is solid, and it comes back out and runs clear again. | ✅ done |
| 625 | `credit-card-check` | `credit-card-check.tsx` | The card is lifted and tapped, the tick flicks out and the card turns solid from it, then clears again. | ✅ done |
| 626 | `credit-card-minus` | `credit-card-minus.tsx` | The card slides down into a slot and leaves the minus alone, bold for a beat, then comes back up as the slot closes. | ✅ done |
| 627 | `credit-card-plus` | `credit-card-plus.tsx` | A new solid card comes up out of a slot into place, the plus turns bold, and the ink is drawn into it. | ✅ done |
| 628 | `credit-card-reader` | `credit-card-reader.tsx` | The card is pushed into the reader, a band of ink runs across the reader from end to end, and the card is handed back. | ✅ done |
| 629 | `credit-card-x` | `credit-card-x.tsx` | The card goes half way into a slot and stops, the X is struck in two strokes, and the card is sent back out. | ✅ done |
| 638 | `currency` | `currency.tsx` | The coin turns solid, a dollar and then a euro roll through its face, and it opens up blank again. | ✅ done |
| 641 | `database` | `database.tsx` | Ink fills the drum from the bottom, one disk after the other, and is read out again. | ✅ done |
| 642 | `database-arrow-down` | `database-arrow-down.tsx` | Saved: the arrow dives out of its corner, falls back in through the open top, each disk turns solid as it passes, and it comes out at the bottom again with the data behind it. | ✅ done |
| 643 | `database-arrow-up` | `database-arrow-up.tsx` | Sent up: the arrow shoots into the drum from below, the disks turn solid one above the other, and it bursts out of the open top taking the data with it; the next one rises into the corner. | ✅ done |
| 644 | `database-backup` | `database-backup.tsx` | The stack sinks down to a single disk, and as the arrow winds back a full turn the lost disk comes up again, solid, and then clears. | ✅ done |
| 645 | `database-check` | `database-check.tsx` | The tick is drawn back and flicked out, and the disks fill up from the bottom to the top and drain again. | ✅ done |
| 646 | `database-cog` | `database-cog.tsx` | The drum fills up with data and the cog cranks it round, the noughts and ones running past, then it drains. | ✅ done |
| 647 | `database-minus` | `database-minus.tsx` | Knock-out blocks: the minus winds up and strikes the lower disk clean out of the stack, the upper one drops into its place with a thud, and the stack is built up again. | ✅ done |
| 648 | `database-plus` | `database-plus.tsx` | One more disk: the stack sinks to a single disk, then a new solid one drops on top with a thud as the plus is pressed in, and settles into the stack. | ✅ done |
| 649 | `database-search` | `database-search.tsx` | the lens glass goes solid and picks out a 0, a 1, a 0 as white digits (before: thin digits tangled with the lens ring and drum lines) | ✅ done |
| 678 | `dna` | `dna.tsx` | The double helix turns about its own axis through one twist, strands and rungs screwing their way up, and stops as it was. | ✅ done |
| 679 | `dna-off` | `dna-off.tsx` | The slash pulls out and the whole double helix turns, until the slash strikes through it and leaves it cut in two. | ✅ done |
| 683 | `dollar-sign` | `dollar-sign.tsx` | The S is written again in one bold sweep and the bar strikes down through it, and then the ink settles to its normal weight. | ✅ done |
| 721 | `emirati-dirham` | `emirati-dirham.tsx` | The sign fills up from below until it is solid with its two bars cut through it, then drains again. | ✅ done |
| 729 | `euro` | `euro.tsx` | The curve is written again in one sweep and the two bars strike across it, bold for a beat before it slims back down. | ✅ done |
| 733 | `external-link` | `external-link.tsx` | the arrow winds back into the page, shoots out of the corner and bursts open into a solid new window whose text loads, then becomes the arrow again | ✅ done |
| 738 | `face-angry` | `face-angry.tsx` | The brows press down as the face fills with colour from the chin up, then it drains and the brows let go. | ✅ done |
| 739 | `face-expressionless` | `face-expressionless.tsx` | The eyes open wide and look to one side and then the other, then the lids drop and the eyes and mouth go flat in three bold strokes. | ✅ done |
| 740 | `face-grinning` | `face-grinning.tsx` | The eyes squeeze into two arches and the open mouth drops wide twice in a laugh, then it is back to a grin. | ✅ done |
| 741 | `face-neutral` | `face-neutral.tsx` | The lids come half way down and the eyes look slowly to one side, then the other, before the lids lift again. | ✅ done |
| 742 | `face-slightly-frowning` | `face-slightly-frowning.tsx` | The eyes look down, one tear wells up and rolls down the cheek out of sight, and the face recovers. | ✅ done |
| 743 | `face-slightly-smiling` | `face-slightly-smiling.tsx` | The eyes close into two soft arches as the smile spreads a little wider, then they open again. | ✅ done |
| 744 | `face-slightly-smiling-plus` | `face-slightly-smiling-plus.tsx` | The plus makes a quarter turn, and the face answers with closed, happy eyes and a wider smile before it relaxes. | ✅ done |
| 767 | `file-code-corner` | `file-code-corner.tsx` | The two brackets draw apart, close together into one solid diamond, and open back into code. | ✅ done |
| 768 | `file-cog` | `file-cog.tsx` | the cog rolls into the middle of the page, the page closes up behind it, it turns solid and runs round in three hard clicks, then rolls back to its corner | ✅ done |
| 769 | `file-database` | `file-database.tsx` | little pages drop out of the file into the drum, one, two, and each turns a disk solid; then the drum drains | ✅ done |
| 770 | `file-diff` | `file-diff.tsx` | the upright is ripped out of the plus and stabbed down through the bar below: plus over minus becomes minus over plus, in bold, then it leaps back | ✅ done |
| 771 | `file-digit` | `file-digit.tsx` | The two digits roll over like a counter, 0 to 1 and 1 to 0, hold, and roll on back to 0 and 1. | ✅ done |
| 772 | `file-down` | `file-down.tsx` | the arrow plunges like a pump handle, twice, and each stroke fills the page higher with solid ink (arrow white under it), then it drains | ✅ done |
| 773 | `file-exclamation-point` | `file-exclamation-point.tsx` | Ink closes in until the page is solid, an exclamation mark shoots down it in white, and the page opens up again from the middle. | ✅ done |
| 774 | `file-headphone` | `file-headphone.tsx` | The left cup thumps and a note jumps out, the right cup thumps and a pair takes its place, then drifts up and away. | ✅ done |
| 775 | `file-heart` | `file-heart.tsx` | The heart is pressed like a button, springs up filled solid, beats once more and clears from its middle. | ✅ done |
| 776 | `file-image` | `file-image.tsx` | The picture breaks up into big blocks, comes in finer and snaps into sharp focus in solid ink, which sinks away. | ✅ done |
| 777 | `file-input` | `file-input.tsx` | the arrow backs out through the gap, charges in, swings round on its point and becomes a big bold tick, then an arrow again | ✅ done |
| 778 | `file-key` | `file-key.tsx` | two heavy bolts shoot across the page, the key is wound back and turned hard over and throws them back into the wall | ✅ done |
| 779 | `file-lock` | `file-lock.tsx` | the shackle opens, a slatted steel shutter rattles down over the page in three pulls and the padlock snaps shut on it, solid; then it flies up again | ✅ done |
| 780 | `file-minus` | `file-minus.tsx` | "-1": the minus makes room, a bold 1 pops up beside it, the minus stabs it and it drops off the foot of the page | ✅ done |
| 781 | `file-minus-corner` | `file-minus-corner.tsx` | as file-minus: the minus comes in from the corner, makes "-1", knocks the 1 off the page and goes back | ✅ done |
| 826 | `flask-conical` | `flask-conical.tsx` | Dark liquid wells up in the flask past its line, fizzes with a few bubbles, and sinks back down. | ✅ done |
| 827 | `flask-conical-off` | `flask-conical-off.tsx` | The slash pulls out and dark liquid wells up and fizzes, then the slash strikes through the flask and the liquid drains away. | ✅ done |
| 828 | `flask-round` | `flask-round.tsx` | Dark liquid wells up in the flask past its line, fizzes with a few bubbles, and sinks back down. | ✅ done |
| 829 | `flower` | `flower.tsx` | The petals turn solid one after another, once round, and clear again one after another the same way round. | ✅ done |
| 830 | `flower-2` | `flower-2.tsx` | The petals turn solid one after another, once round, and clear again one after another the same way round. | ✅ done |
| 894 | `georgian-lari` | `georgian-lari.tsx` | The curve runs back over the two bars and is written again in one stroke, up from the left, over and down on the other side. | ✅ done |
| 895 | `germ` | `germ.tsx` | The hairs all round the germ wag to and fro, and its nucleus divides in two and comes together again. | ✅ done |
| 896 | `germ-off` | `germ-off.tsx` | The slash pulls out and the germ is whole and alive, then the slash is drawn through it and it lies still. | ✅ done |
| 1023 | `id-card` | `id-card.tsx` | The details run back, the photo turns into a solid avatar, and the two lines are written in again as it opens up. | ✅ done |
| 1037 | `indian-rupee` | `indian-rupee.tsx` | The sign is written again in one bold sweep, its two bars strike across it from left to right, and then the ink settles to its normal weight. | ✅ done |
| 1044 | `iv-bag` | `iv-bag.tsx` | A fresh bag, dark and full, empties into the line in three glugs: an air bubble rises, the level drops, a gulp runs along the tube; then it is refilled | ✅ done |
| 1046 | `japanese-yen` | `japanese-yen.tsx` | The sign is written again in one bold sweep, its two bars strike across it, and the ink settles to its normal weight. | ✅ done |
| 1050 | `kazakh-tenge` | `kazakh-tenge.tsx` | The stem is drawn again in one bold stroke, the two bars follow from opposite sides, and then the ink settles to its normal weight. | ✅ done |
| 1092 | `leaf` | `leaf.tsx` | Ink runs in from the stem until the leaf is solid with a white vein, and runs on out through the tip. | ✅ done |
| 1093 | `leafy-green` | `leafy-green.tsx` | Ink runs in from the stem until the leaf is solid with a white rib, and runs on out through the tip. | ✅ done |
| 1140 | `link` | `link.tsx` | The two halves close round the pin into one link, which grips it tight for a moment, and they ease apart again. | ✅ done |
| 1141 | `link-broken` | `link-broken.tsx` | The two halves meet and make one closed link, then it gives way and the crack shows on all four sides again. | ✅ done |
| 1142 | `link-horizontal` | `link-horizontal.tsx` | The two halves close round the pin into one link, which grips it tight for a moment, and they ease apart again. | ✅ done |
| 1143 | `link-horizontal-broken` | `link-horizontal-broken.tsx` | The two halves meet and make one closed link, then it gives way and they part again. | ✅ done |
| 1315 | `mountain` | `mountain.tsx` | A trail climbs a hairpin to the summit and a flag is planted on the peak (flag stands above the frame on purpose) | ✅ done |
| 1316 | `mountain-snow` | `mountain-snow.tsx` | The snow cap fills up from the peak down to the snow line, and draws back up to the top. | ✅ done |
| 1449 | `phone` | `phone.tsx` | The handset lands on an old telephone, which rings twice, and is picked up again. | ✅ done |
| 1450 | `phone-call` | `phone-call.tsx` | The handset buzzes twice, and each time a new sound wave leaves it and pushes the one before it outwards. | ✅ done |
| 1451 | `phone-forwarded` | `phone-forwarded.tsx` | The arrow winds back to the phone, the call rings there, and the arrow carries it off to the right. | ✅ done |
| 1452 | `phone-incoming` | `phone-incoming.tsx` | The arrow draws back into the corner, shoots in at the phone, and the phone rings. | ✅ done |
| 1453 | `phone-log` | `phone-log.tsx` | The phone buzzes twice, and each time the entries move down a line and a new one is written in at the top. | ✅ done |
| 1454 | `phone-missed` | `phone-missed.tsx` | The cross runs off, the phone rings, and the cross is struck again stroke by stroke as the ringing stops. | ✅ done |
| 1455 | `phone-off` | `phone-off.tsx` | The slash pulls back and the phone starts to ring, until the slash comes down through it again. | ✅ done |
| 1456 | `phone-outgoing` | `phone-outgoing.tsx` | The arrow is drawn down into the phone, which winds back with it and sends it off to the corner. | ✅ done |
| 1466 | `pill` | `pill.tsx` | One half fills with colour, the capsule pops open, six beads burst out of the gap, jump back in and it snaps shut | ✅ done |
| 1476 | `plant-pot` | `plant-pot.tsx` | A watering can tips over a small shoot, the soil fills dark and the plant shoots up | ✅ done |
| 1564 | `rose` | `rose.tsx` | Colour opens out from the heart of the flower to the edge of its petals, and clears again from the heart outwards. | ✅ done |
| 1684 | `shrub` | `shrub.tsx` | Growing: the shrub draws back into the foot of its stem and then comes up again, the stem first, then the twigs, and the crown spreading up both sides until it closes at the top. | ✅ done |
| 1731 | `sprout` | `sprout.tsx` | The seedling folds its leaves and draws down into the soil, then the stem grows up again and the leaves open one after the other. | ✅ done |
| 1746 | `square-arrow-right` | `square-arrow-right.tsx` | The arrow draws back and runs out to the right under the frame, while the next one follows it in and slows down in the middle. | ✅ done |
| 1747 | `square-arrow-right-enter` | `square-arrow-right-enter.tsx` | The arrow goes in through the gap and the frame closes behind it, then the frame opens again and the arrow comes back to the gap. | ✅ done |
| 1748 | `square-arrow-right-exit` | `square-arrow-right-exit.tsx` | The arrow is drawn back inside and the frame closes behind it, then the frame opens again and the arrow glides out to its place. | ✅ done |
| 1749 | `square-arrow-up` | `square-arrow-up.tsx` | The arrow draws back and runs out up under the frame, while the next one follows it in and slows down in the middle. | ✅ done |
| 1750 | `square-arrow-up-enter` | `square-arrow-up-enter.tsx` | The arrow goes in through the gap and the frame closes behind it, then the frame opens again and the arrow comes back to the gap. | ✅ done |
| 1751 | `square-arrow-up-exit` | `square-arrow-up-exit.tsx` | The arrow is drawn back inside and the frame closes behind it, then the frame opens again and the arrow glides out to its place. | ✅ done |
| 1752 | `square-arrow-up-left` | `square-arrow-up-left.tsx` | The arrow draws back and runs out to the upper left under the frame, while the next one follows it in and slows down in the middle. | ✅ done |
| 1753 | `square-arrow-up-left-enter` | `square-arrow-up-left-enter.tsx` | The arrow goes in through the gap and the frame closes behind it, then the frame opens again and the arrow comes back to the gap. | ✅ done |
| 1754 | `square-arrow-up-left-exit` | `square-arrow-up-left-exit.tsx` | The arrow is drawn back inside and the frame closes behind it, then the frame opens again and the arrow glides out to its place. | ✅ done |
| 1755 | `square-arrow-up-right` | `square-arrow-up-right.tsx` | The arrow draws back and runs out to the upper right under the frame, while the next one follows it in and slows down in the middle. | ✅ done |
| 1756 | `square-arrow-up-right-enter` | `square-arrow-up-right-enter.tsx` | The arrow goes in through the gap and the frame closes behind it, then the frame opens again and the arrow comes back to the gap. | ✅ done |
| 1757 | `square-arrow-up-right-exit` | `square-arrow-up-right-exit.tsx` | The arrow is drawn back inside and the frame closes behind it, then the frame opens again and the arrow glides out to its place. | ✅ done |
| 1785 | `square-dashed-top-solid` | `square-dashed-top-solid.tsx` | Snake: the solid line runs round the box swallowing the dashes until the outline is whole, then its tail follows and lets them out again | ✅ done |
| 1787 | `square-dashed-x-corner` | `square-dashed-x-corner.tsx` | The dashes stretch until they join into one whole box, then the X strikes across its corner and the outline breaks back into dashes. | ✅ done |
| 1788 | `square-dimensions` | `square-dimensions.tsx` | The two corner marks close up into one small box, which is pulled out to its full width first and then to its full height. | ✅ done |
| 1829 | `square-padding` | `square-padding.tsx` | Solid content grows until it pushes all four padding bars against the walls, then the bars drive back to their marks and press the content in. | ✅ done |
| 1830 | `square-padding-bottom` | `square-padding-bottom.tsx` | Solid content grows down until it pushes the bottom padding bar against the wall, then the bar drives back to its mark and presses the content in. | ✅ done |
| 1831 | `square-padding-horizontal` | `square-padding-horizontal.tsx` | Solid content grows until it pushes the left and right padding bars against the walls, then the bars drive back to their marks and press the content in. | ✅ done |
| 1832 | `square-padding-left` | `square-padding-left.tsx` | Solid content grows to the left until it pushes the padding bar against the wall, then the bar drives back to its mark and presses the content in. | ✅ done |
| 1833 | `square-padding-right` | `square-padding-right.tsx` | Solid content grows to the right until it pushes the padding bar against the wall, then the bar drives back to its mark and presses the content in. | ✅ done |
| 1834 | `square-padding-top` | `square-padding-top.tsx` | Solid content grows up until it pushes the top padding bar against the wall, then the bar drives back to its mark and presses the content in. | ✅ done |
| 1835 | `square-padding-vertical` | `square-padding-vertical.tsx` | Solid content grows until it pushes the top and bottom padding bars against the walls, then the bars drive back to their marks and press the content in. | ✅ done |
| 1846 | `square-round-corner` | `square-round-corner.tsx` | A handle pulls the curve out to a sharp corner, then draws back in as the corner bends round again, and shrinks away. | ✅ done |
| 1851 | `square-square` | `square-square.tsx` | Boxes in boxes: the little box turns solid and grows into the big one, which opens from the middle with another little box coming up inside | ✅ done |
| 1852 | `square-stack` | `square-stack.tsx` | Paste, paste: the pile is undone to one square, it turns solid and leaps to the second and third places, leaving outlines behind | ✅ done |
| 2018 | `tree-deciduous` | `tree-deciduous.tsx` | The leaves fall, the branches stand bare for a moment and the tree comes back into leaf. | ✅ done |
| 2019 | `tree-palm` | `tree-palm.tsx` | The fronds draw into the crown and unfold again one after another. | ✅ done |
| 2020 | `tree-pine` | `tree-pine.tsx` | The bottom tier folds in until the tree is small, with two tiers, and then it shoots up to its full height as the bottom tier spreads out under it. | ✅ done |
| 2021 | `trees` | `trees.tsx` | Each tree sinks to a sapling and grows up again in turn. | ✅ done |
| 2108 | `volleyball` | `volleyball.tsx` | The ball is played up high with a slow spin and comes down again into place. | ✅ done |
| 2114 | `vote` | `vote.tsx` | The ballot drops through the slot, a blank one comes up in its place, and it is ticked. | ✅ done |
| 2118 | `wallpaper` | `wallpaper.tsx` | A dark version of the picture is rolled down over the screen and rolls on out at the bottom. | ✅ done |
| 2124 | `watch` | `watch.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it. | ✅ done |
| 2130 | `waypoints` | `waypoints.tsx` | Bold ink runs from stop to stop, filling each one, and then runs out in the same order. | ✅ done |
| 2131 | `webcam` | `webcam.tsx` | The lens opens wide and solid, a white record light glows in the middle, and the lens closes again. | ✅ done |
| 2132 | `webcam-off` | `webcam-off.tsx` | The slash pulls out and the lens opens with its record light on, then the slash is drawn across it and the lens closes. | ✅ done |
| 2133 | `webhook` | `webhook.tsx` | the first node lights up and its call races along the hooks, lighting up the next and the next, until it is back | ✅ done |
| 2134 | `webhook-off` | `webhook-off.tsx` | The slash pulls out and a call runs from node to node, then the slash cuts it off and the lights shrink away. | ✅ done |
| 2135 | `weight` | `weight.tsx` | The weight is loaded in three steps and drops a little under each one until it is solid, then the ink sinks out and it rises back. | ✅ done |
| 2136 | `weight-tilde` | `weight-tilde.tsx` | The weight fills up solid from the bottom while its tilde runs through it in white like a wave, then the ink sinks away. | ✅ done |
| 2139 | `whistle` | `whistle.tsx` | Breath fills the whistle, the pea whirls round, two blasts swell out of the slot, and the breath runs out. | ✅ done |
| 2140 | `whole-word` | `whole-word.tsx` | The bracket closes up under the first letter, moves to the second, and then opens out under the whole word. | ✅ done |

Improved in this batch (their rows above are updated): `circle-dashed`, `circle-dollar-sign`, `circle-dot-dashed`, `circle-ellipsis`, `circle-euro`, `circle-fading-arrow-up`, `circle-fading-check`, `circle-fading-plus`, `circle-gauge`, `circle-minus`, `circle-off`, `circle-pile`, `circle-plus`, `circle-pound-sterling`, `circle-speed-lines`, `circle-star`, `circle-user`, `circle-user-round`, `clock`, `clock-arrow-down`, `clock-arrow-left`, `clock-arrow-right`, `clock-arrow-up`, `clock-check`, `clock-exclamation-point`, `clock-fading`, `clock-plus`, `cloud-check`, `cloud-off`, `trash-off`, `castle`, `chart-column`, `chart-column-increasing`, `chart-column-decreasing`, `gallery-horizontal`, `gallery-horizontal-end`, `gallery-thumbnails`, `gallery-vertical`, `gallery-vertical-end`, `git-commit-horizontal`, `git-commit-vertical`, `git-merge`, `globe`, `globe-check`, `globe-clock`, `globe-code`, `globe-plus`, `globe-x`, `hand`, `hand-coins`, `hand-heart`, `hand-helping`, `rows-2`, `rows-3`, `rows-4`, `cloud-download`, `cloud-snow`, `cloud-sync`, `cloud-upload`, `club`, `code`, `code-xml`, `cog`, `columns-2`, `columns-3`, `columns-3-cog`, `columns-4`, `compass`, `computer`, `concierge-bell`, `container`, `contrast`, `cooking-pot`, `copy`, `door-stairwell`, `file`, `chart-no-axes-column`, `chart-no-axes-column-increasing`, `chart-no-axes-column-decreasing`, `clock-1`, `clock-2`, `clock-3`, `clock-4`, `clock-5`, `clock-6`, `clock-7`, `clock-8`, `clock-9`, `clock-10`, `clock-11`, `clock-12`, `square-arrow-down`, `square-arrow-down-enter`, `square-arrow-down-exit`, `square-arrow-down-left`, `square-arrow-down-left-enter`, `square-arrow-down-left-exit`, `square-arrow-down-right`, `square-arrow-down-right-enter`, `square-arrow-down-right-exit`, `square-arrow-left`, `square-arrow-left-enter`, `square-arrow-left-exit`.

## Batch 41 — by family (wave 9) (2006 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 313 | `calendar-cog` | `calendar-cog.tsx` | The cog winds back and turns, and as it goes round it turns the page up over the rings. | ✅ done |
| 314 | `calendar-days` | `calendar-days.tsx` | One after another each day swells into a fat dot, and in the same order they shrink back. | ✅ done |
| 315 | `calendar-fold` | `calendar-fold.tsx` | The folded corner is picked up and folded further back across the page, held a moment and laid down again. | ✅ done |
| 316 | `calendar-heart` | `calendar-heart.tsx` | A page is turned up over the rings, and the heart fills with ink, beats twice and opens up again. | ✅ done |
| 317 | `calendar-minus` | `calendar-minus.tsx` | The page is turned to a day with an event on it, the minus is struck and the event runs off the page. | ✅ done |
| 318 | `calendar-minus-2` | `calendar-minus-2.tsx` | The page and its minus are turned up over the rings, and the minus is drawn on the fresh page. | ✅ done |
| 320 | `calendar-plus` | `calendar-plus.tsx` | The plus makes a quarter turn as an event is written on the page, then the page is turned up over the rings with it. | ✅ done |
| 321 | `calendar-plus-2` | `calendar-plus-2.tsx` | The page and its plus are turned up over the rings, and the plus is drawn on the fresh page stroke by stroke. | ✅ done |
| 326 | `calendar-x-2` | `calendar-x-2.tsx` | The page is turned up over the rings while the X draws back, and the X is struck again stroke by stroke. | ✅ done |
| 327 | `calendars` | `calendars.tsx` | The front calendar drops back onto the one behind until there is a single one, and is drawn out of it again. | ✅ done |
| 782 | `file-music` | `file-music.tsx` | The note gains a beam and a second note, the pair hops to the beat, and it folds back into a single note. | ✅ done |
| 783 | `file-output` | `file-output.tsx` | the arrow is folded into a paper plane, pulled back and thrown out through the gap in the wall; the next arrow comes up (intentional overflow) | ✅ done |
| 784 | `file-pen` | `file-pen.tsx` | The pen writes one bold line across the page, swinging over from the wrist, and goes back to its corner as the line runs off. | ✅ done |
| 785 | `file-pen-line` | `file-pen-line.tsx` | the pen writes a signature starting from the short line, steps aside to show it, and the ink runs back to the stub | ✅ done |
| 786 | `file-play` | `file-play.tsx` | The play button is pressed and turns solid, a progress bar runs across the foot of the page to its end, and then both clear. | ✅ done |
| 787 | `file-plus` | `file-plus.tsx` | "+1": the plus makes room, a bold 1 pops up, and with a push it counts up to 2 (counterpart of file-minus) | ✅ done |
| 788 | `file-plus-corner` | `file-plus-corner.tsx` | as file-plus: the plus comes in from the corner, +1, +2, and goes back | ✅ done |
| 789 | `file-question-mark` | `file-question-mark.tsx` | The hook of the question mark reels down into its dot and springs back out larger in one sweep before it settles. | ✅ done |
| 790 | `file-scan` | `file-scan.tsx` | A beam runs down over the page and leaves a small copy between the brackets, which close on it before it is wiped away. | ✅ done |
| 791 | `file-search` | `file-search.tsx` | The magnifying glass sweeps over the page, top left, across and down to the bottom, and back in the middle it lights up solid. | ✅ done |
| 792 | `file-search-corner` | `file-search-corner.tsx` | The magnifying glass leaves its corner, sweeps over the page from top to bottom while the page closes up behind it, and back in its place it lights up solid. | ✅ done |
| 793 | `file-signal` | `file-signal.tsx` | the waves die away, the dot drops and is the first bar, the others shoot up to full bars; then it is on the air again | ✅ done |
| 794 | `file-sliders` | `file-sliders.tsx` | the dimmer: the top knob drags darkness over the page (controls white), the bottom knob drags it out again | ✅ done |
| 795 | `file-spreadsheet` | `file-spreadsheet.tsx` | autosum: the selection is dragged over the four cells in a solid block, which snaps into a big bold sigma | ✅ done |
| 796 | `file-stack` | `file-stack.tsx` | The three pages slide together into one, stay so for a beat, and are dealt out again. | ✅ done |
| 797 | `file-symlink` | `file-symlink.tsx` | The arrow taps a small solid file, which opens to fill the page, then the page opens up again from the middle. | ✅ done |
| 798 | `file-terminal` | `file-terminal.tsx` | Three keys are typed after the prompt, and on enter the line scrolls up and a fresh prompt comes up from below. | ✅ done |
| 799 | `file-text` | `file-text.tsx` | The text runs up the page in two smooth flicks, past a second paragraph, back to the first lines. | ✅ done |
| 800 | `file-text-sparkles` | `file-text-sparkles.tsx` | the sparkle swallows the text line by line, shines huge in the middle of the page, goes back and the text is written afresh | ✅ done |
| 801 | `file-type` | `file-type.tsx` | The arms of the T draw in until it is a text cursor, it blinks once, and the T is typed as the arms run back out. | ✅ done |
| 802 | `file-type-corner` | `file-type-corner.tsx` | The arms of the T draw in until it is a text cursor, it blinks once, and the T is typed as the arms run back out. | ✅ done |
| 803 | `file-up` | `file-up.tsx` | The arrow crouches and pushes up, and ink rises behind it from the foot of the page to the top until it is full, then goes out through the top. | ✅ done |
| 804 | `file-user` | `file-user.tsx` | The page closes in round the person until it is solid with a light avatar on it, then opens up again. | ✅ done |
| 805 | `file-video-camera` | `file-video-camera.tsx` | the camera goes solid and film runs up out of it over the page, frame after frame, then is wound back in | ✅ done |
| 806 | `file-volume` | `file-volume.tsx` | With each of two beats the speaker thumps solid and pushes two waves out across the page, then it is turned down again. | ✅ done |
| 807 | `file-x` | `file-x.tsx` | The X is struck again in two strokes, the outline of the page breaks up into dashes, and it closes up whole. | ✅ done |
| 808 | `file-x-corner` | `file-x-corner.tsx` | The X is struck again in two strokes, the outline of the page breaks up into dashes, and it closes up whole. | ✅ done |
| 809 | `files` | `files.tsx` | The two pages slide together until they are one, stay so for a beat, and are dealt out again into two. | ✅ done |
| 850 | `folder-network` | `folder-network.tsx` | Two packets race in along the cable, meet in the node, go up the line and fill the whole folder, then it all runs back out | ✅ done |
| 851 | `folder-open` | `folder-open.tsx` | A page comes up out of the open folder, stays long enough to be seen, and slides back in behind the front. | ✅ done |
| 852 | `folder-open-dot` | `folder-open-dot.tsx` | The dot presses in and ink spreads from it over the whole front of the folder, leaving the dot white, then draws back into it. | ✅ done |
| 853 | `folder-output` | `folder-output.tsx` | The arrow draws back into the folder and the wall drops shut behind it; the wall lifts and the arrow shoots out through the gap with a long shaft behind it, then eases home. | ✅ done |
| 854 | `folder-pen` | `folder-pen.tsx` | The pen is lifted onto the folder, writes a bold name across its front in one stroke and goes back to its corner, and the name runs out after it. | ✅ done |
| 855 | `folder-plus` | `folder-plus.tsx` | New folder: the plus is pressed in and a solid new folder springs up from behind the first, then slips back | ✅ done |
| 856 | `folder-plus-corner` | `folder-plus-corner.tsx` | A new page comes down into the folder, and the plus makes a quarter turn as it goes in. | ✅ done |
| 857 | `folder-root` | `folder-root.tsx` | The root dot swells solid and a bold line runs from it down to the base and out both ways round the whole folder until the ends meet at the top, then it runs out. | ✅ done |
| 858 | `folder-search` | `folder-search.tsx` | The lens grows and searches inside the closed folder, finds a star only seen through the glass, and the find pops up | ✅ done |
| 859 | `folder-search-2` | `folder-search-2.tsx` | The lens grows and searches through the folder, first one side, then the other, where it finds a star, and closes on it back in the middle. | ✅ done |
| 860 | `folder-symlink` | `folder-symlink.tsx` | The arrow draws back along its bend and shoots forward to its target, a small solid folder that lights up at its tip, and then the target goes out. | ✅ done |
| 861 | `folder-sync` | `folder-sync.tsx` | The arrows wind back a little and chase round one full turn while a page comes up out of the folder and goes back in. | ✅ done |
| 862 | `folder-tree` | `folder-tree.tsx` | The lower folder folds up into its branch while ink runs across the upper one, then the trunk grows down again, the lower folder opens out solid, and both clear. | ✅ done |
| 863 | `folder-up` | `folder-up.tsx` | The arrow crouches and pushes up, and the folder fills solid behind it from the bottom to the top. | ✅ done |
| 864 | `folder-user` | `folder-user.tsx` | The person turns into a solid avatar, the ink spreads from them over the whole folder, then runs back. | ✅ done |
| 865 | `folder-users` | `folder-users.tsx` | The person in front turns into a solid avatar, the ink spreads from there over the whole folder, then runs back. | ✅ done |
| 866 | `folder-x` | `folder-x.tsx` | The X is struck again with two strokes, and from where they cross ink floods the whole folder and then clears again. | ✅ done |
| 867 | `folders` | `folders.tsx` | The two folders slide together until they are one, stay so for a beat, and are dealt out again into two. | ✅ done |
| 911 | `git-pull-request-arrow` | `git-pull-request-arrow.tsx` | The arrow is drawn back, shoots across the gap into the base commit and fills it up solid, then lets go as the ink closes up. | ✅ done |
| 912 | `git-pull-request-closed` | `git-pull-request-closed.tsx` | The request reaches for the base commit, but the X is struck through its line and it is thrown back to the stump it was. | ✅ done |
| 913 | `git-pull-request-create` | `git-pull-request-create.tsx` | Ink spreads from the plus into a new solid commit, its line shoots across to the base commit and fills it, then both close up again. | ✅ done |
| 914 | `git-pull-request-create-arrow` | `git-pull-request-create-arrow.tsx` | Ink spreads from the plus into a new solid commit, its arrow shoots across to the base commit and fills it, then both close up again. | ✅ done |
| 915 | `git-pull-request-draft` | `git-pull-request-draft.tsx` | The commit fills up and its two dots swell one after the other, like something being typed, and the ink closes up again. | ✅ done |
| 932 | `graph-hub` | `graph-hub.tsx` | The three lines are reeled up into the hub, which turns solid, then shoot down one after another, and each node lights up as its line plugs in. | ✅ done |
| 933 | `graph-path` | `graph-path.tsx` | a ball hops in high arcs from node to node, each gives under the landing and stays lit until the path is walked | ✅ done |
| 934 | `graph-ring` | `graph-ring.tsx` | chain reaction: the top node knocks the next one round the ring, that one knocks the last up into the top's place | ✅ done |
| 935 | `graph-star` | `graph-star.tsx` | The hub draws in its links, sends them out one after another, and each node lights up as it is reached. | ✅ done |
| 1015 | `house-plug` | `house-plug.tsx` | night; the plug shows white, the current fills it from the cord and the attic light flickers on; day | ✅ done |
| 1016 | `house-plus` | `house-plus.tsx` | Dusk comes down, the plus turns with a click and a chimney rises out of the roof, and then both the dark and the chimney go. | ✅ done |
| 1017 | `house-plus-center` | `house-plus-center.tsx` | The house fills in around a lit window with the plus in it, the plus turns with a click, and the house clears again. | ✅ done |
| 1018 | `house-wifi` | `house-wifi.tsx` | Dusk comes down over the house, the router sends its signal out in white, wave by wave, and then the dark lifts. | ✅ done |
| 1019 | `houses` | `houses.tsx` | Dusk comes down over both houses, the front door of one opens and a window of the other lights up, and then the dark lifts. | ✅ done |
| 1065 | `landmark` | `landmark.tsx` | floodlit: night comes down over the temple and the columns are lit white one after another from the floor up; day | ✅ done |
| 1160 | `list-music` | `list-music.tsx` | The note moves to the beat with its head inked in while the rows beside it go in and out like a level meter. | ✅ done |
| 1161 | `list-ordered` | `list-ordered.tsx` | The rows draw aside, 1 and 2 change places, that is wrong so they change back, and each row fires out again | ✅ done |
| 1162 | `list-plus` | `list-plus.tsx` | The plus swallows the middle row and the list closes up, then it whirls and shoots a fresh row out that pushes the others apart | ✅ done |
| 1163 | `list-restart` | `list-restart.tsx` | The round arrow races a turn backwards, the list is rewound bottom up and plays again from the top | ✅ done |
| 1164 | `list-sort-ascending` | `list-sort-ascending.tsx` | The longest row starts on top and changes places with each shorter one until it rests at the bottom. | ✅ done |
| 1165 | `list-sort-descending` | `list-sort-descending.tsx` | The longest row starts at the bottom and changes places with each shorter one until it rests on top. | ✅ done |
| 1166 | `list-start` | `list-start.tsx` | The last row slides into the arrow, travels up it and comes out through the arrowhead as the new first row. | ✅ done |
| 1167 | `list-todo` | `list-todo.tsx` | The box is pressed, fills and gets a white tick; its row is struck off, then the next task is written beside an empty box | ✅ done |
| 1168 | `list-tree` | `list-tree.tsx` | The root is pressed and the tree folds up into it, then trunk, branches and rows grow out again | ✅ done |
| 1169 | `list-video` | `list-video.tsx` | The play button fills in and a playhead runs along the top line from start to end, then the button empties. | ✅ done |
| 1170 | `list-x` | `list-x.tsx` | The X runs along the middle row and wipes it out, goes back to its place, and the line is written again. | ✅ done |
| 1171 | `list-x-corner` | `list-x-corner.tsx` | The X slams the last row off the list, the two above drop a place and a fresh one shoots in at the top | ✅ done |
| 1215 | `map-pin-plus` | `map-pin-plus.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards and the plus makes a quarter turn beside it, then the ink opens up again from the middle. | ✅ done |
| 1216 | `map-pin-plus-inside` | `map-pin-plus-inside.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards and the plus makes a quarter turn in white, then the ink opens up again from the middle. | ✅ done |
| 1217 | `map-pin-search` | `map-pin-search.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards while the magnifying glass circles, searching, then the ink opens up again from the middle. | ✅ done |
| 1218 | `map-pin-x` | `map-pin-x.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards and the place is crossed out beside it, then the ink opens up again from the middle. | ✅ done |
| 1219 | `map-pin-x-inside` | `map-pin-x-inside.tsx` | The pin is lifted off the map and set down again, fills with ink from the edge inwards and is crossed out in white, then the ink opens up again from the middle. | ✅ done |
| 1220 | `map-pinned` | `map-pinned.tsx` | The pin is lifted off the map and set down again on its spot, fills with ink from the edge inwards, then the ink opens up again from the middle. | ✅ done |
| 1221 | `map-plus` | `map-plus.tsx` | The map is folded shut along its creases, then snapped open again, and the plus springs out with the last panel. | ✅ done |
| 1251 | `message-circle-reply` | `message-circle-reply.tsx` | The arrow is drawn back towards its bend, shoots out the way it points and eases home. | ✅ done |
| 1252 | `message-circle-text` | `message-circle-text.tsx` | The three lines run back to their first letters and a cursor writes them out again, line after line. | ✅ done |
| 1253 | `message-circle-x` | `message-circle-x.tsx` | Ink closes in until the bubble is solid and at once the X is struck across it in white; then it opens up again. | ✅ done |
| 1254 | `message-square` | `message-square.tsx` | The bubble pops up and a voice runs through it as four bars rising and falling, then dies away. | ✅ done |
| 1255 | `message-square-check` | `message-square-check.tsx` | The tick is flicked in, a second tick joins it and the bubble turns solid round both: read. | ✅ done |
| 1256 | `message-square-code` | `message-square-code.tsx` | A slash is struck between the brackets and drives them apart, making the full sign for code, then runs out as they close again. | ✅ done |
| 1257 | `message-square-dashed` | `message-square-dashed.tsx` | Two lines are written and the dashes join up round the bubble, gap after gap, then open again the same way. | ✅ done |
| 1258 | `message-square-diff` | `message-square-diff.tsx` | The plus and minus move aside and a line is added and removed next to them, then they come back together. | ✅ done |
| 1259 | `message-square-dot` | `message-square-dot.tsx` | The dot is pressed in and comes back solid, two lines of the message run out of it and back in, and it opens again. | ✅ done |
| 1260 | `message-square-exclamation-point` | `message-square-exclamation-point.tsx` | Ink closes in until the bubble is solid and at once the exclamation mark shoots down it in white; then it opens up again. | ✅ done |
| 1261 | `message-square-heart` | `message-square-heart.tsx` | The heart is pressed like a button, springs up filled solid, beats once more and clears from its middle. | ✅ done |
| 1262 | `message-square-lock` | `message-square-lock.tsx` | The lock opens and the message can be read, then it snaps shut and the words turn into dots that draw in. | ✅ done |
| 1263 | `message-square-more` | `message-square-more.tsx` | The three dots hop one after another while the message is typed, three lines of text are written out, and they run back into the dots. | ✅ done |
| 1264 | `message-square-off` | `message-square-off.tsx` | The slash draws back, the bubble closes and two lines are written; then the slash comes down and wipes them away. | ✅ done |
| 1265 | `message-square-plus` | `message-square-plus.tsx` | The plus draws in, the bubble makes room for a second one beside it, and everything eases back. | ✅ done |
| 1266 | `message-square-quote` | `message-square-quote.tsx` | The quote marks open and close round two lines of text and come back together. | ✅ done |
| 1267 | `message-square-reply` | `message-square-reply.tsx` | The arrow is drawn back towards its bend, shoots out the way it points and eases home. | ✅ done |
| 1268 | `message-square-share` | `message-square-share.tsx` | The arrow is drawn back into the bubble, shoots out through the open corner, and glides to its place. | ✅ done |
| 1269 | `message-square-text` | `message-square-text.tsx` | The three lines run back to their first letters and a cursor writes them out again, line after line. | ✅ done |
| 1270 | `message-square-x` | `message-square-x.tsx` | Ink closes in until the bubble is solid and at once the X is struck across it in white; then it opens up again. | ✅ done |
| 1271 | `messages-circle` | `messages-circle.tsx` | The second bubble ducks away while the first one writes two lines of text, then pops back up in front with the reply. | ✅ done |
| 1272 | `messages-square` | `messages-square.tsx` | One bubble says two lines of text, the other comes back up beside it with the reply, and the text runs out. | ✅ done |
| 1300 | `monitor-pc` | `monitor-pc.tsx` | The power button is pressed, the drives start up, and the screen comes on with two lines of text and goes out again. | ✅ done |
| 1301 | `monitor-play` | `monitor-play.tsx` | The play button is pressed and turns solid, light runs across the screen from left to right like the bar of a video, then leaves at the right. | ✅ done |
| 1302 | `monitor-smartphone` | `monitor-smartphone.tsx` | A page of text comes up on the monitor and is swiped across into the phone, where it stays for a beat. | ✅ done |
| 1303 | `monitor-speaker` | `monitor-speaker.tsx` | The woofer thumps on the beat with the tweeter in between, and the equaliser on the screen moves in time. | ✅ done |
| 1304 | `monitor-stop` | `monitor-stop.tsx` | Ink closes in until the screen is solid with a white stop square, the square is pressed, and the screen opens again. | ✅ done |
| 1305 | `monitor-up` | `monitor-up.tsx` | The arrow crouches and pushes up, and light rises behind it until the whole screen is lit, then goes out through the top. | ✅ done |
| 1306 | `monitor-x` | `monitor-x.tsx` | The X is drawn back and struck across the screen in two big strokes, then eases back to its size. | ✅ done |
| 1347 | `network` | `network.tsx` | The top node fills up and sends its ink down the wires, which fills the two nodes below and then drains away. | ✅ done |
| 1574 | `route` | `route.tsx` | The road is wound in to the start and runs out again round both bends, and the destination fills as it arrives. | ✅ done |
| 1575 | `route-arrow-right` | `route-arrow-right.tsx` | the arrow is wound back along the whole route to the start, then races through both bends to the end, unrolling the road | ✅ done |
| 1576 | `route-off` | `route-off.tsx` | The road closes up, winds in to the start and runs out again, but the slash strikes and the gaps open along it. | ✅ done |
| 1577 | `router` | `router.tsx` | Data fills the box from left to right, then leaves through the aerial as the two waves spread out one after the other. | ✅ done |
| 1614 | `school` | `school.tsx` | Night comes up over the school, its round window and door light up, and day returns. | ✅ done |
| 1619 | `screen-share` | `screen-share.tsx` | The arrow is drawn back into the screen, shoots out through the open corner and glides home. | ✅ done |
| 1620 | `screen-share-off` | `screen-share-off.tsx` | The x opens into an arrow that is drawn into the screen and shoots out, and there it folds back into an x. | ✅ done |
| 1899 | `store` | `store.tsx` | The shutter comes down over the door and runs up again as the awning is let down in stripes, which are then wound up. | ✅ done |
| 2036 | `tv` | `tv.tsx` | The aerial spreads, a line of light opens to a lit screen, folds back to the line and goes out. | ✅ done |
| 2037 | `tv-minimal` | `tv-minimal.tsx` | A line of light opens to a lit screen, folds back to the line and goes out. | ✅ done |
| 2038 | `tv-minimal-play` | `tv-minimal-play.tsx` | The play button is pressed solid, then light runs across the screen and leaves. | ✅ done |
| 2048 | `university` | `university.tsx` | It gets dark over the building, the windows, the round window and the door light up floor by floor, and day comes back. | ✅ done |
| 2121 | `warehouse` | `warehouse.tsx` | The shutter runs up, a truck comes forward and lights its headlights, and the shutter runs down again. | ✅ done |
| 2122 | `warehouse-waves` | `warehouse-waves.tsx` | The waves roll and the water rises solid until the walls and the door of the warehouse stand in it, and then it sinks away again. | ✅ done |
| 2155 | `workflow` | `workflow.tsx` | the first step is ticked off, the job runs down the line, pushes into the second step and it gets its tick too | ✅ done |

Improved in this batch (their rows above are updated): `hand-truck`, `handbag`, `hands-folded`, `handshake`, `heart-crack`, `heart-handshake`, `heart-minus`, `heart-off`, `heart-plus`, `heart-pulse`, `heart-x`, `hospital`, `house`, `house-arrow-left`, `house-arrow-right`, `house-cog`, `image`, `keyboard`, `keyboard-off`, `laptop`, `laptop-minimal`, `laptop-minimal-check`, `layer-arrow-down`, `layer-arrow-up`, `layers`, `layers-2`, `layers-arrow-down`, `layers-arrow-up`, `layout-arrow-down`, `layout-arrow-right`, `layout-freeform`, `layout-grid`, `letter-a`, `letter-b`, `letter-c`, `letter-d`, `letter-e`, `letter-f`, `letter-g`, `letter-h`, `letter-i`, `letter-k`, `letter-l`, `letter-m`, `letter-o`, `letter-p`, `letter-r`, `letter-t`, `letter-u`, `letter-v`, `letter-w`, `letter-x`, `letter-y`, `line-height`, `line-squiggle`, `list-check`, `list-end`.

## Batch 42 — by family (wave 10) (2177 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 413 | `chevrons-down-up-offset` | `chevrons-down-up-offset.tsx` | fold away in two columns: each chevron backs off, two text lines unroll in front of it, both drive on and press them flat | ✅ done |
| 420 | `chevrons-left-right-ellipsis` | `chevrons-left-right-ellipsis.tsx` | the chevrons squeeze the dots until they stand on end, spring apart and each dot unrolls into a line of text | ✅ done |
| 423 | `chevrons-right-left-offset` | `chevrons-right-left-offset.tsx` | fold away in two rows: each chevron backs off, two text lines run out, both drive on and squeeze them away | ✅ done |
| 650 | `database-x` | `database-x.tsx` | The X is slammed against a full drum, and the jolt knocks everything out through the top. | ✅ done |
| 651 | `database-zap` | `database-zap.tsx` | The bolt draws back and strikes again in its corner, and the charge climbs the drum until it is full, then runs out. | ✅ done |
| 656 | `diagram-flow-horizontal` | `diagram-flow-horizontal.tsx` | The first box fills up and sends a ball down each branch, and both boxes at the end fill up as it reaches them, then clear. | ✅ done |
| 657 | `diagram-flow-vertical` | `diagram-flow-vertical.tsx` | water: the top tank fills, drains through swelling pipes, and both lower tanks fill to the brim and are let out | ✅ done |
| 658 | `diagram-sankey` | `diagram-sankey.tsx` | solid streams pour in from the left, split, join and run dry to the right | ✅ done |
| 663 | `diamond-plus` | `diamond-plus.tsx` | The plus is pressed in, then its arms shoot out and push ink to the outline until the diamond is solid round a white plus, and the ink clears. | ✅ done |
| 664 | `dice-1` | `dice-1.tsx` | The die tumbles once right over, comes to rest, and its single pip swells up big. | ✅ done |
| 665 | `dice-2` | `dice-2.tsx` | The die tumbles once right over, comes to rest, and its two pips swell one after another, counted out. | ✅ done |
| 666 | `dice-3` | `dice-3.tsx` | The die tumbles once right over, comes to rest, and its three pips swell one after another, counted out. | ✅ done |
| 667 | `dice-4` | `dice-4.tsx` | The die tumbles once right over, comes to rest, and its four pips swell one after another, counted out. | ✅ done |
| 668 | `dice-5` | `dice-5.tsx` | The die tumbles once right over, comes to rest, and its five pips swell one after another, counted out. | ✅ done |
| 669 | `dice-6` | `dice-6.tsx` | The die tumbles once right over, comes to rest, and its six pips swell one after another, counted out. | ✅ done |
| 670 | `dices` | `dices.tsx` | Both dice tumble once right over, the back one a beat behind, then the pair closes in solid with light pips and opens up again. | ✅ done |
| 988 | `heart` | `heart.tsx` | The heart fills up, beats twice, and opens again from the middle. | ✅ done |
| 1024 | `id-card-lanyard` | `id-card-lanyard.tsx` | The strap is pulled out of its slot and clicks back in, and on the click the photo turns into a solid avatar, then opens up. | ✅ done |
| 1144 | `link-horizontal-off` | `link-horizontal-off.tsx` | The slash draws back and the halves close into one link; then the slash is struck through it and they ease apart again. | ✅ done |
| 1145 | `link-interlocked` | `link-interlocked.tsx` | The two links slip deep into each other, sit tight for a moment and ease back. | ✅ done |
| 1146 | `link-off` | `link-off.tsx` | The slash draws back and the halves close into one link; then the slash is struck through it and they ease apart again. | ✅ done |
| 1232 | `maximize` | `maximize.tsx` | A small window opens in the middle and grows to fill the frame, then its sides draw back into the four corners. | ✅ done |
| 1233 | `maximize-2` | `maximize-2.tsx` | The two arrows join tail to tail and stretch the line out to the corners, then it lets go in the middle. | ✅ done |
| 1278 | `mic-vocal` | `mic-vocal.tsx` | Two sound waves run up to the microphone and fill its head in two steps, then the level sinks back. | ✅ done |
| 1279 | `microchip` | `microchip.tsx` | Data comes in through the pins on the left, the chip lights up solid, and it goes out through the pins on the right. | ✅ done |
| 1280 | `microscope` | `microscope.tsx` | The view down the tube opens up over everything with one cell in it, the cell divides in two, and the view closes back down to the slide. | ✅ done |
| 1281 | `microwave` | `microwave.tsx` | The light comes on, heat rises in the window as the bar counts down, and then the window clears. | ✅ done |
| 1286 | `minimize` | `minimize.tsx` | The four corners step back, close in together on the middle, hold, and glide home. | ✅ done |
| 1287 | `minimize-2` | `minimize-2.tsx` | The two arrows close in on the middle and pull their tails in after them, then stretch out again. | ✅ done |
| 1328 | `move` | `move.tsx` | The crossing point is taken round to the right, up, left and down, and back to the middle, while every arrow keeps its direction. | ✅ done |
| 1329 | `move-3d` | `move-3d.tsx` | The three axes are reeled in to their corner and shoot out again one after another, and the solid arrowheads open out slowly. | ✅ done |
| 1330 | `move-diagonal` | `move-diagonal.tsx` | The two arrowheads are pulled in close, then shoot apart to opposite corners, turning solid on the way, and open out again. | ✅ done |
| 1331 | `move-diagonal-2` | `move-diagonal-2.tsx` | The two arrowheads are pulled in close, then shoot apart to opposite corners, turning solid on the way, and open out again. | ✅ done |
| 1332 | `move-down` | `move-down.tsx` | The arrowhead draws back to the tail, turns solid and shoots to the bottom, then opens out again slowly. | ✅ done |
| 1333 | `move-down-left` | `move-down-left.tsx` | The arrowhead draws back to the tail, turns solid and shoots to the lower left corner, then opens out again slowly. | ✅ done |
| 1334 | `move-down-right` | `move-down-right.tsx` | The arrowhead draws back to the tail, turns solid and shoots to the lower right corner, then opens out again slowly. | ✅ done |
| 1335 | `move-horizontal` | `move-horizontal.tsx` | The two arrowheads draw together, turn solid and shoot apart to both sides, then open out again slowly. | ✅ done |
| 1336 | `move-left` | `move-left.tsx` | The arrowhead draws back to the tail, turns solid and shoots to the left, then opens out again slowly. | ✅ done |
| 1337 | `move-right` | `move-right.tsx` | The arrowhead draws back to the tail, turns solid and shoots to the right, then opens out again slowly. | ✅ done |
| 1338 | `move-up` | `move-up.tsx` | The arrowhead draws back to the tail, turns solid and shoots to the top, then opens out again slowly. | ✅ done |
| 1339 | `move-up-left` | `move-up-left.tsx` | The arrowhead draws back to the tail, turns solid and shoots to the upper left corner, then opens out again slowly. | ✅ done |
| 1340 | `move-up-right` | `move-up-right.tsx` | The arrowhead draws back to the tail, turns solid and shoots to the upper right corner, then opens out again slowly. | ✅ done |
| 1341 | `move-vertical` | `move-vertical.tsx` | The two arrowheads draw together, turn solid and shoot apart up and down, then open out again slowly. | ✅ done |
| 1346 | `nepali-rupee` | `nepali-rupee.tsx` | The sign is written again in one bold sweep, its tail sweeps round and the bar is drawn across the top, and then the ink settles to its normal weight. | ✅ done |
| 1350 | `nigerian-naira` | `nigerian-naira.tsx` | The N is written again in one bold sweep, its two bars strike through it from left to right, and then the ink settles to its normal weight. | ✅ done |
| 1352 | `notebook` | `notebook.tsx` | The elastic band is pulled out like a bowstring and let go, and slaps back onto the cover, thick for a moment. | ✅ done |
| 1353 | `notebook-dot` | `notebook-dot.tsx` | The ribbon is rolled up into the dot, which closes solid and swells, then lets the ribbon down and opens again. | ✅ done |
| 1354 | `notebook-pen` | `notebook-pen.tsx` | The pen writes one line of handwriting on the page, and the ink dries off as the pen goes back to its place. | ✅ done |
| 1355 | `notebook-tabs` | `notebook-tabs.tsx` | A solid marker slides out at the first tab, steps down through all four and slides back in. | ✅ done |
| 1356 | `notebook-text` | `notebook-text.tsx` | The page is wiped and a text cursor waits at the top, then three bold lines are written one after another and settle to their normal weight. | ✅ done |
| 1357 | `notepad-text` | `notepad-text.tsx` | Next page: the top sheet is ripped off along the rings from its corner and drops away with its text; the clean page under it is written on again. | ✅ done |
| 1358 | `notepad-text-dashed` | `notepad-text-dashed.tsx` | The dashes join up into a whole page and a big check mark is drawn on it, then it all runs back into the draft. | ✅ done |
| 1412 | `paperclip` | `paperclip.tsx` | The wire is unwound down to its inner loop and bent back into a paperclip, bold, in two firm pulls. | ✅ done |
| 1424 | `pen-tool` | `pen-tool.tsx` | The pen sets an anchor point, swings across drawing a curve with its nib, and sets the second anchor before returning to its place. | ✅ done |
| 1425 | `pencil` | `pencil.tsx` | The pencil is picked up and writes a bold line of handwriting from left to right, tipping upright as it goes, then swings home as the line runs out. | ✅ done |
| 1426 | `pencil-line` | `pencil-line.tsx` | The pencil goes to the start of the line, the line runs back into its point, and it is ruled again in one stroke. | ✅ done |
| 1427 | `pencil-off` | `pencil-off.tsx` | The slash pulls out and the pencil starts to write a bold line, but half way the slash strikes back, the line is gone and the pencil drops to its place. | ✅ done |
| 1428 | `pencil-ruler` | `pencil-ruler.tsx` | The ruler is whole and blank; the pencil hops down its edge striking in the marks one to four, then lies back across it | ✅ done |
| 1429 | `pencil-sparkles` | `pencil-sparkles.tsx` | The sparkles go out as the pencil writes a line of handwriting, then open again one by one behind it. | ✅ done |
| 1430 | `pentagon` | `pentagon.tsx` | The space inside turns by one side as it closes, holds solid, and turns open again. | ✅ done |
| 1448 | `philippine-peso` | `philippine-peso.tsx` | The P is written again in one bold sweep, up the stem and round the bowl, and the two bars strike across it one after the other. | ✅ done |
| 1467 | `pill-bottle` | `pill-bottle.tsx` | The cap swings open, a capsule hops out, turns over and drops back in, and the cap closes on it. | ✅ done |
| 1470 | `pipette` | `pipette.tsx` | The bulb is squeezed and let go, ink is sucked up the glass, a second squeeze sends it down and one fat drop swells at the tip and falls | ✅ done |
| 1479 | `playing-card` | `playing-card.tsx` | The pip lights up solid and parts in two, the pair holds, and they slide back into one that opens up again. | ✅ done |
| 1480 | `playing-cards` | `playing-cards.tsx` | The card behind is squared up under the front one, whose pip lights up solid, and the two are fanned out again. | ✅ done |
| 1481 | `playing-cards-fan` | `playing-cards-fan.tsx` | The two cards behind are squared up under the front one, then fanned out again one after the other. | ✅ done |
| 1492 | `pound-sterling` | `pound-sterling.tsx` | The sign is written again in one bold sweep, along the base, up the stem and round the hook, and the bar strikes across it. | ✅ done |
| 1516 | `rainbow` | `rainbow.tsx` | The bands run off on the right one after another, and a fresh one rises on the left behind each. | ✅ done |
| 1551 | `repeat-off` | `repeat-off.tsx` | The slash is pulled back and the arrows chase each other round, until the slash strikes and the gaps open along it. | ✅ done |
| 1565 | `rotate-3d` | `rotate-3d.tsx` | The arrow draws back, then races once round the flat orbit while the upright ring turns with it about its own axis. | ✅ done |
| 1566 | `rotate-ccw` | `rotate-ccw.tsx` | The arrow winds back and gathers its tail in, then whirls once round anticlockwise, drawing the ring behind it until it is whole again. | ✅ done |
| 1567 | `rotate-ccw-clock` | `rotate-ccw-clock.tsx` | The arrow winds back and whirls once round anticlockwise, and the long hand runs once round the dial with it. | ✅ done |
| 1568 | `rotate-ccw-key` | `rotate-ccw-key.tsx` | The arrow whirls once round anticlockwise while the key gives a quarter turn and turns back upright. | ✅ done |
| 1569 | `rotate-ccw-square` | `rotate-ccw-square.tsx` | The arrow runs once anticlockwise all the way round the square, with the line following it like a belt. | ✅ done |
| 1570 | `rotate-cw` | `rotate-cw.tsx` | The arrow winds back and gathers its tail in, then whirls once round clockwise, drawing the ring behind it until it is whole again. | ✅ done |
| 1571 | `rotate-cw-clock` | `rotate-cw-clock.tsx` | The arrow winds back and whirls once round clockwise, and the long hand runs once round the dial with it. | ✅ done |
| 1572 | `rotate-cw-fading-clock` | `rotate-cw-fading-clock.tsx` | The dashed ring winds back and whirls once round clockwise, and the long hand runs once round the dial with it. | ✅ done |
| 1573 | `rotate-cw-square` | `rotate-cw-square.tsx` | The arrow runs once clockwise all the way round the square, with the line following it like a belt. | ✅ done |
| 1587 | `russian-ruble` | `russian-ruble.tsx` | The sign is written again in one bold sweep, the short bar strikes across it, and it slims back down. | ✅ done |
| 1593 | `saudi-riyal` | `saudi-riyal.tsx` | The sign is written again in bold strokes, the two bars strike across it, and it slims back down. | ✅ done |
| 1594 | `save` | `save.tsx` | The shutter slides open, ink rises in the disk until it is full, and as the shutter closes the ink runs out again. | ✅ done |
| 1595 | `save-all` | `save-all.tsx` | Ink rises in the disk at the back and then in the one in front, and runs out of both again. | ✅ done |
| 1596 | `save-check` | `save-check.tsx` | The shutter slides open, ink rises until the disk is full, and the tick is flicked out before the ink runs out again. | ✅ done |
| 1597 | `save-off` | `save-off.tsx` | The slash is pulled back and ink rises until the disk is full, but the slash strikes again and the ink runs out. | ✅ done |
| 1598 | `save-pen` | `save-pen.tsx` | Ink rises in the disk while the pen writes on its label with short strokes and returns to its corner. | ✅ done |
| 1599 | `save-plus` | `save-plus.tsx` | The plus is pressed in and springs back as ink rises in the disk, and then the ink runs out again. | ✅ done |
| 1635 | `send-to-back` | `send-to-back.tsx` | The middle card turns solid, is slapped on top, pulled off the pile and pushed back in underneath, knocking the others apart | ✅ done |
| 1638 | `server` | `server.tsx` | Handling a request: the top rack lights up from the left and the lower one from the right, a white load light runs across each of them and back, and they go quiet again the way the request was going. | ✅ done |
| 1639 | `server-cog` | `server-cog.tsx` | Cranked up: the turning cog drives the power along the top rack one way and the bottom rack the other way; they run solid with lights blinking, and the next turn runs it out. | ✅ done |
| 1640 | `server-crash` | `server-crash.tsx` | Down: the racks are running lit while the bolt draws itself up; it strikes down through them, they jolt, and the power runs out of both racks from the top until they are dark. | ✅ done |
| 1641 | `server-nas` | `server-nas.tsx` | Reading from storage: the box lights up from the left with its drives shining white, the three drives lift in their bays one after another, and the light runs out at the other side. | ✅ done |
| 1642 | `server-off` | `server-off.tsx` | Shut down: the slash pulls out, the cut racks close up and light up with their load lights running; then the slash strikes through them and the ink parts from the cut and drains away to both sides. | ✅ done |
| 1643 | `server-plus` | `server-plus.tsx` | More capacity: the plus is lifted and pressed in, and from it the racks light up until both are solid, with their load lights running; then the light gathers back into the plus. | ✅ done |
| 1649 | `sheet` | `sheet.tsx` | Selecting a range: one cell is picked, the selection is dragged out along its row and down over all six cells, stays for a beat and is let go again from the top. | ✅ done |
| 1683 | `shrink` | `shrink.tsx` | The four arrows close in on the middle and pull their tails in after them, then stretch out again. | ✅ done |
| 1692 | `signal-zero` | `signal-zero.tsx` | No signal: the dot swells and a search runs out along the baseline, leaving a small dot in every place where a bar should be; no bar comes up, and they go out again from the far end. | ✅ done |
| 1706 | `smartphone` | `smartphone.tsx` | The home mark is swiped up the screen as a handle, uncovering four app tiles, then slides back down over them. | ✅ done |
| 1707 | `smartphone-charging` | `smartphone-charging.tsx` | Charging: the charge rises up the screen like water, the bolt turning white where it is under it, until the phone is full to the top; it holds for a beat and sinks away again. | ✅ done |
| 1708 | `smartphone-nfc` | `smartphone-nfc.tsx` | Contactless: the waves close up one after another towards the phone, which fills solid from the side they came in; after a beat the phone opens up again and sends the waves out, from near to far. | ✅ done |
| 1709 | `smartphone-user-round` | `smartphone-user-round.tsx` | The person turns into a solid avatar and a tick is written on the screen, then the tick runs off and the avatar opens up again. | ✅ done |
| 1711 | `snowflake` | `snowflake.tsx` | Crystallising: the small branches fold into the arms and the arms draw in to the hexagon in the middle; then the flake freezes again from the centre, the arms shooting out and the branches opening on them. | ✅ done |
| 1717 | `spade` | `spade.tsx` | A strong suit: ink closes in from the rim until the spade is solid, as on the card, it is held for a beat and opens up again from the middle. | ✅ done |
| 1720 | `speaker` | `speaker.tsx` | Playing: the woofer punches twice on the beat, its ring swelling thick and easing back, and each beat sends a sound wave out of both sides that thins out as it goes; the tweeter ticks in between. | ✅ done |
| 1730 | `spray-can` | `spray-can.tsx` | Spraying: the cap is pressed and the paint comes out of the nozzle in two bursts, the drops fanning out as they fly; the cap comes up and the last drops hang in the air. | ✅ done |
| 1889 | `stethoscope` | `stethoscope.tsx` | The chest piece closes into a heart that beats once, and it closes back into the ring. | ✅ done |
| 1912 | `sun` | `sun.tsx` | The rays draw into the disc, which swells up solid, then they shoot out again one after another round the clock and the disc opens. | ✅ done |
| 1913 | `sun-dim` | `sun-dim.tsx` | The dots grow into full rays one after another as the sun fills with light, then all sink back to dots and the light goes down. | ✅ done |
| 1914 | `sun-medium` | `sun-medium.tsx` | The rays draw into the disc, which swells up solid, then the light comes up in two steps, the four straight rays first and the four between them after, and the disc opens. | ✅ done |
| 1915 | `sun-moon` | `sun-moon.tsx` | The rays and the sun draw in as the moon fills with light, it shines alone for a moment, and the sun comes back out round it. | ✅ done |
| 1916 | `sun-snow` | `sun-snow.tsx` | Summer and winter take turns: the frost melts into a whole sun, ice shoots out into a whole snowflake, then half each | ✅ done |
| 1917 | `sunrise` | `sunrise.tsx` | The sun dips below the horizon with the arrow, then rises again carrying the arrow up, and its rays shoot out. | ✅ done |
| 1918 | `sunset` | `sunset.tsx` | The sun draws in its rays and sinks slowly behind the horizon with the arrow, then after a moment of dusk it is traced again with its rays. | ✅ done |
| 1921 | `swiss-franc` | `swiss-franc.tsx` | The F is written again in one bold sweep, its two bars strike across it, and the ink settles to its normal weight. | ✅ done |
| 1925 | `syringe` | `syringe.tsx` | The plunger is drawn back and the barrel fills, then one steady push empties it and the plunger eases back. | ✅ done |
| 1926 | `table` | `table.tsx` | The grid is picked out from its first cell to the whole table, solid with white lines, and the selection clears towards the corner. | ✅ done |
| 1927 | `table-2` | `table-2.tsx` | The column head lights up, then the row head, and both run into the table and meet in the one cell they share, which stays lit as the selected one before it clears. | ✅ done |
| 1928 | `table-cells-merge` | `table-cells-merge.tsx` | Two cells are picked one after the other and shut into one wide solid cell, which draws in to the middle and leaves the row clear. | ✅ done |
| 1929 | `table-cells-split` | `table-cells-split.tsx` | The divider is drawn up out of the solid cell and comes down through it, and each half draws back to its own wall. | ✅ done |
| 1930 | `table-columns-split` | `table-columns-split.tsx` | scissors snip down the dashed line between the halves, eating the dashes, which come back as the cut | ✅ done |
| 1931 | `table-of-contents` | `table-of-contents.tsx` | A highlight runs in over the first entry, moves down to the second and the last, and runs out along the line to its page number. | ✅ done |
| 1932 | `table-properties` | `table-properties.tsx` | Ink runs along the rows one after another, from each name across the line into its value; the line stands in white between them, and the ink runs on out. | ✅ done |
| 1933 | `table-rows-split` | `table-rows-split.tsx` | same as table-columns-split, the scissors cut across between the rows | ✅ done |
| 1935 | `tablet` | `tablet.tsx` | The home mark widens into a handle and is swiped up the screen, uncovering six app tiles, then comes back down over them. | ✅ done |
| 1936 | `tablet-smartphone` | `tablet-smartphone.tsx` | play is pressed on the phone and the film is thrown onto the tablet, where it plays with a running bar | ✅ done |
| 1937 | `tablets` | `tablets.tsx` | Half of each tablet takes on colour, the two turn half a turn against each other, and the colour runs back into the score line. | ✅ done |
| 1954 | `test-tube` | `test-tube.tsx` | Dark liquid wells up past the line, fizzes with a few bubbles and sinks back. | ✅ done |
| 1955 | `test-tube-diagonal` | `test-tube-diagonal.tsx` | Dark liquid wells up past the line, fizzes with a few bubbles and sinks back. | ✅ done |
| 1956 | `test-tubes` | `test-tubes.tsx` | The level sinks in the left tube as the right one fills, then the two even out. | ✅ done |
| 1972 | `thermometer` | `thermometer.tsx` | The mercury climbs to the top in three steps and sinks back. | ✅ done |
| 1973 | `thermometer-snowflake` | `thermometer-snowflake.tsx` | Thaws while the mercury climbs, then the ice shoots back out and the shivering thermometer falls a third at a time | ✅ done |
| 1974 | `thermometer-sun` | `thermometer-sun.tsx` | The mercury climbs in three steps, the sun's rays reaching out with each one, and sinks back. | ✅ done |
| 1999 | `tornado` | `tornado.tsx` | A twist runs down the funnel, each layer swinging later and wider than the one above. | ✅ done |
| 2022 | `trending-down` | `trending-down.tsx` | The arrowhead folds in and the line runs back to its last peak, falls again to a new low and the arrowhead opens. | ✅ done |
| 2023 | `trending-up` | `trending-up.tsx` | The arrowhead folds in and the line runs back to its dip, climbs again to a new high and the arrowhead opens. | ✅ done |
| 2024 | `trending-up-down` | `trending-up-down.tsx` | Both arrowheads fold in and the lines run back, then one climbs and the other falls and both arrowheads open. | ✅ done |
| 2033 | `turkish-lira` | `turkish-lira.tsx` | The sign is written again in one bold sweep and its bars strike across. | ✅ done |
| 2041 | `umbrella` | `umbrella.tsx` | The canopy folds down, is pushed open again and its ribs run down and back. | ✅ done |
| 2042 | `umbrella-off` | `umbrella-off.tsx` | The slash pulls out, the umbrella folds and opens, then the slash strikes and the cloth parts. | ✅ done |
| 2044 | `undo` | `undo.tsx` | The arrow is drawn back, leaps out past its place and eases home. | ✅ done |
| 2045 | `undo-2` | `undo-2.tsx` | The arrow is drawn back, leaps out past its place and eases home. | ✅ done |
| 2046 | `undo-dot` | `undo-dot.tsx` | The arrow is drawn back, leaps out past its place and eases home while the dot swells. | ✅ done |
| 2105 | `virus` | `virus.tsx` | The virus turns a quarter round while the specks inside divide into seven and join up again. | ✅ done |
| 2106 | `virus-off` | `virus-off.tsx` | The virus turns and starts to multiply until the slash is drawn across it, and its specks join up again. | ✅ done |
| 2107 | `voicemail` | `voicemail.tsx` | The left reel fills with tape, which runs along the line onto the right one and empties again. | ✅ done |
| 2109 | `volume` | `volume.tsx` | A single small sound wave comes out of the speaker and dies away close to it, twice. | ✅ done |
| 2110 | `volume-1` | `volume-1.tsx` | A new sound wave comes out of the speaker and takes the place of the last one, which travels on and dies away, twice. | ✅ done |
| 2111 | `volume-2` | `volume-2.tsx` | A new sound wave comes out of the speaker and pushes the whole train of waves one place further out, twice. | ✅ done |
| 2112 | `volume-off` | `volume-off.tsx` | The slash pulls back and the speaker plays one beat, then the slash is drawn across it again. | ✅ done |
| 2113 | `volume-x` | `volume-x.tsx` | The cross is lifted off, a sound wave comes out, and the cross is struck through it as it thins away. | ✅ done |
| 2115 | `wallet` | `wallet.tsx` | A banknote slides up out of the wallet and back in, and the flap is pressed shut. | ✅ done |
| 2116 | `wallet-cards` | `wallet-cards.tsx` | tap to pay: a solid card is pushed up out of the pocket, sends its contactless waves twice and slides back | ✅ done |
| 2117 | `wallet-minimal` | `wallet-minimal.tsx` | A bank card slides up out of the wallet and back in, and the clasp is pressed shut. | ✅ done |
| 2119 | `wand` | `wand.tsx` | The rays are drawn in as the wand swings back, it whips down, and a solid star bursts at the tip and throws the rays out all round. | ✅ done |
| 2120 | `wand-sparkles` | `wand-sparkles.tsx` | The sparkles are drawn into the tip of the wand as it swings back, the tip turns solid, and one flick sends them out to their places as big solid stars that settle to thin lines. | ✅ done |
| 2125 | `waves-arrow-down` | `waves-arrow-down.tsx` | The arrow draws back and comes down, and the rolling water is pushed down under it. | ✅ done |
| 2126 | `waves-arrow-up` | `waves-arrow-up.tsx` | The arrow draws back and rises, and the rolling water comes up under it. | ✅ done |
| 2127 | `waves-horizontal` | `waves-horizontal.tsx` | The three waves roll on by one crest, each a little behind the one above. | ✅ done |
| 2128 | `waves-ladder` | `waves-ladder.tsx` | The water rolls by while the two rungs take the weight of a step, one after the other. | ✅ done |
| 2129 | `waves-vertical` | `waves-vertical.tsx` | The three wisps of heat rise by one bend, each a little behind the one beside it. | ✅ done |
| 2141 | `wifi` | `wifi.tsx` | The dot beats and a signal goes out through the waves: one after another they narrow to the middle and open out wide. | ✅ done |
| 2142 | `wifi-cog` | `wifi-cog.tsx` | The cog turns two notches as a signal goes out through the waves one after another. | ✅ done |
| 2143 | `wifi-high` | `wifi-high.tsx` | The dot beats and a signal goes out through its two waves, which narrow and open out wide one after the other. | ✅ done |
| 2144 | `wifi-lock` | `wifi-lock.tsx` | The shackle clicks shut and a signal goes out through the waves while the lock is solid. | ✅ done |
| 2145 | `wifi-low` | `wifi-low.tsx` | The dot beats and its one wave narrows and opens out wide. | ✅ done |
| 2146 | `wifi-off` | `wifi-off.tsx` | The slash pulls out, a signal goes out through the waves, and the slash is drawn across them again. | ✅ done |
| 2147 | `wifi-pen` | `wifi-pen.tsx` | The pen makes three small strokes, and with each one the next wave opens out. | ✅ done |
| 2148 | `wifi-sync` | `wifi-sync.tsx` | The two arrows chase each other round as a signal goes out through the waves. | ✅ done |
| 2149 | `wifi-zero` | `wifi-zero.tsx` | The dot beats and sends up one short wave, which finds nothing and shrinks away. | ✅ done |
| 2150 | `wind` | `wind.tsx` | A gust runs down each stream of air and into its curl, the middle one first. | ✅ done |
| 2151 | `wind-arrow-down` | `wind-arrow-down.tsx` | The arrow draws back and comes down as a gust runs through both streams of air. | ✅ done |
| 2152 | `wind-arrow-up` | `wind-arrow-up.tsx` | The arrow ducks and shoots up as a gust runs through both streams of air. | ✅ done |

Improved in this batch (their rows above are updated): `message-circle`, `message-circle-check`, `message-circle-code`, `message-circle-dashed`, `message-circle-dashed-check`, `message-circle-exclamation-point`, `message-circle-heart`, `message-circle-more`, `message-circle-off`, `message-circle-plus`, `message-circle-question-mark`, `message-square-code`, `folder-symlink`, `monitor`, `monitor-activity`, `monitor-dot`, `monitor-down`, `monitor-off`, `monitor-pause`, `mouse`, `mouse-left`, `mouse-off`, `mouse-pointer`, `mouse-pointer-2`, `mouse-pointer-2-off`, `mouse-pointer-ban`, `mouse-right`, `nfc`, `package`, `package-2`, `package-arrow-bend-up-left`, `package-check`, `package-minus`, `package-open`, `package-pen`, `package-plus`, `package-question-mark`, `package-search`, `package-x`, `panel-bottom`, `panel-bottom-close`, `panel-bottom-dashed`, `panel-bottom-open`, `panel-left`, `panel-left-close`, `panel-left-dashed`, `panel-left-open`, `panel-left-right-dashed`, `panel-right`, `panel-right-close`, `panel-right-dashed`, `panel-right-open`, `list-indent-decrease`, `list-indent-increase`, `lock`, `lock-keyhole`, `lock-keyhole-open`, `lock-open`, `log-in`, `log-out`, `luggage`, `mail`, `mail-badge`, `mail-check`, `mail-exclamation-point`, `mail-minus`, `mail-plus`, `mail-search`, `mail-x`, `mailbox`, `mails`, `map-pin`, `map-pin-check`, `map-pin-check-inside`, `map-pin-house`, `map-pin-minus-inside`, `margin`, `margin-bottom`, `margin-horizontal`, `margin-left`, `margin-right`, `margin-top`, `margin-vertical`, `letter-n`, `letter-j`, `calendar-check-2`, `calendar-sync`, `house-heart`, `layers-minus`, `layers-plus`, `warehouse-waves`, `git-pull-request-draft`, `panel-top`, `panel-top-bottom-dashed`, `panel-top-close`, `panel-top-dashed`, `panel-top-open`, `panels-left-bottom`, `panels-right-bottom`, `panels-top-left`, `person`, `person-cycling`, `person-running`, `person-sitting`, `person-walking`, `person-walking-cane`, `person-walking-stick`, `person-wheelchair`, `persons-holding-hands`, `pilcrow`, `pointer`, `pointer-off`, `refresh-ccw`, `refresh-ccw-dot`, `refresh-cw`, `refresh-cw-off`, `ruler-dimension-line`, `scan`, `scan-box`, `monitor-check`, `monitor-cloud`, `monitor-cog`.

## Batch 43 — by family (wave 11) (2177 / 2177)

Improved in this batch (their rows above are updated): `scan-eye`, `scan-heart`, `scan-line`, `scan-qr-code`, `scan-search`, `scan-text`, `scroll`, `search`, `search-check`, `search-code`, `search-exclamation-point`, `search-sparkles`, `search-x`, `shopping-basket`, `shopping-cart`, `shopping-cart-minus`, `shopping-cart-plus`, `square`, `square-activity`, `square-bookmark`, `redo`, `redo-2`, `redo-dot`, `map-pin-plus`, `map-pin-plus-inside`, `map-pin-search`, `map-pin-x`, `map-pin-x-inside`, `map-pin-minus`, `map-pin-off`, `map-pin-pen`, `map`, `map-minus`, `microwave`, `file-volume`, `thumbs-down`, `thumbs-up`, `ticket-check`, `ticket-minus`, `ticket-percent`, `ticket-slash`, `ticket-x`, `tickets`, `zodiac-aquarius`, `zodiac-aries`, `zodiac-cancer`, `zodiac-capricorn`, `zodiac-gemini`, `zodiac-leo`, `zodiac-libra`, `zodiac-ophiuchus`, `zodiac-pisces`, `zodiac-sagittarius`, `zodiac-scorpio`, `zodiac-taurus`, `zodiac-virgo`, `zoom-in`, `zoom-out`, `waves-ladder`, `nepali-rupee`, `square-check`, `square-check-big`, `square-chevron-down`, `square-chevron-left`, `square-chevron-right`, `square-chevron-up`, `square-chevrons-down`, `square-chevrons-left`, `square-chevrons-right`, `square-chevrons-up`, `square-dashed-kanban`, `square-dashed-search`, `square-function`, `square-kanban`, `square-list`, `square-minus`, `square-mouse-pointer`, `square-off`, `square-pi`, `square-pilcrow`, `square-plus`, `square-plus-corner`, `square-radical`, `square-scissors`, `square-sigma`, `square-star`, `square-text-align-bottom-center`, `square-text-align-bottom-left`, `square-text-align-bottom-right`, `square-text-align-middle-center`, `square-text-align-middle-left`, `square-text-align-middle-right`, `square-text-align-top-center`, `square-text-align-top-left`, `square-text-align-top-right`, `square-user`, `square-user-round`, `sticky-note`, `sticky-note-check`, `sticky-note-minus`, `sticky-note-off`, `sticky-note-plus`, `sticky-note-x`, `strikethrough`, `subscript`, `superscript`.

## Batch 44 — by family (wave 12) (2177 / 2177)

Improved in this batch (their rows above are updated): `bed-single`, `book-open`, `boxes-linked`, `cake`, `candy-cane`, `circle-divide`, `circle-dot`, `circle-percent`, `cloud-hail`, `file-chart-column-increasing`, `file-chart-column`, `file-chart-line`, `image-sparkles`, `letter-s`, `square-dashed-kanban`, `square-divide`, `square-percent`, `cloud-moon`, `cloud-moon-rain`, `search-slash`, `map-pinned`, `scan-square`, `scan-barcode`, `text-search`, `circle-x`, `square-x`, `diamond`, `diamond-minus`, `diamond-percent`, `ticket-plus`, `square-kanban`, `square-kanban-plus`, `cloud-sun`, `cloud-sun-rain`, `warehouse-waves`, `syringe`, `database-search`, `table-tennis`, `folder-tree`, `dam`, `puzzle`, `shell`.

## Batch 45 — new in Lucide 1.96.0 (2193 / 2212)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 138 | `badge-off` | `badge-off.tsx` | the slash pulls back and the badge heals and floods solid like a seal; the slash strikes back with a straight cut and the ink drains out from the cut | ✅ done |
| 198 | `big-wave` | `big-wave.tsx` | The wave draws back to the left, swells up again, curls over and runs out over the water while the swell below rolls on. | ✅ done |
| 316 | `calendar-day-first` | `calendar-day-first.tsx` | the page and its dot are turned up over the rings, and a fat marker drops from under the header onto the first day of the new page with a thud | ✅ done |
| 317 | `calendar-day-last` | `calendar-day-last.tsx` | the last day is pressed and the press turns the page up over the rings with its marker; a new marker drops onto the last day of the fresh page | ✅ done |
| 319 | `calendar-dot` | `calendar-dot.tsx` | A page is turned up over the rings, and ink closes in on the round badge until it is solid, holds and opens up again. | ✅ done |
| 334 | `camcorder` | `camcorder.tsx` | The lens zooms in while the record light comes on and pulses once, then the light goes out and the lens zooms back. | ✅ done |
| 335 | `camcorder-off` | `camcorder-off.tsx` | The slash pulls back and the camcorder starts to record, then the slash comes down across it and the light goes out. | ✅ done |
| 351 | `car-plug` | `car-plug.tsx` | the plug is pulled down out of the car and shoved home with a click, charge fills the car from the bottom in three gulps, holds, and drains away | ✅ done |
| 353 | `car-zap` | `car-zap.tsx` | the bolt is drawn up out of the car and strikes back down, the car jolts down a rigid pixel, and charge fills it round the bolt in three gulps, holds, then drains away | ✅ done |
| 523 | `circle-small-off` | `circle-small-off.tsx` | the slash pulls back and the little circle heals and lights up solid like a breakpoint; the slash strikes back through it and the light goes out along the cut | ✅ done |
| 530 | `circles-small` | `circles-small.tsx` | the pair winds back and swings half a turn round each other, the ring behind sweeping out in front, and they land in each other's places | ✅ done |
| 570 | `clock-x` | `clock-x.tsx` | The long hand sweeps once round the dial with a band of ink trailing behind it, and the X is struck again with two strokes as it comes to rest. | ✅ done |
| 717 | `duck` | `duck.tsx` | The bill opens wide twice in a quack, and the head lifts a little with each one. | ✅ done |
| 727 | `egg-crack` | `egg-crack.tsx` | The crack runs on round the shell, the top lifts off to show the yolk, and it closes back to the crack it had. | ✅ done |
| 974 | `hammer-ball-peen` | `hammer-ball-peen.tsx` | The hammer knocks a dent out of a strip of sheet metal in two blows, with sparks at each one. | ✅ done |
| 1032 | `house-crack-ground` | `house-crack-ground.tsx` | The house stands straight, a crack runs down through the ground, and it settles over with the ground. | ✅ done |

## Batch 46 — a professional default for every icon, and the last 19 of Lucide 1.96.0 (2212 / 2212)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 328 | `calendar-rss` | `calendar-rss.tsx` | The feed waves are drawn into the dot and sent out again across the calendar, one after the other. | ✅ done |
| 469 | `circle-dollar-sign-off` | `circle-dollar-sign-off.tsx` | The slash pulls out, the dollar sign is written again, and the slash strikes back through it from corner to corner. | ✅ done |
| 851 | `folder-box` | `folder-box.tsx` | The box is lifted with its seams drawn in, and as it is set down with a thud the seams shoot out from its front corner to the edges. | ✅ done |
| 1046 | `image-exclamation-point` | `image-exclamation-point.tsx` | The exclamation mark is struck in bold, the sun drops behind the mountain at the blow, and both ease back. | ✅ done |
| 1090 | `laptop-minimal-off` | `laptop-minimal-off.tsx` | The slash pulls back and the screen lights up solid; then the slash strikes through it and the light goes out from the cut to the corners. | ✅ done |
| 1091 | `laptop-minimal-x` | `laptop-minimal-x.tsx` | The lid closes and opens again, and the X is struck across the screen in two strokes. | ✅ done |
| 1116 | `leather` | `leather.tsx` | The hide is rolled up from the bottom and rolled out flat again, solid, and after a beat the ink sinks out of it. | ✅ done |
| 1117 | `leather-off` | `leather-off.tsx` | The slash pulls out and the hide turns solid, then the slash strikes through it and the ink drains away from the cut. | ✅ done |
| 1437 | `parallelogram` | `parallelogram.tsx` | The shape stands up straight into a rectangle, holds, and is sheared back over with its sides parallel all the way. | ✅ done |
| 1654 | `search-plus` | `search-plus.tsx` | The plus turns in three clicks, and with each click another line is written into the glass; they hold for a beat and run out again. | ✅ done |
| 1679 | `shield-arrow-right-enter` | `shield-arrow-right-enter.tsx` | The arrow draws back and shoots in through the gap to the middle of the shield, the gap closes behind it, then opens again as the arrow eases back. | ✅ done |
| 1958 | `table-dictionary` | `table-dictionary.tsx` | A marker runs down the column of keys row by row, stops on the last one and shoots across to the value beside it, so the whole entry is lit before it clears. | ✅ done |
| 1967 | `tag-cog` | `tag-cog.tsx` | Three clicks of the cog drive colour across the tag, and then the colour runs back into the hole. | ✅ done |
| 2059 | `trowel` | `trowel.tsx` | The trowel is drawn back and pushed forward, the blade loads from the tip and the load slides off. | ✅ done |
| 2085 | `user-clock` | `user-clock.tsx` | The person's outline breaks up into dashes, and as the clock's hands sweep once round it is drawn in again, from the shoulders up and round the head | ✅ done |
| 2094 | `user-question-mark` | `user-question-mark.tsx` | The person loosens into a slowly turning dashed outline while the question mark is written again, then the dashes close up. | ✅ done |
| 2106 | `user-round-question-mark` | `user-round-question-mark.tsx` | The person loosens into a slowly turning dashed outline while the question mark is written again, then the dashes close up. | ✅ done |
| 2141 | `volcano` | `volcano.tsx` | The plumes are drawn down into the crater, three thick jets shoot out of it, and solid lava pours down over the top of the mountain and runs off. | ✅ done |
| 2155 | `wardrobe` | `wardrobe.tsx` | The two doors open wide on a shirt and a dress hanging inside, stand open for a beat and close again. | ✅ done |

Where the old story was a joke or only fitted one use, it now lives on as the icon's Playful variant in `src/icons/playful/`.
Icons that animated the CSS `d` property were rewritten too, because Safari ignores it.

Improved in this batch (their rows above are updated): `ad`, `badge`, `badge-minus`, `badge-plus`, `badge-question-mark`, `baggage-claim`, `balcony`, `ban`, `battery`, `battery-full`, `battery-low`, `battery-medium`, `bed-double`, `big-wave`, `blinds`, `book`, `book-heart`, `book-lock`, `book-open`, `book-search`, `book-user`, `box`, `brackets`, `bridge`, `briefcase-conveyor-belt`, `calendar-search`, `cctv`, `cctv-off`, `chart-column-big`, `chart-column-stacked`, `chart-line`, `chart-no-axes-gantt`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `cinema`, `circle-dashed`, `circle-dollar-sign`, `circle-dot-dashed`, `circle-euro`, `circle-person-arms-spread`, `circle-pound-sterling`, `circle-question-mark`, `circle-small`, `circle-speed-lines`, `circle-user`, `circle-user-round`, `cog`, `command`, `component`, `contact`, `contact-round`, `credit-card-minus`, `credit-card-plus`, `credit-card-x`, `crop`, `crown`, `dna`, `dna-off`, `dollar-sign`, `duck`, `eject`, `eye-closed`, `face-expressionless`, `file`, `file-clock`, `file-digit`, `file-heart`, `file-pen`, `file-play`, `file-question-mark`, `file-search`, `file-search-corner`, `file-up`, `file-user`, `file-volume`, `fire-extinguisher`, `flag`, `flag-off`, `flag-triangle-left`, `flag-triangle-right`, `focus`, `folder-clock`, `folder-key`, `folder-open`, `folder-open-dot`, `folder-output`, `folder-pen`, `folder-root`, `folder-symlink`, `folder-up`, `folder-user`, `folder-users`, `football`, `form`, `frame`, `gem`, `gift`, `globe`, `globe-x`, `goal`, `graph-hub`, `grid-3x3`, `grid-3x3-off`, `hammer-ball-peen`, `hand`, `hand-coins`, `hand-fist`, `hand-truck`, `handbag`, `hash`, `heading-1`, `heading-2`, `heading-3`, `heading-4`, `heading-5`, `heading-6`, `hexagon`, `house-crack-ground`, `id-card`, `id-card-lanyard`, `indian-rupee`, `info`, `jacket`, `kazakh-tenge`, `lasso`, `lasso-select`, `layout-arrow-down`, `layout-arrow-right`, `layout-grid`, `lens`, `letter-a`, `letter-b`, `letter-c`, `letter-d`, `letter-e`, `letter-f`, `letter-g`, `letter-h`, `letter-i`, `letter-j`, `letter-k`, `letter-l`, `letter-m`, `letter-n`, `letter-o`, `letter-p`, `letter-q`, `letter-r`, `letter-s`, `letter-spacing`, `letter-t`, `letter-u`, `letter-v`, `letter-w`, `letter-x`, `letter-y`, `letter-z`, `letters`, `life-buoy`, `line-height`, `link`, `link-broken`, `link-horizontal`, `link-horizontal-off`, `link-off`, `list-check`, `list-end`, `lock-keyhole`, `mail`, `mail-question-mark`, `mail-search`, `map`, `map-minus`, `map-pinned`, `map-plus`, `mars`, `mars-stroke`, `menu`, `merge`, `message-circle-code`, `message-circle-heart`, `message-circle-more`, `message-circle-plus`, `message-square-code`, `message-square-heart`, `message-square-more`, `message-square-plus`, `messages-circle`, `monitor`, `monitor-activity`, `monitor-check`, `monitor-cloud`, `monitor-cog`, `monitor-dot`, `monitor-off`, `monitor-pause`, `monitor-play`, `monitor-stop`, `monitor-up`, `monitor-x`, `mouse`, `mouse-off`, `mouse-pointer`, `mouth`, `mouth-off`, `move`, `move-3d`, `move-diagonal`, `move-diagonal-2`, `move-down`, `move-down-left`, `move-down-right`, `move-horizontal`, `move-left`, `move-right`, `move-up`, `move-up-left`, `move-up-right`, `move-vertical`, `nepali-rupee`, `nigerian-naira`, `non-binary`, `notebook`, `notebook-text`, `package`, `package-2`, `package-arrow-bend-up-left`, `package-check`, `package-minus`, `package-open`, `package-plus`, `package-question-mark`, `package-search`, `package-x`, `panel-bottom`, `panel-bottom-close`, `panel-bottom-dashed`, `panel-bottom-open`, `panel-left`, `panel-left-close`, `panel-left-dashed`, `panel-left-open`, `panel-left-right-dashed`, `panel-right`, `panel-right-close`, `panel-right-dashed`, `panel-right-open`, `panel-top`, `panel-top-bottom-dashed`, `panel-top-close`, `panel-top-dashed`, `panel-top-open`, `panels-left-bottom`, `panels-right-bottom`, `panels-top-left`, `paperclip`, `parasol`, `pen-tool`, `pencil`, `pencil-off`, `person`, `person-cycling`, `person-running`, `person-sitting`, `person-walking`, `person-walking-cane`, `person-walking-stick`, `person-wheelchair`, `persons-holding-hands`, `philippine-peso`, `pilcrow`, `pointer`, `pointer-off`, `pound-sterling`, `printer`, `qr-code`, `question-mark`, `rectangle-horizontal`, `rectangle-vertical`, `refresh-ccw`, `refresh-cw`, `refresh-cw-off`, `ribbon`, `rotate-3d`, `rotate-ccw`, `rotate-cw`, `router`, `ruler-dimension-line`, `russian-ruble`, `saudi-riyal`, `scale-3d`, `scaling`, `scan`, `scan-barcode`, `scan-box`, `scan-heart`, `scan-line`, `scan-qr-code`, `scan-search`, `scan-square`, `scan-text`, `search`, `search-code`, `search-exclamation-point`, `search-slash`, `section`, `share`, `share-2`, `shield`, `shield-question-mark`, `shield-user`, `shopping-bag`, `shopping-basket`, `shopping-cart`, `shrink`, `signal-high`, `signal-low`, `signal-medium`, `signal-zero`, `signpost-big`, `slash`, `smartphone`, `smartphone-user-round`, `solar-panel`, `speech`, `split`, `sport-shoe`, `square`, `square-dashed-x-corner`, `square-dot`, `square-function`, `square-letter-p`, `square-letter-p-off`, `square-padding`, `square-padding-bottom`, `square-padding-horizontal`, `square-padding-left`, `square-padding-right`, `square-padding-top`, `square-padding-vertical`, `square-user`, `square-user-round`, `star`, `sticky-note`, `sticky-note-check`, `sticky-note-minus`, `sticky-note-off`, `sticky-note-plus`, `sticky-note-x`, `store`, `sun`, `sun-medium`, `table-2`, `tag`, `text-search`, `thumbs-down`, `thumbs-up`, `toggle-left`, `toggle-right`, `torus`, `transgender`, `tree-pine`, `trending-down`, `trending-up`, `trending-up-down`, `triangle`, `triangle-dashed`, `triangle-exclamation-point`, `tube-lotion`, `umbrella`, `umbrella-off`, `user`, `user-check`, `user-cog`, `user-exclamation-point`, `user-key`, `user-lock`, `user-round`, `user-round-arrow-left`, `user-round-check`, `user-round-clock`, `user-round-cog`, `user-round-exclamation-point`, `user-round-key`, `user-round-x`, `user-x`, `users`, `users-round`, `vault`, `venus`, `venus-and-mars`, `view`, `volume`, `volume-1`, `volume-2`, `volume-off`, `volume-x`, `wallet-minimal`, `wand`, `wand-sparkles`, `warehouse-waves`, `webcam`, `webcam-off`, `weight`, `weight-tilde`, `whole-word`, `wifi`, `wifi-high`, `wifi-low`, `wifi-zero`, `zoom-in`, `zoom-out`.

## Batch 47 — calm endings: nothing snaps back, no smiles, one movement per icon (2212 / 2212)

Improved in this batch (their rows above are updated): `numbers`, `option`, `picture-in-picture`, `puzzle`, `robot-vacuum`, `shapes`, `scooter`, `school`, `server-plus`, `shield-exclamation-point`, `shield-minus`, `shield-plus`, `shield-x`, `network`, `move-3d`, `move-diagonal-2`, `move-diagonal`, `move-down-left`, `move-down-right`, `move-down`, `move-horizontal`, `move-left`, `move-right`, `move-up-left`, `move-up-right`, `move-up`, `move-vertical`, `navigation-off`, `navigation-vertical-off`, `navigation-vertical`, `navigation`, `newspaper`, `nfc`, `notebook-dot`, `notebook-pen`, `notebook-tabs`, `notepad-text-dashed`, `nut-off`, `nut`, `octagon-exclamation-point`, `octagon-minus`, `octagon-pause`, `octagon-x`, `octagon`, `orbit`, `origami`, `package-pen`, `package-search`, `paint-roller`, `paintbrush-vertical`, `palette`, `panda`, `panel-bottom-open`, `panel-bottom`, `panel-left-open`, `panel-left`, `panel-right-open`, `panel-right`, `panel-top-open`, `panel-top`, `paper-bag`, `park`, `pause`, `paw-print`, `pc-case`, `glass-water`, `glasses`, `globe`, `globe-lock`, `globe-off`, `golf-ball`, `gpu`, `graduation-cap`, `grape`, `graph-star`, `grid-2x2`, `grid-2x2-check`, `grid-2x2-plus`, `grid-2x2-x`, `grid-3x3`, `grid-3x3-off`, `grid-lines`, `grid-lines-horizontal`, `grid-lines-vertical`, `grip`, `grip-horizontal`, `grip-vertical`, `groceries`, `group`, `guitar-electric`, `ham`, `hand-fist`, `hand-grab`, `hand-heart`, `hand-helping`, `hand-metal`, `hand-platter`, `handle-bottom-right`, `hands-folded`, `hard-drive-upload`, `hard-hat`, `hat-glasses`, `hdmi-port`, `headphone-off`, `headphones`, `headset`, `heart`, `heart-crack`, `heart-minus`, `heart-off`, `hexagon`, `hiking-stick`, `hockey-stick`, `hole`, `hop-off`, `hourglass`, `hourglass-cog`, `house-crack-ground`, `house-heart`, `house-plus`, `house-plus-center`, `sprout`, `square-activity`, `square-arrow-down-enter`, `square-arrow-down-exit`, `square-arrow-down-left-enter`, `square-arrow-down-left-exit`, `square-arrow-down-left`, `square-arrow-down-right-enter`, `square-arrow-down-right-exit`, `square-arrow-down-right`, `square-arrow-down`, `square-arrow-left-enter`, `square-arrow-left-exit`, `square-arrow-left`, `square-arrow-right-enter`, `square-arrow-right-exit`, `square-arrow-right`, `square-arrow-up-enter`, `square-arrow-up-exit`, `square-arrow-up-left-enter`, `square-arrow-up-left-exit`, `square-arrow-up-left`, `square-arrow-up-right-enter`, `square-arrow-up-right-exit`, `square-arrow-up-right`, `square-arrow-up`, `square-asterisk`, `square-axis-dashed-horizontal`, `square-axis-dashed-vertical`, `square-axis-horizontal`, `square-axis-vertical`, `square-chart-gantt`, `square-check-big`, `square-check`, `square-chevron-down`, `square-chevron-left`, `square-chevron-right`, `square-chevron-up`, `square-chevrons-down`, `square-chevrons-left`, `square-chevrons-right`, `square-chevrons-up`, `square-code`, `square-dashed-bottom-code`, `square-dashed-kanban`, `square-dashed-search`, `square-dashed-x`, `square-dimensions`, `square-divide`, `square-dot`, `square-equal`, `square-exclamation-point`, `square-kanban-plus`, `square-kanban`, `square-letter-p-off`, `square-letter-p`, `square-list`, `square-minus`, `square-off`, `square-pause`, `square-pen`, `square-percent`, `square-pilcrow`, `square-play`, `square-plus-corner`, `square-plus`, `square-radical`, `square-round-corner`, `square-scissors`, `square-star`, `alarm-clock-plus`, `alarm-smoke`, `align-horizontal-distribute-center`, `align-horizontal-distribute-end`, `align-horizontal-distribute-start`, `align-horizontal-justify-center`, `align-horizontal-justify-end`, `align-horizontal-justify-start`, `align-horizontal-space-around`, `align-horizontal-space-between`, `align-vertical-distribute-center`, `align-vertical-distribute-end`, `align-vertical-distribute-start`, `align-vertical-justify-center`, `align-vertical-justify-end`, `align-vertical-justify-start`, `align-vertical-space-around`, `align-vertical-space-between`, `ambulance`, `ampersand`, `ampersands`, `anchor`, `apple`, `archive-arrow-up`, `archive-x`, `armenian-dram`, `arrow-big-down-dash`, `arrow-big-down`, `arrow-big-left-dash`, `arrow-big-left`, `arrow-big-right-dash`, `arrow-big-right`, `arrow-big-up-dash`, `arrow-big-up`, `arrow-down-left`, `arrow-down-right`, `arrow-down`, `arrow-left`, `arrow-right`, `arrow-up-from-dot`, `arrow-up-left`, `arrow-up-right`, `arrow-up`, `maximize-2`, `maximize`, `medal`, `megaphone-off`, `megaphone`, `message-circle-check`, `message-circle-dashed`, `message-circle-exclamation-point`, `message-circle-off`, `message-circle-plus`, `message-circle-question-mark`, `message-circle-reply`, `message-circle-text`, `message-circle-x`, `message-circle`, `message-square-check`, `message-square-dashed`, `message-square-diff`, `message-square-dot`, `message-square-exclamation-point`, `message-square-lock`, `message-square-off`, `message-square-plus`, `message-square-quote`, `message-square-reply`, `message-square-text`, `message-square-x`, `message-square`, `messages-square`, `mic-off`, `mic-signal`, `mic-vocal`, `mic`, `microchip`, `microwave`, `milestone`, `minimize-2`, `minimize`, `minus`, `mirror-rectangular`, `mirror-round`, `monitor-pause`, `monitor-pc`, `monitor-smartphone`, `monitor-speaker`, `monitor-stop`, `monitor-x`, `moped`, `mosque`, `motorbike`, `mountain-snow`, `mouse-left`, `mouse-off`, `mouse-pointer-2-off`, `mouse-pointer-2`, `mouse-pointer-ban`, `mouse-pointer`, `mouse-right`, `mouse`, `mouth-off`, `mouth`, `files`, `folders`, `film`, `fingerprint-pattern`, `fish-symbol`, `flag-off`, `flame`, `flame-kindling`, `flashlight`, `flashlight-off`, `flask-conical`, `flask-round`, `flask-conical-off`, `flower`, `flower-2`, `folder`, `folder-closed`, `folder-archive`, `folder-check`, `folder-x`, `folder-cog`, `folder-dot`, `folder-down`, `folder-git`, `folder-heart`, `folder-kanban`, `folder-key`, `folder-lock`, `folder-minus`, `folder-plus-corner`, `folder-search-2`, `folder-sync`, `folder-tree`, `football`, `football-helmet`, `forward`, `fullscreen`, `funnel`, `funnel-plus`, `funnel-x`, `galaxy`, `gallery-horizontal`, `gallery-horizontal-end`, `gallery-vertical`, `gallery-vertical-end`, `gallery-thumbnails`, `gamepad`, `gamepad-2`, `gamepad-directional`, `gap-horizontal`, `gap-vertical`, `gauge`, `gem`, `georgian-lari`, `germ`, `germ-off`, `ghost`, `gift`, `git-commit-horizontal`, `git-commit-vertical`, `git-merge`, `git-pull-request`, `git-pull-request-arrow`, `git-pull-request-create`, `git-pull-request-create-arrow`, `git-pull-request-closed`, `git-pull-request-draft`, `plus`, `x`, `expand`, `shrink`, `zoom-in`, `zoom-out`, `info`, `badge-info`, `chart-column`, `chart-no-axes-column`, `download`, `upload`, `hard-drive-download`, `move`, `database`, `database-x`, `credit-card`, `credit-card-x`, `credit-card-minus`, `house`, `zap`, `zap-off`, `truck`, `terminal`, `bot`, `bot-message-square`, `bot-check`, `bot-plus`, `bot-minus`, `bot-x`, `bot-off`, `file-text`, `wifi`, `wifi-high`, `wifi-low`, `trending-up`, `trending-down`, `trending-up-down`, `loader-circle`, `video`, `phone`, `text-cursor`, `theater`, `ticket-plus`, `tower-control`, `toy-brick`, `tractor`, `tree-deciduous`, `type`, `utensils`, `video-off`, `volleyball`, `vote`, `warehouse`, `watch`, `wheat`, `wheat-off`, `whistle`, `check-check`, `check-line`, `check`, `cheese`, `cherry`, `chess-king`, `chess-knight`, `chess-pawn`, `chess-queen`, `chess-rook`, `chevron-first`, `chevron-last`, `chevrons-down`, `chevrons-left`, `chevrons-right`, `chevrons-up-down`, `chevrons-up`, `church`, `circle-arrow-down-left-exit`, `circle-arrow-down-right-exit`, `circle-arrow-down`, `circle-arrow-left`, `circle-arrow-right`, `circle-arrow-up-left-exit`, `circle-arrow-up-right-exit`, `circle-arrow-up`, `circle-check-big`, `circle-check`, `circle-chevron-down`, `circle-chevron-left`, `circle-chevron-right`, `circle-chevron-up`, `circle-chevrons-down`, `circle-chevrons-left`, `circle-chevrons-right`, `circle-chevrons-up`, `circle-divide`, `circle-dollar-sign-off`, `circle-dollar-sign`, `circle-ellipsis`, `circle-equal`, `circle-euro`, `circle-exclamation-point`, `circle-fading-arrow-up`, `circle-fading-check`, `circle-fading-play`, `circle-fading-plus`, `circle-gauge`, `circle-letter-a`, `circle-letter-b`, `circle-letter-c`, `circle-letter-d`, `circle-letter-e`, `circle-letter-f`, `circle-letter-g`, `circle-letter-h`, `circle-letter-i`, `circle-letter-j`, `circle-letter-k`, `circle-letter-l`, `circle-letter-m`, `circle-letter-n`, `circle-letter-o`, `circle-letter-p-off`, `circle-letter-p`, `circle-letter-q`, `circle-letter-r`, `circle-letter-s`, `circle-letter-t`, `circle-letter-u`, `circle-letter-v`, `circle-letter-w`, `circle-letter-x`, `circle-letter-y`, `circle-letter-z`, `circle-minus`, `circle-off`, `circle-pause`, `circle-percent`, `circle-pile`, `circle-play`, `circle-plus`, `circle-pound-sterling`, `circle-star`, `eclipse`, `egg-crack`, `egg-fried`, `egg-off`, `egg`, `elevator`, `ellipse`, `ellipsis-vertical`, `ellipsis`, `emirati-dirham`, `engine`, `euro`, `exclamation-mark`, `eye-closed`, `eye-off`, `eye`, `face-angry`, `face-grinning`, `face-neutral`, `face-slightly-frowning`, `face-slightly-smiling-plus`, `face-slightly-smiling`, `fan`, `faucet`, `feather`, `fence`, `file-badge`, `file-check-corner`, `file-check`, `file-code-corner`, `file-code`, `file-exclamation-point`, `file-headphone`, `file-image`, `file-music`, `file-scan`, `file-stack`, `file-symlink`, `file-terminal`, `file-type-corner`, `file-type`, `file-x-corner`, `file-x`, `binoculars`, `bird`, `birdhouse`, `bitcoin`, `blend`, `bluetooth-connected`, `bluetooth-off`, `bluetooth-searching`, `bluetooth`, `bomb`, `bone-fracture`, `bone`, `book-dashed`, `book-down`, `book-exclamation-point`, `book-image`, `book-key`, `book-minus`, `book-plus`, `book-type`, `book-up-2`, `book-up`, `boom-box`, `bowl-chopsticks`, `bowling`, `box-dashed`, `boxes-linked`, `boxes`, `boxing-glove`, `brain-cog`, `brain-off`, `brain`, `brick-wall-fire`, `brick-wall`, `bridge`, `bring-to-front`, `broccoli`, `bug`, `bus-front`, `bus`, `circle-stop`, `circle-x`, `circle`, `clef-alto`, `clef-bass`, `clef-treble`, `clipboard-copy`, `clipboard-minus`, `clipboard-paste`, `clipboard-x`, `clipboard`, `clock-1`, `clock-10`, `clock-11`, `clock-12`, `clock-2`, `clock-3`, `clock-4`, `clock-5`, `clock-6`, `clock-7`, `clock-8`, `clock-9`, `clock-arrow-down`, `clock-arrow-left`, `clock-arrow-right`, `clock-arrow-up`, `clock-check`, `clock-exclamation-point`, `clock-fading`, `clock-plus`, `clock-x`, `clock`, `closed-caption`, `cloud-hail`, `cloud-lightning`, `cloud-moon-rain`, `cloud-moon`, `cloud-off`, `cloud-snow`, `cloud-sun-rain`, `cloud-sun`, `clover`, `club`, `code-xml`, `code`, `coins`, `columns-2`, `columns-3-cog`, `columns-3`, `columns-4`, `command`, `compass`, `computer`, `concierge-bell`, `construction`, `container`, `contrast`, `cooking-pot`, `copy-check`, `copy-minus`, `copy-plus`, `copy-slash`, `copy-x`, `copy`, `copyleft`, `book-user`, `circle-user-round`, `circle-user`, `contact-round`, `contact`, `file-user`, `folder-user`, `folder-users`, `id-card-lanyard`, `id-card`, `shield-user`, `smartphone-user-round`, `square-user-round`, `square-user`, `user-check`, `user-cog`, `user-exclamation-point`, `user-group`, `user-key`, `user-lock`, `user-minus`, `user-pen`, `user-plus`, `user-question-mark`, `user-round-arrow-left`, `user-round-check`, `user-round-cog`, `user-round-exclamation-point`, `user-round-group`, `user-round-key`, `user-round-minus`, `user-round-pen`, `user-round-plus`, `user-round-question-mark`, `user-round-search`, `user-round-shield`, `user-round-star`, `user-round-stethoscope`, `user-round`, `user-search`, `user-shield`, `user-star`, `user`, `users-collaboration`, `users-round-collaboration`, `users-round`, `users`, `pencil-line`, `pencil-sparkles`, `pentagon`, `person-arms-spread`, `person-ellipse`, `person-height`, `person-sitting`, `person`, `persons-holding-hands`, `phone-call`, `phone-forwarded`, `phone-incoming`, `phone-log`, `phone-missed`, `phone-off`, `phone-outgoing`, `pickaxe`, `picture-in-picture-2`, `piggy-bank`, `pill-bottle`, `plane-landing`, `plane-off`, `plane-takeoff`, `plane`, `playing-card`, `playing-cards-fan`, `playing-cards`, `plug-2`, `plug-zap`, `plug`, `pocket-knife`, `podium`, `pointer-off`, `power-off`, `power`, `presentation`, `projector`, `pyramid`, `qr-code`, `question-mark`, `quote`, `rabbit`, `radiation`, `radio-off`, `radio-tower`, `radio`, `rainbow`, `rat`, `ratio`, `university`, `unplug`, `usb-c-port`, `utensils-crossed`, `utility-pole`, `van`, `venetian-mask`, `vibrate-off`, `vibrate`, `virus-off`, `virus`, `voicemail`, `volume-off`, `volume-x`, `wallet-minimal`, `wallet`, `wallpaper`, `waves-arrow-down`, `waves-arrow-up`, `waves-horizontal`, `waves-ladder`, `waves-vertical`, `waypoints`, `webcam-off`, `webcam`, `webhook-off`, `wifi-cog`, `wifi-lock`, `wifi-off`, `wifi-pen`, `wifi-sync`, `wifi-zero`, `wind-arrow-down`, `wind-arrow-up`, `wind`, `wine-off`, `worm`, `wrench-off`, `wrench`, `zodiac-aquarius`, `zodiac-aries`, `zodiac-cancer`, `zodiac-capricorn`, `zodiac-gemini`, `zodiac-leo`, `zodiac-libra`, `zodiac-ophiuchus`, `zodiac-pisces`, `zodiac-sagittarius`, `zodiac-scorpio`, `zodiac-taurus`, `zodiac-virgo`, `image-sparkles`, `baggage-claim`, `blender`, `arrows-from-axis-dashed-horizontal`, `arrows-from-axis-dashed-vertical`, `arrows-to-axis-horizontal`, `arrows-to-axis-vertical`, `asterisk`, `astroid`, `atom`, `audio-lines-x`, `award`, `azerbaijani-manat`, `baby`, `backpack`, `badge-cent`, `badge-check`, `badge-dollar-sign`, `badge-euro`, `badge-exclamation-point`, `badge-indian-rupee`, `badge-japanese-yen`, `badge-minus`, `badge-percent`, `badge-pound-sterling`, `badge-russian-ruble`, `badge-swiss-franc`, `badge-turkish-lira`, `badge-x`, `balloon`, `banana`, `bandage`, `banknote-arrow-down`, `banknote-arrow-up`, `banknote-check`, `banknote-x`, `banknote`, `barcode`, `barrel`, `baseball`, `bath`, `battery-charging`, `battery-exclamation-point`, `battery-low`, `battery-plus`, `beach-ball`, `bean-off`, `bean`, `bed-single`, `bed`, `bell-dot`, `biceps-flexed`, `binary`, `square-stop`, `square-terminal`, `square-text-align-bottom-center`, `square-text-align-bottom-left`, `square-text-align-bottom-right`, `square-text-align-middle-center`, `square-text-align-middle-left`, `square-text-align-middle-right`, `square-text-align-top-center`, `square-text-align-top-left`, `square-text-align-top-right`, `square-x`, `squares-intersect`, `stairs-arrow-down-left`, `stairs-arrow-up-right`, `stamp`, `star-off`, `star-x`, `steering-wheel`, `stethoscope`, `sticker`, `sticky-note-off`, `sticky-note-x`, `stone`, `subscript`, `sun-dim`, `sun-moon`, `sunrise`, `sunset`, `superscript`, `swiss-franc`, `switch-camera`, `sword`, `swords`, `syringe`, `table-cells-merge`, `table-cells-split`, `table-of-contents`, `table-properties`, `table-tennis`, `table`, `tablet`, `tablets`, `tag-plus`, `tally-1`, `tally-2`, `tally-3`, `tally-4`, `tally-5`, `target`, `telescope`, `tennis-ball`, `cpu-ai`, `cpu`, `creative-commons`, `credit-card-check`, `credit-card-plus`, `credit-card-reader`, `crosshair`, `cup-soda`, `currency`, `database-backup`, `database-check`, `database-cog`, `database-zap`, `delete`, `dessert`, `diagram-flow-horizontal`, `diamond-plus`, `dice-1`, `dice-2`, `dice-3`, `dice-4`, `dice-5`, `dice-6`, `dices`, `display-port`, `dock`, `dog`, `doghouse`, `donut`, `door-closed-cog`, `door-closed-locked`, `door-closed-package`, `door-closed`, `door-open`, `door-stairwell`, `drama`, `drone`, `drum`, `drumstick`, `duck`, `dumbbell`, `ear`, `earbuds-off`, `earbuds`, `earth-lock`, `tent`, `tent-tree`, `test-tube`, `test-tube-diagonal`, `test-tubes`, `text-align-start`, `text-align-end`, `text-align-center`, `text-align-justify`, `text-align-justify-start`, `text-align-justify-center`, `text-align-justify-end`, `text-cursor-input`, `text-quote`, `thermometer`, `thermometer-sun`, `ticket-check`, `ticket-minus`, `ticket-x`, `timer-off`, `tombstone`, `tool-case`, `toolbox`, `toothbrush`, `toothbrush-sparkles`, `tornado`, `touchpad`, `touchpad-off`, `trailer`, `traffic-cone`, `trash`, `trash-leaf`, `trash-off`, `tree-palm`, `trees`, `triangle-exclamation-point`, `triangle-right`, `trophy`, `toilet`, `trowel`, `tube-lotion`, `turkish-lira`, `turntable`, `tv`, `tv-minimal`, `tv-minimal-play`, `umbrella`, `umbrella-off`, `undo`, `undo-2`, `undo-dot`, `ungroup`, `calendar`, `calendar-check`, `calendar-check-2`, `calendar-clock`, `calendar-cog`, `calendar-days`, `calendar-dot`, `calendar-fold`, `calendar-heart`, `calendar-minus`, `calendar-minus-2`, `calendar-off`, `calendar-plus`, `calendar-plus-2`, `calendar-range`, `calendar-search`, `calendar-sync`, `calendar-x`, `calendar-x-2`, `calendars`, `cable`, `cable-car`, `cake`, `cake-slice`, `calculator`, `camcorder`, `camcorder-off`, `camera`, `camera-off`, `can-soda`, `candy`, `candy-cane`, `candy-off`, `cannabis`, `cannabis-off`, `cap`, `captions`, `captions-off`, `car`, `car-battery`, `car-front`, `car-taxi-front`, `caravan`, `card-sim`, `carets-from-axis-dashed-horizontal`, `carets-from-axis-dashed-vertical`, `carets-from-axis-horizontal`, `carets-from-axis-vertical`, `carrot`, `carton`, `carton-off`, `case-lower`, `case-sensitive`, `case-upper`, `cassette-tape`, `castle`, `cat`, `cctv`, `cctv-off`, `certificate`, `chart-bell-curve`, `chart-no-axes-gantt`, `library-big`, `library`, `lightbulb-off`, `lightbulb`, `line-dot-bottom-vertical`, `line-dot-left-horizontal`, `line-dot-right-horizontal`, `line-dot-top-vertical`, `line-squiggle`, `link-broken`, `link-horizontal-broken`, `link-horizontal-off`, `link-horizontal`, `link-interlocked`, `link-off`, `link`, `list-indent-decrease`, `list-indent-increase`, `list-music`, `list-sort-ascending`, `list-sort-descending`, `list-start`, `list-video`, `list-x`, `loader`, `locate-fixed`, `lock-keyhole-open`, `log-in`, `log-out`, `logs`, `luggage`, `magnet`, `mail-badge`, `mail-check`, `mail-clock`, `mail-dot`, `mail-exclamation-point`, `mail-minus`, `mail-pen`, `mail-plus`, `mail-question-mark`, `mail-send`, `mail-x`, `mail`, `mails`, `mango`, `map-pin-check-inside`, `map-pin-check`, `map-pin-house`, `map-pin-minus-inside`, `map-pin-minus`, `map-pin-off`, `map-pin-pen`, `map-pin-plus-inside`, `map-pin-plus`, `map-pin-search`, `map-pin-x-inside`, `map-pin-x`, `map-pin`, `map-pinned`, `arrows-from-axis-horizontal`, `arrows-from-axis-vertical`, `diamond`, `diamond-minus`, `diamond-percent`, `lasso-select`, `message-square-share`, `lectern`, `popsicle`, `microscope`, `houses`, `ice-cream-bowl`, `ice-cream-cone`, `ice-skate`, `image-exclamation-point`, `image-play`, `image`, `images`, `inbox`, `inspection-panel`, `japanese-yen`, `joystick`, `kanban`, `key-round`, `key-square`, `key`, `lambda`, `lamp-ceiling`, `lamp-desk`, `lamp-floor`, `lamp-wall-down`, `lamp-wall-up`, `lamp`, `land-plot`, `languages`, `laptop-minimal-x`, `laptop-minimal`, `laptop`, `laser`, `lasso`, `layout-arrow-down`, `layout-arrow-right`, `layout-grid-circles`, `layout-grid-plus`, `leaf`, `leafy-green`, `leather-off`, `lens-concave`, `lens-convex`, `letter-a`, `letter-b`, `letter-c`, `letter-d`, `letter-e`, `letter-f`, `letter-g`, `letter-h`, `letter-i`, `letter-j`, `letter-k`, `letter-l`, `letter-m`, `letter-n`, `letter-o`, `letter-p`, `letter-q`, `letter-r`, `letter-s`, `letter-t`, `letter-u`, `letter-v`, `letter-w`, `letter-x`, `letter-y`, `letter-z`, `rectangle-circle`, `rectangle-ellipsis`, `rectangle-goggles`, `rectangle-horizontal-plus`, `rectangle-vertical-arrow-down`, `redo-2`, `redo-dot`, `redo`, `refresh-ccw-dot`, `refrigerator`, `remove-formatting`, `repeat-off`, `replace-all`, `replace`, `reply-all`, `reply`, `road`, `robot-arm`, `rocket`, `rocking-chair`, `rose`, `rotate-ccw-clock`, `rotate-ccw-key`, `rotate-ccw-square`, `rotate-cw-clock`, `rotate-cw-fading-clock`, `rotate-cw-square`, `route-off`, `route`, `rows-2`, `rows-3`, `rows-4`, `rugby-ball`, `russian-ruble`, `salad`, `sandwich`, `satellite`, `saudi-riyal`, `save-all`, `save-check`, `save-off`, `save-pen`, `save-plus`, `save`, `scale`, `scaling`, `scan-barcode`, `scan-eye`, `scan-heart`, `scan-qr-code`, `scan-search`, `scan-square`, `scan-text`, `scissors`, `scratch-blocks`, `screen-share-off`, `screen-share`, `screwdriver`, `scroll`, `search-check`, `search-exclamation-point`, `search-slash`, `search-sparkles`, `search-x`, `shrimp`, `shrimp-off`, `shrub`, `shuttlecock`, `spray-can`, `slice`, `send`, `send-horizontal`, `server`, `server-crash`, `server-nas`, `server-off`, `settings`, `sheet`, `shell`, `shelving-unit`, `shield-ban`, `shield-check`, `shield-off`, `shield-question-mark`, `ship`, `ship-cargo`, `shirt`, `shopping-cart-minus`, `shopping-cart-plus`, `shovel`, `shower-head`, `shredder`, `sigma`, `signal`, `signal-zero`, `signature`, `siren`, `siren-off`, `skip-back`, `skip-forward`, `skull`, `sliders-horizontal`, `sliders-vertical`, `smartphone-charging`, `smartphone-nfc`, `snail`, `snowflake`, `sofa`, `soup`, `space`, `spade`, `speaker`, `spell-check`, `spell-check-2`, `split`, `sport-shoe`, `spotlight`.

## Batch 48 — ten families fixed after an outside design review (2212 / 2212)

Improved in this batch (their rows above are updated): `sparkles`, `sparkle`, `terminal`, `square-terminal`, `gift`, `stethoscope`, `pause`, `circle-pause`, `square-pause`, `octagon-pause`, `monitor-pause`, `tag`, `tags`, `tag-plus`, `tag-cog`, `key`, `key-round`, `key-square`, `wifi`, `wifi-high`, `wifi-low`, `wifi-zero`, `wifi-cog`, `wifi-lock`, `wifi-off`, `wifi-pen`, `wifi-sync`, `trending-up`, `trending-down`, `trending-up-down`, `house`, `houses`, `house-plus`, `house-wifi`.

## Conventions for an animated icon file

- Animations must mean something: things that flow (air, smoke, water) travel in their real direction,
  things that ring shake, symbols get "applied" (drawn / grown / spun in) after the base object reacts.

- File name = lucide icon name (kebab-case); exports a named `<PascalName>Icon` and a default export.
- Zero dependencies besides React: the keyframes live in a `<style>` inside the SVG, scoped by a `la-<name>` class.
- Props: `size`, `animate` (force-play, used by the website cards), plus any SVG props.
- Plays once on hover (entry animation), respects `prefers-reduced-motion`.
- At rest the icon must look identical to the original Lucide icon.
