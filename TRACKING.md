# Animation tracking

Goal: an animated version of **every** Lucide icon (2212 canonical icons, lucide-static 1.96.0), shipped as a
single self-contained file per icon that users can copy into their project.

Run `bun run status` for a live count — it reads `src/icons/animated/`. Icons are worked in the same
alphabetical order lucide.dev/icons lists them.

## Infrastructure

- [x] Vite + React + TypeScript project, bun as package manager
- [x] All 2212 base icons vendored: `icons/svg/*.svg` + `src/generated/icons.json` (`bun run sync-icons`)
- [x] Website: searchable grid of every icon, All / Animated / To do tabs, progress bar
- [x] Animated cards get a rainbow border, and the animation plays once per hover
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
| 12 | `alarm-clock-plus` | `alarm-clock-plus.tsx` | Time added: while the clock rings, the two strokes of the plus run forward round the dial like its hands, the minute hand lapping the hour hand, and click back together as a plus. | ✅ done |
| 13 | `alarm-smoke` | `alarm-smoke.tsx` | smoke rises into the detector, then the whole unit rattles and its sensor blinks hard twice | ✅ done |
| 14 | `align-center-horizontal` | `align-center-horizontal.tsx` | Whatever their size, they stay centred on the line: both boxes close in on it and shoot back out on both sides with their sizes swapped, the long one short and the short one long, then close in again and swap back. | ✅ done |
| 15 | `align-center-vertical` | `align-center-vertical.tsx` | Whatever their size, they stay centred on the line: both boxes close in on it and shoot back out on both sides with their sizes swapped, the long one short and the short one long, then close in again and swap back. | ✅ done |

## Batch 3 — next 5 icons (20 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 16 | `align-end-horizontal` | `align-end-horizontal.tsx` | Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes swapped, the long one short and the short one long, then duck again and swap back. | ✅ done |
| 17 | `align-end-vertical` | `align-end-vertical.tsx` | Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes swapped, the long one short and the short one long, then duck again and swap back. | ✅ done |
| 18 | `align-horizontal-distribute-center` | `align-horizontal-distribute-center.tsx` | Spacing by the lines: each box folds away into its own line, the two bare lines bunch up together, spread out again to their proper distance, and only then do the boxes unfold around the middle of them. | ✅ done |
| 19 | `align-horizontal-distribute-end` | `align-horizontal-distribute-end.tsx` | Spacing by the lines: each box folds away into its own line, the two bare lines bunch up together, spread out again to their proper distance, and only then do the boxes unfold off the right of them. | ✅ done |
| 20 | `align-horizontal-distribute-start` | `align-horizontal-distribute-start.tsx` | Spacing by the lines: each box folds away into its own line, the two bare lines bunch up together, spread out again to their proper distance, and only then do the boxes unfold off the left of them. | ✅ done |

## Batch 4 — up to `apple` (53 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 21 | `align-horizontal-justify-center` | `align-horizontal-justify-center.tsx` | Everything is packed around the line in the middle: it swallows both boxes, one from each side, swells for a moment with them inside, and pushes them back out to their places. | ✅ done |
| 22 | `align-horizontal-justify-end` | `align-horizontal-justify-end.tsx` | Everything is packed against the line: it sucks in the two boxes one behind the other, swells for a moment with both inside, and pushes them back out to their places. | ✅ done |
| 23 | `align-horizontal-justify-start` | `align-horizontal-justify-start.tsx` | Everything is packed against the line: it sucks in the two boxes one behind the other, swells for a moment with both inside, and pushes them back out to their places. | ✅ done |
| 24 | `align-horizontal-space-around` | `align-horizontal-space-around.tsx` | Making room on both sides: the two lines close in on the box and squeeze it thin, it heaves them back to where they belong, and relaxes in the middle with the same space on either side. | ✅ done |
| 25 | `align-horizontal-space-between` | `align-horizontal-space-between.tsx` | All the space goes in between: the two boxes reach out from their walls and shut like lift doors, then slide wide open, pressed flat against the walls, and ease back to leave the gap in the middle. | ✅ done |
| 26 | `align-start-horizontal` | `align-start-horizontal.tsx` | Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes swapped, the long one short and the short one long, then duck again and swap back. | ✅ done |
| 27 | `align-start-vertical` | `align-start-vertical.tsx` | Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes swapped, the long one short and the short one long, then duck again and swap back. | ✅ done |
| 28 | `align-vertical-distribute-center` | `align-vertical-distribute-center.tsx` | Spacing by the lines: each box folds away into its own line, the two bare lines bunch up together, spread out again to their proper distance, and only then do the boxes unfold around the middle of them. | ✅ done |
| 29 | `align-vertical-distribute-end` | `align-vertical-distribute-end.tsx` | Spacing by the lines: each box folds away into its own line, the two bare lines bunch up together, spread out again to their proper distance, and only then do the boxes unfold off the bottom of them. | ✅ done |
| 30 | `align-vertical-distribute-start` | `align-vertical-distribute-start.tsx` | Spacing by the lines: each box folds away into its own line, the two bare lines bunch up together, spread out again to their proper distance, and only then do the boxes unfold off the top of them. | ✅ done |
| 31 | `align-vertical-justify-center` | `align-vertical-justify-center.tsx` | Everything is packed around the line in the middle: it swallows both boxes, one from each side, swells for a moment with them inside, and pushes them back out to their places. | ✅ done |
| 32 | `align-vertical-justify-end` | `align-vertical-justify-end.tsx` | Everything is packed against the line: it sucks in the two boxes one behind the other, swells for a moment with both inside, and pushes them back out to their places. | ✅ done |
| 33 | `align-vertical-justify-start` | `align-vertical-justify-start.tsx` | Everything is packed against the line: it sucks in the two boxes one behind the other, swells for a moment with both inside, and pushes them back out to their places. | ✅ done |
| 34 | `align-vertical-space-around` | `align-vertical-space-around.tsx` | Making room on both sides: the two lines close in on the box and squeeze it thin, it heaves them back to where they belong, and relaxes in the middle with the same space on either side. | ✅ done |
| 35 | `align-vertical-space-between` | `align-vertical-space-between.tsx` | All the space goes in between: the two boxes reach out from their walls and shut like lift doors, then slide wide open, pressed flat against the walls, and ease back to leave the gap in the middle. | ✅ done |
| 36 | `ambulance` | `ambulance.tsx` | Lights and siren: a beacon pops up on the cab roof, and the two take turns flashing, the side of the van lit up solid with its cross cut out, then the beacon throwing rays, over and over. | ✅ done |
| 37 | `ampersand` | `ampersand.tsx` | Penmanship: a pen runs back along the ampersand, taking up the ink, then writes it afresh in one flowing stroke and finishes it off with the little crossbar. | ✅ done |
| 38 | `ampersands` | `ampersands.tsx` | Typed at a prompt: the pair is backspaced away one by one, the cursor waits and blinks, and then the two are typed back in, tap, tap. | ✅ done |
| 39 | `amphora` | `amphora.tsx` | squeezed from both sides; the lid pops straight up and tumbles, two puffs of air escape from the mouth, the lid drops back on | ✅ done |
| 40 | `anchor` | `anchor.tsx` | Hauled up on its chain, hangs, is dropped and bites the seabed, throwing up sand on both sides (leaves the frame on purpose) | ✅ done |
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
| 53 | `apple` | `apple.tsx` | chomp, chomp: two bites are taken out of the right side, apple recoils, stem shivers, then the bites slide back out and the edge refills | ✅ done |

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
| 56 | `archive-arrow-up` | `archive-arrow-up.tsx` | the arrow punches up from inside and knocks the lid flying with a puff, then punches again weaker | ✅ done |
| 57 | `archive-x` | `archive-x.tsx` | rejected: the X peels off, the box rattles as the lid fights to open, then the X is stamped back on hard, squashing the box | ✅ done |
| 58 | `armchair` | `armchair.tsx` | someone flops in: squashes hard, legs splay, dust puffs at the feet, eases back up | ✅ done |
| 59 | `armenian-dram` | `armenian-dram.tsx` | Signed by hand: the sign is wiped back to the tip of its arch, a pen comes down and writes it again in one flowing line, up over the top and down to the foot, then strikes the two bars across, slash, slash, and lifts away. | ✅ done |
| 60 | `arrow-big-down` | `arrow-big-down.tsx` | ink fills the hollow arrow from the tail as it is drawn back, it fires as one solid arrow, and the ink runs out through the tip | ✅ done |
| 61 | `arrow-big-down-dash` | `arrow-big-down-dash.tsx` | the dash is a pump handle: two strokes fill the hollow arrow with ink, it shoots off solid, and the ink runs out through the tip | ✅ done |
| 62 | `arrow-big-left` | `arrow-big-left.tsx` | ink fills the hollow arrow from the tail as it is drawn back, it fires as one solid arrow, and the ink runs out through the tip | ✅ done |
| 63 | `arrow-big-left-dash` | `arrow-big-left-dash.tsx` | the dash is a pump handle: two strokes fill the hollow arrow with ink, it shoots off solid, and the ink runs out through the tip | ✅ done |
| 64 | `arrow-big-right` | `arrow-big-right.tsx` | ink fills the hollow arrow from the tail as it is drawn back, it fires as one solid arrow, and the ink runs out through the tip | ✅ done |
| 65 | `arrow-big-right-dash` | `arrow-big-right-dash.tsx` | the dash is a pump handle: two strokes fill the hollow arrow with ink, it shoots off solid, and the ink runs out through the tip | ✅ done |
| 66 | `arrow-big-up` | `arrow-big-up.tsx` | ink fills the hollow arrow from the tail as it is drawn back, it fires as one solid arrow, and the ink runs out through the tip | ✅ done |
| 67 | `arrow-big-up-dash` | `arrow-big-up-dash.tsx` | the dash is a pump handle: two strokes fill the hollow arrow with ink, it shoots off solid, and the ink runs out through the tip | ✅ done |
| 68 | `arrow-down` | `arrow-down.tsx` | thwack: drawn back like a bow, flies down and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 69 | `arrow-down-0-1` | `arrow-down-0-1.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 70 | `arrow-down-1-0` | `arrow-down-1-0.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 71 | `arrow-down-a-z` | `arrow-down-a-z.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 72 | `arrow-down-from-line` | `arrow-down-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 73 | `arrow-down-left` | `arrow-down-left.tsx` | thwack: drawn back like a bow, flies the bottom-left and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |

## Batch 6 — up to `arrow-up-down` (93 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 74 | `arrow-down-narrow-wide` | `arrow-down-narrow-wide.tsx` | tape measures: each bar is tugged and snaps back into its left end, the arrow jolts with each snap, then the bars are pulled out again top to bottom and ease into length | ✅ done |
| 75 | `arrow-down-right` | `arrow-down-right.tsx` | thwack: drawn back like a bow, flies the bottom-right and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 76 | `arrow-down-to-dot` | `arrow-down-to-dot.tsx` | spring plunger: the arrow coils up, shoots down and pokes the dot, which squashes flat and rings out ripples; the arrow recoils | ✅ done |
| 77 | `arrow-down-to-line` | `arrow-down-to-line.tsx` | trampoline: the arrow hops, drops onto the line, which sags into a V and flings it back; a smaller second landing | ✅ done |
| 78 | `arrow-down-up` | `arrow-down-up.tsx` | both arrows draw back and chase each other half way round a loop, bending through the turn, to trade lanes | ✅ done |
| 79 | `arrow-down-wide-narrow` | `arrow-down-wide-narrow.tsx` | tape measures: the bars snap back into their left end, then are pulled out again top to bottom and ease into length | ✅ done |
| 80 | `arrow-down-z-a` | `arrow-down-z-a.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 81 | `arrow-left` | `arrow-left.tsx` | thwack: drawn back like a bow, flies left and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 82 | `arrow-left-from-line` | `arrow-left-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 83 | `arrow-left-right` | `arrow-left-right.tsx` | both arrows draw back and chase each other half way round a loop, bending through the turn, to trade lanes | ✅ done |
| 84 | `arrow-left-to-line` | `arrow-left-to-line.tsx` | trampoline: the arrow drops onto the wall, which bows into a V and flings it back; a smaller second landing | ✅ done |
| 85 | `arrow-right` | `arrow-right.tsx` | thwack: drawn back like a bow, flies right and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 86 | `arrow-right-from-line` | `arrow-right-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 87 | `arrow-right-left` | `arrow-right-left.tsx` | both arrows draw back and chase each other half way round a loop, bending through the turn, to trade lanes | ✅ done |
| 88 | `arrow-right-to-line` | `arrow-right-to-line.tsx` | trampoline: the arrow drops onto the wall, which bows into a V and flings it back; a smaller second landing | ✅ done |
| 89 | `arrow-up` | `arrow-up.tsx` | thwack: drawn back like a bow, flies up and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 90 | `arrow-up-0-1` | `arrow-up-0-1.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 91 | `arrow-up-1-0` | `arrow-up-1-0.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 92 | `arrow-up-a-z` | `arrow-up-a-z.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 93 | `arrow-up-down` | `arrow-up-down.tsx` | both arrows draw back and chase each other half way round a loop, bending through the turn, to trade lanes | ✅ done |

## Batch 7 — up to `astroid` (113 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 94 | `arrow-up-from-dot` | `arrow-up-from-dot.tsx` | geyser: the jet sinks into its vent while the vent rumbles and swells, then erupts, spraying drops to the sides, and bobs like a fountain | ✅ done |
| 95 | `arrow-up-from-line` | `arrow-up-from-line.tsx` | reloaded and released: sucked down behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 96 | `arrow-up-left` | `arrow-up-left.tsx` | thwack: drawn back like a bow, flies to the top-left and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 97 | `arrow-up-narrow-wide` | `arrow-up-narrow-wide.tsx` | tape measures: each bar is tugged and snaps back into its left end, the arrow jolts with each snap, then the bars are pulled out again and ease into length | ✅ done |
| 98 | `arrow-up-right` | `arrow-up-right.tsx` | thwack: drawn back like a bow, flies to the top-right and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 99 | `arrow-up-to-line` | `arrow-up-to-line.tsx` | trampoline: the arrow ducks, leaps up into the line, which bows into a V and flings it back; a smaller second landing | ✅ done |
| 100 | `arrow-up-wide-narrow` | `arrow-up-wide-narrow.tsx` | tape measures: the bars snap back into their left end, then are pulled out again and ease into length | ✅ done |
| 101 | `arrow-up-z-a` | `arrow-up-z-a.tsx` | the arrow is a lever: hauled back and let go, it spins the labels round like a counter wheel (others roll past) until they stop in order | ✅ done |
| 102 | `arrows-from-axis-dashed-horizontal` | `arrows-from-axis-dashed-horizontal.tsx` | lit fuse: the dashes burn down from both ends toward the centre while the arrows tremble, it blows, the arrows are blasted into the edges, squash and rebound, the fuse grows back | ✅ done |
| 103 | `arrows-from-axis-dashed-vertical` | `arrows-from-axis-dashed-vertical.tsx` | lit fuse: the dashes burn down from both ends toward the centre while the arrows tremble, it blows, the arrows are blasted into the edges, squash and rebound, the fuse grows back | ✅ done |
| 104 | `arrows-from-axis-horizontal` | `arrows-from-axis-horizontal.tsx` | Both arrows are swallowed by the axis as it draws in to a stub, it holds its breath, then snaps out and fires an arrow each way | ✅ done |
| 105 | `arrows-from-axis-vertical` | `arrows-from-axis-vertical.tsx` | Both arrows are swallowed by the axis as it draws in to a stub, it holds its breath, then snaps out and fires an arrow each way | ✅ done |
| 106 | `arrows-to-axis-dashed-horizontal` | `arrows-to-axis-dashed-horizontal.tsx` | heat sealer: the arrows clamp down on the dashed axis and hold, the dashes stretch until the gaps close into one seam, then the arrows lift and the dashes spring apart | ✅ done |
| 107 | `arrows-to-axis-dashed-vertical` | `arrows-to-axis-dashed-vertical.tsx` | heat sealer: the arrows clamp down on the dashed axis and hold, the dashes stretch until the gaps close into one seam, then the arrows lift and the dashes spring apart | ✅ done |
| 108 | `arrows-to-axis-horizontal` | `arrows-to-axis-horizontal.tsx` | clap: the arrows wind back and slam into the axis from both sides, flattening it as impact lines burst out, then clap again softer | ✅ done |
| 109 | `arrows-to-axis-vertical` | `arrows-to-axis-vertical.tsx` | clap: the arrows wind back and slam into the axis from both sides, flattening it as impact lines burst out, then clap again softer | ✅ done |
| 110 | `arrows-up-from-line` | `arrows-up-from-line.tsx` | double barrel: both arrows are sucked down behind the line, then fire one after the other; the line twangs with each shot | ✅ done |
| 111 | `asterisk` | `asterisk.tsx` | firework: twists back and curls up tight like a burning fuse, bursts open flinging sparks between its spokes, spins to rest | ✅ done |
| 112 | `asterism` | `asterism.tsx` | turning sky: the three stars wheel clockwise round the triangle, each spinning half a turn into the next one's place, easing to a stop | ✅ done |
| 113 | `astroid` | `astroid.tsx` | boomerang throwing star: cocked back, flung out on one smooth looping flight that shrinks into the distance at the far end, sails home from the other side and drifts past before settling | ✅ done |

## Batch 8 — up to `badge-exclamation-point` (133 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 114 | `at-sign` | `at-sign.tsx` | rope trick: the swirl reels in to the stem while the sign winds back, is cast out round the "a" in one whip, cinches it tight and the sign is yanked back and forth | ✅ done |
| 115 | `atom` | `atom.tsx` | charged up: the nucleus crouches and flares while two electron beads race round the orbits in opposite directions and the whole atom swings a quarter turn like a gyroscope, overshoots and settles | ✅ done |
| 116 | `audio-lines` | `audio-lines.tsx` | the beat drops: every bar sinks to a stub and holds its breath, then the bass kicks them back past their height in a shockwave from the tallest bar, bouncing twice | ✅ done |
| 117 | `audio-lines-off` | `audio-lines-off.tsx` | pulling the plug: the slash lifts off and the cut bars heal whole, the music plays the beat drop, then the slash slices back down and each bar is cut as it passes and shudders dead | ✅ done |
| 118 | `audio-lines-x` | `audio-lines-x.tsx` | muted: the X peels off and the two bars it cramped stretch to full length, the music plays the beat drop, then the X is stamped back, knocking them short, and the hush spreads leftward as each bar shudders dead | ✅ done |
| 119 | `audio-waveform` | `audio-waveform.tsx` | The wave falls quiet to an almost flat ripple, then a voice swells it hump by hump in two syllables | ✅ done |
| 120 | `avocado` | `avocado.tsx` | corked: squeezed, the pit squirts up and jams in the neck, the fruit is shaken hard to free it, the pit drops back into its hollow with a plop and the fruit jiggles | ✅ done |
| 121 | `award` | `award.tsx` | 3, 2, 1 roll up through the medal like a counter; on the 1 it turns to solid metal with the 1 cut out and beams around it | ✅ done |
| 122 | `axe` | `axe.tsx` | lumberjack: heaved back slowly over the shoulder, it hacks down and bites into an unseen log, three wood chips fly off the blade and the handle judders | ✅ done |
| 123 | `axis-3d` | `axis-3d.tsx` | The ticks run back into the corner, a square jumps out and is pulled along the z axis into a solid cube, then pushed flat and back | ✅ done |
| 124 | `azerbaijani-manat` | `azerbaijani-manat.tsx` | A solid coin swallows the sign, the manat is engraved into it, it gleams and twinkles, and the metal opens up to leave the sign | ✅ done |
| 125 | `baby` | `baby.tsx` | bounced on a knee: crouches, bounces up twice squashing on each landing, squeezes its eyes shut and grins wide, then rocks side to side giggling | ✅ done |
| 126 | `backpack` | `backpack.tsx` | The pack unzips from the top and two big eyes in the dark inside look left, look right and blink before it is zipped shut | ✅ done |
| 127 | `bacon` | `bacon.tsx` | the strip sizzles and buckles in the pan, springs up at an angle and lands with a final spit of grease | ✅ done |
| 128 | `badge` | `badge.tsx` | Ink closes in from the rim until the badge is a solid seal, which makes a quarter turn as a gleam crosses it, then it opens up again from the middle. | ✅ done |
| 129 | `badge-cent` | `badge-cent.tsx` | The badge floods solid like a coin, the cent sign is engraved stroke by stroke, a gleam runs across and it twinkles | ✅ done |
| 130 | `badge-check` | `badge-check.tsx` | The badge floods solid, the check is flicked into the metal, a gleam runs across and it twinkles: verified | ✅ done |
| 131 | `badge-dollar-sign` | `badge-dollar-sign.tsx` | The badge floods solid like a coin, the dollar sign is engraved stroke by stroke, a gleam runs across and it twinkles | ✅ done |
| 132 | `badge-euro` | `badge-euro.tsx` | The badge floods solid like a coin, the euro sign is engraved stroke by stroke, a gleam runs across and it twinkles | ✅ done |
| 133 | `badge-exclamation-point` | `badge-exclamation-point.tsx` | Warning beacon: the badge flashes solid three times with the exclamation mark cut out and rays off its corners | ✅ done |

## Batch 9 — up to `bangladeshi-taka` (152 / 2177; `balcony` dropped for now, needs human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 134 | `badge-indian-rupee` | `badge-indian-rupee.tsx` | The badge floods solid like a coin, the rupee sign is engraved stroke by stroke, a gleam runs across and it twinkles | ✅ done |
| 135 | `badge-info` | `badge-info.tsx` | The badge floods solid and the "i" unfolds into three lines of text, then folds back up | ✅ done |
| 136 | `badge-japanese-yen` | `badge-japanese-yen.tsx` | The badge floods solid like a coin, the yen sign is engraved stroke by stroke, a gleam runs across and it twinkles | ✅ done |
| 137 | `badge-minus` | `badge-minus.tsx` | The badge fills up solid, the minus shoots out in white across it, and the ink is cleared away above and below the bar. | ✅ done |
| 138 | `badge-percent` | `badge-percent.tsx` | Price slashed: the badge floods solid, the bar shoots out and cuts it in half, the halves part and clap back together | ✅ done |
| 139 | `badge-plus` | `badge-plus.tsx` | The plus is pressed in, then its arms shoot out and push ink to the rim until the badge is solid round a white plus, which then clears. | ✅ done |
| 140 | `badge-pound-sterling` | `badge-pound-sterling.tsx` | The badge floods solid like a coin, the pound sign is engraved stroke by stroke, a gleam runs across and it twinkles | ✅ done |
| 141 | `badge-question-mark` | `badge-question-mark.tsx` | The hook of the question mark reels down into its dot and springs back out larger in one sweep before it settles. | ✅ done |
| 142 | `badge-russian-ruble` | `badge-russian-ruble.tsx` | The badge floods solid like a coin, the ruble sign is engraved stroke by stroke, a gleam runs across and it twinkles | ✅ done |
| 143 | `badge-swiss-franc` | `badge-swiss-franc.tsx` | The badge floods solid like a coin, the franc sign is engraved stroke by stroke, a gleam runs across and it twinkles | ✅ done |
| 144 | `badge-turkish-lira` | `badge-turkish-lira.tsx` | The badge floods solid like a coin, the lira sign is engraved stroke by stroke, a gleam runs across and it twinkles | ✅ done |
| 145 | `badge-x` | `badge-x.tsx` | The badge floods solid and the X is slashed in with two strokes, each knocking the badge the way it cuts | ✅ done |
| 146 | `baggage-claim` | `baggage-claim.tsx` | The suitcase is lifted high off the trolley and set down hard on it, and the whole trolley gives under the weight. | ✅ done |
| 147 | `ball-wave` | `ball-wave.tsx` | beach ball: pushed under the water (a wave-shaped mask hides what is submerged) and held, let go so it shoots up spinning and splashes to both sides, drops back with a squash and bobs on the swell | ✅ done |
| 148 | `balloon` | `balloon.tsx` | pop!: over-inflated, it strains and trembles past its size, then bursts in a ring of burst lines while the string jumps, and a new one is blown back up from the knot in two breaths and settles | ✅ done |
| 149 | `ban` | `ban.tsx` | The bar winds back, swings half a turn round the ring and slams shut across it. | ✅ done |
| 150 | `banana` | `banana.tsx` | the fruit pops out of its peel, then grows back into place | ✅ done |
| 151 | `bandage` | `bandage.tsx` | The plaster rolls back off a zigzag scratch, which turns into a heart, then rolls back down | ✅ done |
| 152 | `bangladeshi-taka` | `bangladeshi-taka.tsx` | A pen comes down and writes the sign in one line, then strikes the bar | ✅ done |

## Batch 10 — up to `beaker` (169 / 2177; `banknote`, `banknote-check`, `banknote-x` dropped for now, need human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 153 | `banknote-arrow-down` | `banknote-arrow-down.tsx` | Withdrawal: the note goes into the slot and the arrow pulls it out | ✅ done |
| 154 | `banknote-arrow-up` | `banknote-arrow-up.tsx` | Deposit: the arrow drives the note up into the slot and deals out the next one | ✅ done |
| 155 | `barcode` | `barcode.tsx` | a laser line cuts a bright slit down over the stripes and back to the middle, zips shut, and the stripes hop | ✅ done |
| 156 | `barrel` | `barrel.tsx` | A dark slot opens between the hoops and two eyes look left, right, blink | ✅ done |
| 157 | `baseball` | `baseball.tsx` | playing catch: wound back and lobbed off up and to the right, it shrinks into the distance, is fired back along the same arc spinning hard on its seams and smacks into your mitt with a burst of impact lines, recoils and settles | ✅ done |
| 158 | `baseline` | `baseline.tsx` | The letter soaks up the ink of the line and turns bold, then the ink runs back | ✅ done |
| 159 | `basketball` | `basketball.tsx` | Shot up and away, drops through a hoop and net, bounces back | ✅ done |
| 160 | `bath` | `bath.tsx` | running a bath: the tap coughs and splutters, then pours one steady stream into the tub (it runs out from the top when the tap shuts off); the tub settles under the weight of the water, and big bubbles foam up over the rim, swell and pop | ✅ done |
| 161 | `battery` | `battery.tsx` | Charge fills the case from the left, the terminal lights up, and the power is drawn out through it until the battery is empty again. | ✅ done |
| 162 | `battery-charging` | `battery-charging.tsx` | discharge, then charge: the bolt drains out from the top down as the battery sinks, tired; it is plugged in (the terminal sparks) and the bolt refills from the bottom up in three pumps, the battery perking up with each, and the last one makes it jump | ✅ done |
| 163 | `battery-exclamation-point` | `battery-exclamation-point.tsx` | The whole battery flashes solid like an alarm light, the mark jumping in white | ✅ done |
| 164 | `battery-full` | `battery-full.tsx` | The three bars swell one after another into a single charge from wall to wall, the terminal lights up, and the charge parts into three bars again. | ✅ done |
| 165 | `battery-low` | `battery-low.tsx` | The last bar swells into the charge that is left, a third of the case, and blinks twice as a warning. | ✅ done |
| 166 | `battery-medium` | `battery-medium.tsx` | The two bars swell one after the other into a solid charge that stops exactly halfway, then parts into two bars again. | ✅ done |
| 167 | `battery-plus` | `battery-plus.tsx` | Three presses of the plus fill the battery solid, a third each | ✅ done |
| 168 | `beach-ball` | `beach-ball.tsx` | A seal pops up and juggles the ball on its nose | ✅ done |
| 169 | `beaker` | `beaker.tsx` | A drop falls in, the liquid turns dark, surges up and bubbles, then clears | ✅ done |

## Batch 11 — up to `between-horizontal-start` (182 / 2177; `bed`, `bed-double`, `bed-single`, `belarusian-ruble`, `bell-electric`, `bell-minus`, `bell-ring` dropped for now, need human input; `balcony` and the `banknote` trio still wait)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 170 | `bean` | `bean.tsx` | jumping bean: something inside kicks it, so it jerks one way, then the other, crouches and springs clear of the ground (up past the top edge), tumbling a full turn in the air, lands with a squash and rocks to rest | ✅ done |
| 171 | `bean-off` | `bean-off.tsx` | no beans: the slash pulls back and the cuts heal; the jumping bean jerks one way, then the other, crouches and springs up, but the slash slices back down and slams it to the ground, cut again: the whole sign is held squashed under the blow, shivering, before it lets go | ✅ done |
| 172 | `beef` | `beef.tsx` | Seared dark from below, grill marks and steam | ✅ done |
| 173 | `beef-off` | `beef-off.tsx` | Starts to sear, the slash cuts it in two and the heat drains out | ✅ done |
| 174 | `beer` | `beer.tsx` | Dark beer fills the mug and lifts the foam, then it is drunk in two gulps | ✅ done |
| 175 | `beer-off` | `beer-off.tsx` | Beer rises, the slash cuts it in two and it drains away | ✅ done |
| 176 | `bell` | `bell.tsx` | rung: yanked to one side and let go, the bell swings hard from the top of its dome; at every turn the clapper is flung out and whacks the lip, knocking the bell back with a shiver, each strike weaker, until it hangs still | ✅ done |
| 177 | `bell-check` | `bell-check.tsx` | seen: the bell is yanked and rings, the clapper whacking the lip at every turn; mid-ring the check's long stroke pulls back to its short leg and is flicked out again, and the moment it lands the ringing is calmed and the bell glides to rest | ✅ done |
| 178 | `bell-dot` | `bell-dot.tsx` | a notification lands: the dot crouches, hops up and drops back onto the bell with a squash, and the jolt sets it ringing, the clapper whacking the lip at every turn and the bell shivering with each blow | ✅ done |
| 179 | `bell-off` | `bell-off.tsx` | silenced: the slash pulls back and the cuts heal, the bell is yanked and swings; the slash slices down just as it passes upright and it stops dead, cut again: the blow squashes the whole sign, which shivers to a halt, while only the clapper swings on and dies away | ✅ done |
| 180 | `bell-plus` | `bell-plus.tsx` | a reminder is added: the plus is pressed in like a button and springs back out, and the press sets the bell ringing, the clapper whacking the lip at every turn and the bell shivering with each blow | ✅ done |
| 181 | `between-horizontal-end` | `between-horizontal-end.tsx` | a wedge: the chevron winds back and is rammed into the gap, prying the two rows apart (they spread and tip open at its end, clear of its arms); it pulls back out and the rows clack shut | ✅ done |
| 182 | `between-horizontal-start` | `between-horizontal-start.tsx` | a wedge, mirrored: the chevron is rammed in from the left, prying the rows apart, pulls out and they clack shut | ✅ done |

## Batch 12 — up to `bone` (213 / 2177; brings back `balcony`, the `banknote` trio, the beds, `belarusian-ruble`, `bell-electric`, `bell-minus` and `bell-ring`)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 183 | `balcony` | `balcony.tsx` | The two doors part in the middle and swing right out to either side of the doorway, stand wide open for a beat, and are closed again. | ✅ done |
| 184 | `banknote` | `banknote.tsx` | Cash machine slot swallows the note and prints it back out in four jerks | ✅ done |
| 185 | `banknote-check` | `banknote-check.tsx` | The slot takes the note all the way, the check flicks out, the note is handed back | ✅ done |
| 186 | `banknote-x` | `banknote-x.tsx` | The machine spits the note out twice and the X slams down | ✅ done |
| 187 | `bed` | `bed.tsx` | Somebody sleeps in it, the blanket breathing, Zs drifting up | ✅ done |
| 188 | `bed-double` | `bed-double.tsx` | A thick solid cover with a white fold is drawn up from the foot to the pillows in one smooth sweep, lies there for a beat and is turned down again. | ✅ done |
| 189 | `bed-single` | `bed-single.tsx` | Off to sleep: somebody pulls the blanket up, solid, over the whole bed, and their head drops onto the pillow; the head sinks and rises with slow breaths, and with each one a big Z floats up out of the corner. Then the blanket is thrown back and they are up and gone. | ✅ done |
| 190 | `belarusian-ruble` | `belarusian-ruble.tsx` | A pen writes the letter in one line, then strikes the bar | ✅ done |
| 191 | `bell-electric` | `bell-electric.tsx` | school bell: the button is pushed in and held, one pulse of current runs down the wire, the gong rattles hard on its mount in four strikes while the sound wave is kicked out and redrawn on each one; the button pops back up and the ringing dies | ✅ done |
| 192 | `bell-minus` | `bell-minus.tsx` | hushed: the bell is already ringing hard when the minus is jabbed into it like a button; the ringing stops dead with a shudder and the minus springs back out | ✅ done |
| 193 | `bell-ring` | `bell-ring.tsx` | rung with speed lines: both arcs are wiped back as the bell is yanked, then at each turn of the swing the arc on the side it swings toward draws back out while the other is wiped; both end drawn as the swing dies | ✅ done |
| 194 | `between-vertical-end` | `between-vertical-end.tsx` | a wedge, upright: the chevron is rammed up into the gap, prying the two columns apart; it pulls out and they clack shut | ✅ done |
| 195 | `between-vertical-start` | `between-vertical-start.tsx` | a wedge, upright and mirrored: the chevron is rammed down from the top, prying the columns apart, pulls out and they clack shut | ✅ done |
| 196 | `biceps-flexed` | `biceps-flexed.tsx` | the arm winds back and curls as the bicep swells and short lines accent the flex | ✅ done |
| 197 | `binary` | `binary.tsx` | The bits flip one after another, then decode into a big "Hi", and turn back into bits | ✅ done |
| 198 | `binoculars` | `binoculars.tsx` | The barrels open like two eyes, look left and right, blink, stare, close | ✅ done |
| 199 | `biohazard` | `biohazard.tsx` | The core goes dark and the infection creeps out, swelling the whole sign thick and black, then shrinks back | ✅ done |
| 200 | `bird` | `bird.tsx` | songbird: it crouches, hops up leaning forward with a flap (legs trailing), lands with a bob on bending legs, then lifts its head and chirps twice, the beak snapping open and the wing flicking each time | ✅ done |
| 201 | `birdhouse` | `birdhouse.tsx` | A plump bird pops up behind the roof, chirps twice with its beak wide open and ducks | ✅ done |
| 202 | `bitcoin` | `bitcoin.tsx` | mined: a pickaxe swings in and strikes the coin's shoulder twice, sparks flying and the coin knocked back each time; then the fresh coin hops and lands with a glint | ✅ done |
| 203 | `blend` | `blend.tsx` | The overlap turns solid and grows to one full disc as the circles merge, then they part | ✅ done |
| 204 | `blender` | `blender.tsx` | Button pressed, the drink whirls into a dark smoothie that climbs in waves and rattles the lid | ✅ done |
| 205 | `blinds` | `blinds.tsx` | The cord is pulled and the bottom slat rises, picking up the others one by one until they are stacked under the rail; then they all drop back into place. | ✅ done |
| 206 | `blocks` | `blocks.tsx` | building blocks: the loose block is picked up, tumbles a quarter turn in the air and drops back into its spot with a thud; the stack jolts | ✅ done |
| 207 | `bluetooth` | `bluetooth.tsx` | broadcasting: the rune recoils like a transmitter and sends a solid radio wave out of each side, twice | ✅ done |
| 208 | `bluetooth-connected` | `bluetooth-connected.tsx` | paired: the two devices slide away to the edges while the rune broadcasts, then shoot back in and lock on with a click, one after the other | ✅ done |
| 209 | `bluetooth-off` | `bluetooth-off.tsx` | turned off: the slash pulls back and the cuts heal, the rune starts to broadcast, but the slash slices back down and knocks it over; the waves vanish and it wobbles back, cut again | ✅ done |
| 210 | `bluetooth-searching` | `bluetooth-searching.tsx` | Pings right, then left, then hears back on the right (still has the family's small rock) | ✅ done |
| 211 | `bolt` | `bolt.tsx` | torqued: the nut is ratcheted on in two hard cranks, each winding back and snapping round with a jolt, then a final strained twist judders it tight | ✅ done |
| 212 | `bomb` | `bomb.tsx` | the fuse sparks, the bomb bursts into a star and drops back into place | ✅ done |
| 213 | `bone` | `bone.tsx` | fetch!: the bone is cocked back and hurled away along the diagonal, spinning end over end into the distance, comes back spinning and lands with a clatter, a bounce and a rock | ✅ done |

## Batch 13 — up to `book-plus` (233 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 214 | `bone-fracture` | `bone-fracture.tsx` | snap!: the two halves slide together until the break closes and the crack lines are drawn back in; the mended bone is bent into a sharp bow, strains and snaps, the halves flying apart past their places and recoiling while the crack lines shoot out | ✅ done |
| 215 | `book` | `book.tsx` | Three lines of text shoot out of the spine one after another, stop in place across the cover, and are drawn back into the spine. | ✅ done |
| 216 | `book-a` | `book-a.tsx` | The alphabet rolls by on the cover: A, B, C, A | ✅ done |
| 217 | `book-audio` | `book-audio.tsx` | The bars jump with the voice while the progress fills the pages | ✅ done |
| 218 | `book-bookmark` | `book-bookmark.tsx` | The ribbon is pulled out and drops back long and solid | ✅ done |
| 219 | `book-check` | `book-check.tsx` | Ink fills the cover like reading progress, the check flicks on in white, the ink drains | ✅ done |
| 220 | `book-copy` | `book-copy.tsx` | copied: the copy behind is drawn up into the original until the two are one book, the original presses down on it (ka-chunk), and the copy is shoved back out down-left, overshooting while the original recoils | ✅ done |
| 221 | `book-dashed` | `book-dashed.tsx` | The dashes join into a finished dark book with a star on it, then fade back to dashes | ✅ done |
| 222 | `book-down` | `book-down.tsx` | Two arrows dive into the pages, which fill like a progress bar | ✅ done |
| 223 | `book-exclamation-point` | `book-exclamation-point.tsx` | The cover lights up like an alarm twice, the mark jumping in white | ✅ done |
| 224 | `book-headphones` | `book-headphones.tsx` | The cups thump and notes pop up from behind the book on the beat | ✅ done |
| 225 | `book-heart` | `book-heart.tsx` | The heart is pressed like a button, springs up filled solid, beats once more and clears from its middle. | ✅ done |
| 226 | `book-image` | `book-image.tsx` | The sun sets behind the hill, the moon comes and goes, the sun rises | ✅ done |
| 227 | `book-key` | `book-key.tsx` | The key turns over and a star shoots up from behind the book | ✅ done |
| 228 | `book-lock` | `book-lock.tsx` | The shackle swings open and snaps shut, and ink spreads from the lock over the whole cover. | ✅ done |
| 229 | `book-minus` | `book-minus.tsx` | The minus drops into the pages, three books stand on the shelf and are taken away | ✅ done |
| 230 | `book-open` | `book-open.tsx` | Two pages lift off the right side one close behind the other, turn over the spine and settle on the left. | ✅ done |
| 231 | `book-open-check` | `book-open-check.tsx` | finished: the last page lifts and turns over onto the left, passing under the check, the book bumps, then the check is half rubbed out and ticked again with a pop | ✅ done |
| 232 | `book-open-text` | `book-open-text.tsx` | reading on: the right page turns over with its two lines and lands them on the left ones; the new page is blank for a beat, then its lines are written in | ✅ done |
| 233 | `book-plus` | `book-plus.tsx` | The plus drops into the pages and comes back as three books on a shelf | ✅ done |

## Batch 14 — up to `bot-plus` (246 / 2177; `book-up`, `book-up-2`, `book-user`, `bookmark-minus`, `bookmark-x`, `bot-message-square` and `bot-minus` dropped for now, need human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 234 | `book-search` | `book-search.tsx` | The magnifying glass leaves its corner, sweeps across the cover while the book closes up behind it, and back in its place it lights up solid. | ✅ done |
| 235 | `book-text` | `book-text.tsx` | The lines scroll off and a pen writes the title again | ✅ done |
| 236 | `book-type` | `book-type.tsx` | The T tries on fat, handwritten and hollow typefaces | ✅ done |
| 240 | `book-x` | `book-x.tsx` | The X is peeled off and slammed down, turning the cover to ink around it | ✅ done |
| 241 | `bookmark` | `bookmark.tsx` | Drawn up short, drops back in solid ink (saved), the ink runs out of the tail | ✅ done |
| 242 | `bookmark-check` | `bookmark-check.tsx` | Same drop, the check flicks on in white | ✅ done |
| 244 | `bookmark-off` | `bookmark-off.tsx` | Same drop, the slash strikes through the solid ribbon and it drains | ✅ done |
| 245 | `bookmark-plus` | `bookmark-plus.tsx` | Same drop, the plus is pressed in, white | ✅ done |
| 247 | `boom-box` | `boom-box.tsx` | Speakers punch out solid, the box hops and notes jump up on the beat | ✅ done |
| 248 | `bot` | `bot.tsx` | Cocks its head and blinks, then recognises you: smiling eyes and a beeping antenna | ✅ done |
| 249 | `bot-check` | `bot-check.tsx` | Cocks its head, the check flicks and it jumps for joy with a smile | ✅ done |
| 252 | `bot-off` | `bot-off.tsx` | Cocks its head, then the slash strikes and it shuts down: flat eye, antenna hanging, and wakes again | ✅ done |
| 253 | `bot-plus` | `bot-plus.tsx` | The plus is pressed and a baby robot pops out hopping while the big one beams; it folds back into the plus | ✅ done |

## Batch 15 — up to `brackets` (260 / 2177; `bot-x`, `bowling` and `box-dashed` dropped for now, need human input; `book-user`, `bookmark-minus` and `bot-minus` still need human input from batch 14)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 254 | `book-up` | `book-up.tsx` | Two arrows shoot up out of the pages, which fill like a progress bar | ✅ done |
| 255 | `book-up-2` | `book-up-2.tsx` | The arrow shoots out through the gap over the top and a new one rises | ✅ done |
| 256 | `bookmark-x` | `bookmark-x.tsx` | Same drop, the X slams down white and knocks the ink out | ✅ done |
| 257 | `bot-message-square` | `bot-message-square.tsx` | typing a reply: cocks its head like bot and straightens; its eye slits shrink into dots, a third dot pops up between them and the three bounce in a wave, twice, like a chat typing indicator, then the eyes open again | ✅ done |
| 259 | `bottle-wine` | `bottle-wine.tsx` | pouring a glass: it tilts back, is tipped right over onto its side and an arc of wine pours from the mouth; it glugs twice (jerks further over and back), then is stood upright as the last of the stream falls away | ✅ done |
| 260 | `bow-arrow` | `bow-arrow.tsx` | archery: the arrow is drawn back along its line, pulling the string into a V while the limbs flex; it trembles at full draw, then lets fly: the arrow streaks out of the top-right corner at full size (it is allowed out of the frame), the string snaps straight and twangs (the empty bow closes at the grip), and a fresh arrow is nocked and slid in from the lower left | ✅ done |
| 261 | `bowl-chopsticks` | `bowl-chopsticks.tsx` | picking up a bite: the chopsticks clack twice, wide open to tips touching, then reach over to the heap of rice, pinch it by its side and lift it clear of the bowl, hold it a beat, set it back down and let go | ✅ done |
| 263 | `box` | `box.tsx` | The box makes one smooth quarter turn, its front edge going round to the side as the next one comes to the front. | ✅ done |
| 265 | `boxes` | `boxes.tsx` | Stock count: one, two, three, each box hops and turns solid, then the count clears | ✅ done |
| 266 | `boxes-linked` | `boxes-linked.tsx` | Linked: the box that holds the data is solid. The top one lights up and sends a packet down its link: a bead pops out of its bottom corner, runs down the wire, round the bend and across the gap into the bottom box, which is knocked aside and turns solid in its turn; then it answers with a packet up its own link and across into the top box, which is knocked the other way and lights up again. | ✅ done |
| 267 | `boxing-glove` | `boxing-glove.tsx` | POW: drawn back small, then lands in a solid comic burst, white on black | ✅ done |
| 268 | `braces` | `braces.tsx` | Three lines of code are typed between the braces, then they snap shut on it (folded) and open again | ✅ done |
| 269 | `braces-sigma` | `braces-sigma.tsx` | written in: the braces spread while the sigma is quickly rewound along its stroke and written again from its top bar, then they snap shut around it like braces and ease back | ✅ done |
| 270 | `brackets` | `brackets.tsx` | The brackets clap together, then open wide as three values land between them one by one; the values clear and the brackets return. | ✅ done |

## Batch 16 — up to `bubbles` (267 / 2177; `brick-wall`, `brick-wall-fire`, `brick-wall-shield` and `broccoli` dropped at the concept stage, need human input; `brain`, `brain-cog`, `bridge`, `briefcase`, `briefcase-business`, `briefcase-conveyor-belt`, `briefcase-medical`, `briefcase-plus` and `bring-to-front` dropped after review, need human input; the six icons still waiting on human input from batches 14 and 15 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 272 | `brain-circuit` | `brain-circuit.tsx` | the brain draws all its circuits in, holds, then fires them out top to bottom, each pad lighting up big | ✅ done |
| 274 | `brain-off` | `brain-off.tsx` | A thought lights up lobe after lobe until the brain is solid, then the slash cuts it in two and it goes dark | ✅ done |
| 286 | `broom` | `broom.tsx` | Two hard sweeps, each sending crumbs flying off (sweep shared with broom-sparkles) | ✅ done |
| 287 | `broom-sparkles` | `broom-sparkles.tsx` | Swept clean and the sparkles pop back; only the long dead tail cut, now in time with broom | ✅ done |
| 288 | `brush` | `brush.tsx` | flicked paint: the loaded brush is cocked back about its grip and flicked forward, the bristles whipping behind; a fat drop of paint flies off the bristles' tip, thrown low along the floor, and splats into a puddle that sits a beat and then shrinks away | ✅ done |
| 289 | `brush-cleaning` | `brush-cleaning.tsx` | Scrubs up a lather: soap bubbles swell on both sides, float and pop | ✅ done |
| 290 | `bubbles` | `bubbles.tsx` | A bubble swells, pops and is blown again; only the dead tail cut | ✅ done |

## Batch 17 — up to `calendar-arrow-right` (275 / 2177; 8 of 20 shipped. Need human input: `building-complex`, `building-complex-plus` and `cable` dropped at the concept stage; `bug-stop`, `bug-x`, `bus-front`, `cake-slice`, `calendar`, `calendar-1`, `calendar-arrow-down`, `calendar-arrow-left` and `calendar-arrow-right` dropped after review. The icons still waiting on human input from batches 14–16 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 291 | `bug` | `bug.tsx` | Puts on a black coat with white spots, a ladybird, and scurries off | ✅ done |
| 292 | `bug-off` | `bug-off.tsx` | The ladybird scurries until the slash cuts it in two mid-stride, then the coat drains away | ✅ done |
| 293 | `bug-play` | `bug-play.tsx` | Play is pressed solid and the ladybird scurries until it comes back out | ✅ done |
| 296 | `building` | `building.tsx` | Night falls down the tower, the windows light up one by one, then the sun comes up | ✅ done |
| 299 | `bus` | `bus.tsx` | Three passengers pop up in the windows, the bus sinking under each, then it drives over bumps and they get off | ✅ done |
| 302 | `cable-car` | `cable-car.tsx` | The view pulls back: the small cabin glides up its wire over mountain peaks, then closes in again | ✅ done |
| 303 | `cake` | `cake.tsx` | Make a wish: chocolate icing runs down over the cake, solid as far as the wavy line, and the three candles catch, one after another, with big flames; then one breath from the left bends them over and snuffs them out, smoke curls up off the wicks, and while it clears the icing is licked off again. | ✅ done |
| 305 | `calculator` | `calculator.tsx` | three keys light up fat as they are pressed and put digits on the readout; equals knocks the calculator down and the answer runs out | ✅ done |

## Batch 18 — up to `calendar-x-2` (281 / 2177; 6 of 20 shipped. Need human input: `calendar-arrow-up`, `calendar-chevrons-left`, `calendar-chevrons-right`, `calendar-cog`, `calendar-fold`, `calendar-minus`, `calendar-minus-2`, `calendar-plus` and `calendar-plus-2` dropped at the concept stage, because without a base `calendar` motion their only beat is a generic symbol pop or a dart in a corner; `calendar-check-2`, `calendar-clock`, `calendar-days`, `calendar-heart` and `calendar-x-2` dropped after review. The icons still waiting on human input from batches 14–17 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 308 | `calendar-check` | `calendar-check.tsx` | The page is turned, the fresh one fills with ink and the tick is flicked in white | ✅ done |
| 319 | `calendar-off` | `calendar-off.tsx` | A page turns, the next is half way up when the slash strikes it through and it drops back | ✅ done |
| 322 | `calendar-range` | `calendar-range.tsx` | the old range snaps back to its first day, a finger presses the calendar down 1px and drags the range across the first week and on into the next, then lets go | ✅ done |
| 323 | `calendar-search` | `calendar-search.tsx` | The glass goes over the days on the page, first one, then the next, which turns into a big solid square and stays marked as the glass goes back. | ✅ done |
| 324 | `calendar-sync` | `calendar-sync.tsx` | Syncing up: the two round arrows wind back and race each other round, and every time they come half way another page is turned up over the rings, two of them, until the calendar has caught up; the arrows roll to a stop. | ✅ done |
| 325 | `calendar-x` | `calendar-x.tsx` | Page turned and inked like calendar-check, then the X is slashed in white, one stroke after the other | ✅ done |

## Batch 19 — up to `carets-from-axis-dashed-horizontal` (289 / 2177; 8 of 20 shipped. Need human input: `calendars`, `candy`, `candy-cane`, `candy-off`, `cannabis`, `cannabis-off`, `captions-off`, `caravan`, `car-taxi-front` and `card-sim` dropped at the concept stage (no motion specific to the object, no room in a full-frame glyph, an -off whose rows don't match the base, a pitch that repeats car's, a symbol-only roof-sign beat, a slide into an invisible slot); `car-front` dropped while building, because its windscreen is only about 1.5u tall inside the strokes, too small for wipers; `car-battery` dropped after two reviews, because no spark shape between the posts read as electricity (crown, flames, handle, lever). The icons still waiting on human input from batches 14–18 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 328 | `camera` | `camera.tsx` | The lens zooms in on a face that smiles; the shutter goes and the flash turns it all negative | ✅ done |
| 329 | `camera-off` | `camera-off.tsx` | Same zoom and smile, but the slash strikes before the flash and the lens shuts back | ✅ done |
| 330 | `can` | `can.tsx` | opened: the peeled-back lid swings down on its hinge, faster and faster, and slaps shut on the rim; the tin jolts under it, holds a beat, and the lid is yanked back open, the tin lifting a little with the pull | ✅ done |
| 331 | `can-soda` | `can-soda.tsx` | Every shake raises the soda inside until it is full, then a fountain bursts out and it runs empty | ✅ done |
| 337 | `cap` | `cap.tsx` | The cap is pushed up and a face pops out under the peak, looks, smiles, winks, and is covered again | ✅ done |
| 338 | `captions` | `captions.tsx` | roll-up captions: the top line rolls up out of the box as the bottom line moves into its place and a new line is typed in underneath, word by word; it rolls once more, so the box ends on the lines it started with | ✅ done |
| 340 | `car` | `car.tsx` | speed bump: a road appears under the wheels and a hump in it runs in from the front; the front wheel rides up over it, tipping the car back on its rear wheel, then the rear wheel, tipping it forward, and the hump runs out behind as the road fades | ✅ done |
| 346 | `carets-from-axis-dashed-horizontal` | `carets-from-axis-dashed-horizontal.tsx` | Both carets press on the axis, fill with its ink, are shot off solid and the ink runs out of their tips | ✅ done |

## Batch 20 — up to `certificate` (297 / 2177; 8 of 20 shipped, and `carets-from-axis-dashed-horizontal` retimed with its siblings. Need human input: `carets-to-axis-dashed-horizontal`, `carets-to-axis-dashed-vertical`, `carets-to-axis-horizontal` and `carets-to-axis-vertical` dropped at the concept stage (clap, clamp and seal are already arrows-to-axis's, and the mirror of carets-from reads as leaving the axis); `carrot` (corner-to-corner glyph with no room to pull or swing, and a bite or snap breaks it apart); `carton` and `carton-off` (a pour leaves the frame, a shake is can-soda's, a crumple of a one-path box is jelly); `case-lower`, `case-sensitive` and `case-upper` (changing case needs a glyph morph; a hop is generic); `certificate` (stamping the seal repeats calendar-check, the ribbon can only swing ±5°); `cast` dropped after six blind reviews, because no way for the wave to reach the screen read cleanly (bridging the gap, sliding into the frame, shrinking to a dash, fading as an arc). The icons still waiting on human input from batches 14–19 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 347 | `carets-from-axis-dashed-vertical` | `carets-from-axis-dashed-vertical.tsx` | Both carets press on the axis, fill with its ink, are shot off solid and the ink runs out of their tips | ✅ done |
| 348 | `carets-from-axis-horizontal` | `carets-from-axis-horizontal.tsx` | Both carets press on the axis, fill with its ink, are shot off solid and the ink runs out of their tips | ✅ done |
| 349 | `carets-from-axis-vertical` | `carets-from-axis-vertical.tsx` | Both carets press on the axis, fill with its ink, are shot off solid and the ink runs out of their tips | ✅ done |
| 360 | `cassette-tape` | `cassette-tape.tsx` | Both reels spin while the cassette fills with ink like a progress bar, then it is wound back | ✅ done |
| 362 | `castle` | `castle.tsx` | night comes down over the towers, the windows light up one by one, then the gate, then day breaks (stays inside the frame) | ✅ done |
| 363 | `cat` | `cat.tsx` | Ears prick, eyes grow huge and shiny, then the slow cat-kiss blink with a smile | ✅ done |
| 364 | `cctv` | `cctv.tsx` | The camera looks up, switches on with a blinking record light, sweeps down across the scene and returns to its post. | ✅ done |
| 365 | `cctv-off` | `cctv-off.tsx` | The slash pulls back and the camera starts to record and turn, until the slash strikes and it goes dead at once. | ✅ done |

## Batch 21 — up to `chart-no-axes-combined` (313 / 2177; 16 of 20 shipped. Need human input, all dropped at the concept stage: `chart-area` (one closed outline: a fill or wipe is a redraw, a stretch is a scale pulse, and moving its peaks needs a path morph, which is not cross-browser); `chart-bell-curve` (a change of spread needs a non-uniform scale that distorts the stroke, a slide is generic and ringing is a pun on the name); `chart-gantt` (rescheduling is a staggered sideways shift of floating bars, the align-distribute wave, with no dependency lines drawn to cause it); `chart-no-axes-combined` (the trend line floats about 5.6u above the bars and never touches them, so nothing links the two). The icons still waiting on human input from batches 14–20 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 368 | `chart-bar` | `chart-bar.tsx` | Bar chart race: balls reel the bars in to the start line, then race them out with a lead change | ✅ done |
| 369 | `chart-bar-big` | `chart-bar-big.tsx` | Same race with the bars themselves loaded solid with ink | ✅ done |
| 370 | `chart-bar-decreasing` | `chart-bar-decreasing.tsx` | Same balls, bowled out one by one, each running out of steam sooner | ✅ done |
| 371 | `chart-bar-increasing` | `chart-bar-increasing.tsx` | Same balls, bowled out one by one, each further than the last | ✅ done |
| 372 | `chart-bar-stacked` | `chart-bar-stacked.tsx` | Pulled in, then built up part by part: solid first part, second part pushed out of it | ✅ done |
| 374 | `chart-candlestick` | `chart-candlestick.tsx` | Live trading as before, now a candle is solid while its price falls and hollow while it rises | ✅ done |
| 375 | `chart-column` | `chart-column.tsx` | a fat trend arrow is struck over the peak and the columns shoot up under it as it passes | ✅ done |
| 376 | `chart-column-big` | `chart-column-big.tsx` | Both columns drop to the axis and shoot up again solid, the short one first and the tall one past it, and then the ink runs out of them. | ✅ done |
| 377 | `chart-column-decreasing` | `chart-column-decreasing.tsx` | a fat trend arrow comes down and knocks the columns down as it passes | ✅ done |
| 378 | `chart-column-increasing` | `chart-column-increasing.tsx` | a fat trend arrow is struck upward and every column shoots up after it | ✅ done |
| 379 | `chart-column-stacked` | `chart-column-stacked.tsx` | Both stacks drop to the axis and are built again part by part, the lower parts shooting up solid and the upper parts pushed out on top of them. | ✅ done |
| 381 | `chart-line` | `chart-line.tsx` | A data point runs back down the line to the axis, then plots it again in one bold run over the peak and through the dip, and swells on the final high. | ✅ done |
| 382 | `chart-network` | `chart-network.tsx` | The nodes light up solid one after another along the links and a new node joins at the open end | ✅ done |
| 383 | `chart-no-axes-column` | `chart-no-axes-column.tsx` | trend arrow over the peak, columns shoot up under it (matches chart-column) | ✅ done |
| 384 | `chart-no-axes-column-decreasing` | `chart-no-axes-column-decreasing.tsx` | trend arrow comes down and knocks the columns down (matches chart-column-decreasing) | ✅ done |
| 385 | `chart-no-axes-column-increasing` | `chart-no-axes-column-increasing.tsx` | trend arrow struck upward, columns shoot up after it (matches chart-column-increasing) | ✅ done |

## Batch 22 — up to `chevron-first` (321 / 2177; 8 of 20 shipped after two blind rounds. Need human input, all dropped at the concept stage: `chart-no-axes-gantt` (like chart-gantt: rescheduling is a sideways shift of floating bars with nothing drawn to cause it); `chart-quadrant` (dots moving between quadrants have no cause, and a shuffle of identical dots is invisible); `chart-scatter` (3u dots changing value read as flicker or drift); `cheese` (a bite is apple's mask, a cut can't heal, smell lines are generic flow); `chef-hat` (full-height, and the crown and walls are one path, so a puff is a whole-icon squash); `cherry` (the cherries touch each other and both frame edges, so they can't swing or clack); `chess-bishop`, `chess-king`, `chess-knight`, `chess-pawn`, `chess-queen` and `chess-rook` (full-height pieces: no room to lift, hop or topple, and a sideways slide is generic). The icons still waiting on human input from batches 14–21 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 388 | `chart-pie` | `chart-pie.tsx` | The slice pops out as before, now filling up solid from its tip | ✅ done |
| 390 | `chart-radar` | `chart-radar.tsx` | scored again: the profile is pulled in along the spokes to half its size, holds, then each corner shoots back out along its own spoke to its score, one after another round the web from the top, the outline stretching after it | ✅ done |
| 392 | `chart-spline` | `chart-spline.tsx` | a marker reels the curve in to its first point, then plots it again over the hump and dip up to the end | ✅ done |
| 393 | `check` | `check.tsx` | The stroke is flicked out so hard that sparks fly off both sides | ✅ done |
| 394 | `check-check` | `check-check.tsx` | Two flicks one after the other, each with its own sparks | ✅ done |
| 395 | `check-line` | `check-line.tsx` | Same flick and sparks over the line | ✅ done |
| 405 | `chevron-down` | `chevron-down.tsx` | The chevron draws back, then shoots down with a long shaft streaming out behind it, a full arrow for a moment, and the shaft is reeled in as it returns. | ✅ done |
| 406 | `chevron-first` | `chevron-first.tsx` | Two pages are leafed forward, then the chevron rushes back and sweeps them up onto page one | ✅ done |

## Batch 23 — up to `chevrons-to-axis-horizontal` (338 / 2177; 17 of 20 shipped. Need human input, dropped after review: `chevrons-down-up-offset` and `chevrons-right-left-offset` (the two chevrons' lanes overlap by 2u: any move forward brings the arms level into a zigzag, turning them in place makes them cross, and drawing them back reads as moving the wrong way); `chevrons-left-right-ellipsis` (identical 2px dots shifted one place look the same before and after at 24px; fading them, swallowing them into a chevron's tip and shoving them along with the chevron all read as a shimmer or a lump on the chevron); the icons still waiting on human input from batches 14–22 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 407 | `chevron-last` | `chevron-last.tsx` | Two pages are leafed back, then the chevron rushes on and sweeps them up onto the last one | ✅ done |
| 408 | `chevron-left` | `chevron-left.tsx` | The chevron draws back, then shoots to the left with a long shaft streaming out behind it, a full arrow for a moment, and the shaft is reeled in as it returns. | ✅ done |
| 409 | `chevron-right` | `chevron-right.tsx` | The chevron draws back, then shoots to the right with a long shaft streaming out behind it, a full arrow for a moment, and the shaft is reeled in as it returns. | ✅ done |
| 410 | `chevron-up` | `chevron-up.tsx` | The chevron draws back, then shoots up with a long shaft streaming out behind it, a full arrow for a moment, and the shaft is reeled in as it returns. | ✅ done |
| 411 | `chevrons-down` | `chevrons-down.tsx` | Runway lights: a third chevron joins and they light up in sequence, twice | ✅ done |
| 412 | `chevrons-down-up` | `chevrons-down-up.tsx` | Fold: lines of text show, the chevrons clap shut into an X over them | ✅ done |
| 414 | `chevrons-from-axis-dashed-horizontal` | `chevrons-from-axis-dashed-horizontal.tsx` | The axis bursts open into thick solid block(s) and throws the chevrons outward, then closes | ✅ done |
| 415 | `chevrons-from-axis-dashed-vertical` | `chevrons-from-axis-dashed-vertical.tsx` | The axis bursts open into thick solid block(s) and throws the chevrons outward, then closes | ✅ done |
| 416 | `chevrons-from-axis-horizontal` | `chevrons-from-axis-horizontal.tsx` | The axis bursts open into thick solid block(s) and throws the chevrons outward, then closes | ✅ done |
| 417 | `chevrons-from-axis-vertical` | `chevrons-from-axis-vertical.tsx` | The axis bursts open into thick solid block(s) and throws the chevrons outward, then closes | ✅ done |
| 418 | `chevrons-left` | `chevrons-left.tsx` | Runway lights: a third chevron joins and they light up in sequence, twice | ✅ done |
| 419 | `chevrons-left-right` | `chevrons-left-right.tsx` | Unfold: close into a diamond, spring apart and lines of text open between them | ✅ done |
| 421 | `chevrons-right` | `chevrons-right.tsx` | Runway lights: a third chevron joins and they light up in sequence, twice | ✅ done |
| 422 | `chevrons-right-left` | `chevrons-right-left.tsx` | Fold: lines of text show, the chevrons clap shut into an X over them | ✅ done |
| 424 | `chevrons-to-axis-dashed-horizontal` | `chevrons-to-axis-dashed-horizontal.tsx` | The axis rises like dough, the chevrons press it flat from both sides | ✅ done |
| 425 | `chevrons-to-axis-dashed-vertical` | `chevrons-to-axis-dashed-vertical.tsx` | The axis rises like dough, the chevrons press it flat from both sides | ✅ done |
| 426 | `chevrons-to-axis-horizontal` | `chevrons-to-axis-horizontal.tsx` | The axis rises like dough, the chevrons press it flat from both sides | ✅ done |

## Batch 24 — up to `circle-check-big` (353 / 2177; 15 of 20 shipped after four blind rounds. Need human input: `chocolate-bar` (full-height bar drawn as one path: snapping a square off can't heal for the loop, pushing it up out of the wrapper opens a gap and repeats amphora's pop, a bite is apple's), `church` (no bell is drawn, a door swing is a 4u hinge castle already owns, and buildings don't move), `cinema` (pressing the play triangle is the play icon's beat, a screen flicker is generic, and the audience isn't drawn) and `circle` (a spin is invisible, a press squash is jelly with no room to dip, a compass redraw is generic), all dropped at the concept stage; `chevrons-up` dropped after review, because the one-slot march read as a twitch in all four rounds, retimed, as a slower rigid belt and with the new chevron kept clear (its siblings chevrons-down, -left and -right are left as batch 23 shipped them). The icons still waiting on human input from batches 14–23 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 427 | `chevrons-to-axis-vertical` | `chevrons-to-axis-vertical.tsx` | The axis rises like dough, the chevrons press it flat from both sides | ✅ done |
| 429 | `chevrons-up-down` | `chevrons-up-down.tsx` | Unfold: close into a diamond, spring apart and lines of text open between them | ✅ done |
| 432 | `cigarette` | `cigarette.tsx` | tapping off the ash: held by the filter, the cigarette is tapped twice, its lit end jerking down; on the second tap the ash at the tip breaks off and falls away, fading, while the smoke curls up; then a new tip of ash builds back up round the end, starting as a short stroke | ✅ done |
| 433 | `cigarette-off` | `cigarette-off.tsx` | put out: the slash pulls back and the cigarette heals whole; it is tapped like cigarette and lifted for a second tap, but the slash strikes back through it, slamming it flat, and the smoke is snuffed, both wisps flying off the top at once; only then does the smoke curl slowly back | ✅ done |
| 436 | `circle-arrow-down` | `circle-arrow-down.tsx` | Direction sign lights up solid and white arrows stream through it | ✅ done |
| 437 | `circle-arrow-down-left-exit` | `circle-arrow-down-left-exit.tsx` | Breaking out: shut inside the closed ring, the arrow smashes through the wall and bits fly | ✅ done |
| 438 | `circle-arrow-down-right-exit` | `circle-arrow-down-right-exit.tsx` | Breaking out: shut inside the closed ring, the arrow smashes through the wall and bits fly | ✅ done |
| 439 | `circle-arrow-left` | `circle-arrow-left.tsx` | Direction sign lights up solid and white arrows stream through it | ✅ done |
| 440 | `circle-arrow-right` | `circle-arrow-right.tsx` | Direction sign lights up solid and white arrows stream through it | ✅ done |
| 441 | `circle-arrow-up` | `circle-arrow-up.tsx` | Direction sign lights up solid and white arrows stream through it | ✅ done |
| 442 | `circle-arrow-up-left-exit` | `circle-arrow-up-left-exit.tsx` | Breaking out: shut inside the closed ring, the arrow smashes through the wall and bits fly | ✅ done |
| 443 | `circle-arrow-up-right-exit` | `circle-arrow-up-right-exit.tsx` | Breaking out: shut inside the closed ring, the arrow smashes through the wall and bits fly | ✅ done |
| 444 | `circle-bounce` | `circle-bounce.tsx` | the bounce again: the ball hangs at the top of its flight, falls back down beside its trail faster and faster, eating the trail up until it is gone, hits the floor and squashes, then flies back up to its place, slowing, while the trail is drawn out again from its start behind it | ✅ done |
| 445 | `circle-check` | `circle-check.tsx` | The tick is flicked and the badge bursts solid with a white tick | ✅ done |
| 446 | `circle-check-big` | `circle-check-big.tsx` | The big tick is flicked out and the badge bursts solid with a white tick | ✅ done |

## Batch 25 — up to `circle-fading-check` (370 / 2177; 17 of 20 shipped after four blind rounds. Need human input, all dropped at the concept stage: `circle-dot` (a record or radio dot: a spin is invisible with the dot centred in a round ring, a select is a 4px dot popping, a record-light swell becomes an inner ring merging with the outline); `circle-divide` (the bar can only stretch or be redrawn and the 2px dots be shoved up and down, which reads as flicker; a bar stretched to the ring reads as θ); `circle-equal` (= has no action: sliding the bars apart is a generic slide, changing their lengths and levelling them reads as "the lines change length", tilting them into a wedge means nothing). The icons still waiting on human input from batches 14–24 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 447 | `circle-chevron-down` | `circle-chevron-down.tsx` | The chevron pulls a chevron-shaped sheet of ink across the ring, white on black, then it clears | ✅ done |
| 448 | `circle-chevron-left` | `circle-chevron-left.tsx` | The chevron pulls a chevron-shaped sheet of ink across the ring, white on black, then it clears | ✅ done |
| 449 | `circle-chevron-right` | `circle-chevron-right.tsx` | The chevron pulls a chevron-shaped sheet of ink across the ring, white on black, then it clears | ✅ done |
| 450 | `circle-chevron-up` | `circle-chevron-up.tsx` | The chevron pulls a chevron-shaped sheet of ink across the ring, white on black, then it clears | ✅ done |
| 451 | `circle-chevrons-down` | `circle-chevrons-down.tsx` | Road sign lights up solid and big white chevrons flash on in sequence, twice | ✅ done |
| 452 | `circle-chevrons-left` | `circle-chevrons-left.tsx` | Road sign lights up solid and big white chevrons flash on in sequence, twice | ✅ done |
| 453 | `circle-chevrons-right` | `circle-chevrons-right.tsx` | Road sign lights up solid and big white chevrons flash on in sequence, twice | ✅ done |
| 454 | `circle-chevrons-up` | `circle-chevrons-up.tsx` | Road sign lights up solid and big white chevrons flash on in sequence, twice | ✅ done |
| 455 | `circle-dashed` | `circle-dashed.tsx` | The dashes draw back, then chase each other round the ring and stretch until they join into one whole circle, which holds for a beat and breaks up into dashes again. | ✅ done |
| 456 | `circle-dashed-check` | `circle-dashed-check.tsx` | done: the tick is pulled part way back toward its corner and pressed down, then flicked out, kicking up, and the flick seals the pending ring: its dashes stretch forward until they meet and the ring is whole; it holds, then breaks back into dashes | ✅ done |
| 458 | `circle-dollar-sign` | `circle-dollar-sign.tsx` | The dollar sign is written again in one bold sweep, its bar strikes down through it, and the rim of the coin stands out thick with the blow before both settle. | ✅ done |
| 460 | `circle-dot-dashed` | `circle-dot-dashed.tsx` | The dashes chase each other round the ring until they join into a whole circle, the dot swells into a big solid one as if selected, and then both settle back. | ✅ done |
| 461 | `circle-ellipsis` | `circle-ellipsis.tsx` | the dots swing into a column, each runs out into a menu line, one entry is picked, and it folds up again | ✅ done |
| 463 | `circle-euro` | `circle-euro.tsx` | The euro sign is written again in one bold sweep, its bar strikes across it, and the rim of the coin stands out thick with the blow before both settle. | ✅ done |
| 464 | `circle-exclamation-point` | `circle-exclamation-point.tsx` | A lit fuse: a spark burns down the stem to the dot, which bangs and fills the circle solid, then clears from the middle | ✅ done |
| 465 | `circle-fading-arrow-up` | `circle-fading-arrow-up.tsx` | ring whirls as a loader, then ink floods up and white arrows stream up through it (circle-arrow-up) | ✅ done |
| 466 | `circle-fading-check` | `circle-fading-check.tsx` | ring whirls, the tick is flicked and the badge bursts solid with a white tick (circle-check) | ✅ done |

## Batch 26 — up to `circle-letter-p-off` (389 / 2177; 19 of 20 shipped after five blind rounds. Need human input: `circle-letter-p-off`, dropped after review, because while the slash crosses the flooded button the white P under it reads as a scrambled B or R, and letting go before the slash reaches the P makes the strike too fast to see. The icons still waiting on human input from batches 14–25 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 467 | `circle-fading-play` | `circle-fading-play.tsx` | the fading ring whirls once as a loader while the triangle fills, then kick and thick progress band as in circle-play | ✅ done |
| 468 | `circle-fading-plus` | `circle-fading-plus.tsx` | pressing the plus whirls the ring while it fills with ink from the bottom; the white plus jumps, then it clears | ✅ done |
| 469 | `circle-gauge` | `circle-gauge.tsx` | needle drops to zero, is floored round filling the dial solid, shivers at the stop, eases back and the dial empties (gauge) | ✅ done |
| 470 | `circle-letter-a` | `circle-letter-a.tsx` | tapped: like an answer button being picked, the letter is pushed in, and as it bottoms out the button inverts, the letter showing through in reverse, and the ink spreads out to fill it solid to the rim; it holds, selected, then lets go: the letter turns back at once and the ink drains out into the rim | ✅ done |
| 471 | `circle-letter-b` | `circle-letter-b.tsx` | tapped: circle-letter-a's tap with the B | ✅ done |
| 472 | `circle-letter-c` | `circle-letter-c.tsx` | tapped: circle-letter-a's tap with the C | ✅ done |
| 473 | `circle-letter-d` | `circle-letter-d.tsx` | tapped: circle-letter-a's tap with the D | ✅ done |
| 474 | `circle-letter-e` | `circle-letter-e.tsx` | tapped: circle-letter-a's tap with the E | ✅ done |
| 475 | `circle-letter-f` | `circle-letter-f.tsx` | tapped: circle-letter-a's tap with the F | ✅ done |
| 476 | `circle-letter-g` | `circle-letter-g.tsx` | tapped: circle-letter-a's tap with the G | ✅ done |
| 477 | `circle-letter-h` | `circle-letter-h.tsx` | tapped: circle-letter-a's tap with the H | ✅ done |
| 478 | `circle-letter-i` | `circle-letter-i.tsx` | tapped: circle-letter-a's tap with the I | ✅ done |
| 479 | `circle-letter-j` | `circle-letter-j.tsx` | tapped: circle-letter-a's tap with the J | ✅ done |
| 480 | `circle-letter-k` | `circle-letter-k.tsx` | tapped: circle-letter-a's tap with the K | ✅ done |
| 481 | `circle-letter-l` | `circle-letter-l.tsx` | tapped: circle-letter-a's tap with the L | ✅ done |
| 482 | `circle-letter-m` | `circle-letter-m.tsx` | tapped: circle-letter-a's tap with the M | ✅ done |
| 483 | `circle-letter-n` | `circle-letter-n.tsx` | tapped: circle-letter-a's tap with the N | ✅ done |
| 484 | `circle-letter-o` | `circle-letter-o.tsx` | tapped: circle-letter-a's tap with the O | ✅ done |
| 485 | `circle-letter-p` | `circle-letter-p.tsx` | tapped: circle-letter-a's tap with the P | ✅ done |

## Batch 27 — up to `circle-pound-sterling` (407 / 2177; 18 of 20 shipped after four blind rounds. Need human input, both dropped at the concept stage: `circle-pause` (‖ has no action of its own: the bars can only slide, stretch, lean or be pressed, which reads as a nudge, a pulse or a wobble, a freeze is invisible, and turning them into the play triangle needs a third edge and changes the icon); `circle-percent` (like circle-divide: the slash can only be redrawn or tilted and the 2px dots shoved, which reads as flicker, and swapping the dots round the centre runs them into the slash's ends). The icons still waiting on human input from batches 14–26 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 486 | `circle-letter-q` | `circle-letter-q.tsx` | tapped: circle-letter-a's tap with the Q | ✅ done |
| 487 | `circle-letter-r` | `circle-letter-r.tsx` | tapped: circle-letter-a's tap with the R | ✅ done |
| 488 | `circle-letter-s` | `circle-letter-s.tsx` | tapped: circle-letter-a's tap with the S | ✅ done |
| 489 | `circle-letter-t` | `circle-letter-t.tsx` | tapped: circle-letter-a's tap with the T | ✅ done |
| 490 | `circle-letter-u` | `circle-letter-u.tsx` | tapped: circle-letter-a's tap with the U | ✅ done |
| 491 | `circle-letter-v` | `circle-letter-v.tsx` | tapped: circle-letter-a's tap with the V | ✅ done |
| 492 | `circle-letter-w` | `circle-letter-w.tsx` | tapped: circle-letter-a's tap with the W | ✅ done |
| 493 | `circle-letter-x` | `circle-letter-x.tsx` | tapped: circle-letter-a's tap with the X | ✅ done |
| 494 | `circle-letter-y` | `circle-letter-y.tsx` | tapped: circle-letter-a's tap with the Y | ✅ done |
| 495 | `circle-letter-z` | `circle-letter-z.tsx` | tapped: circle-letter-a's tap with the Z | ✅ done |
| 496 | `circle-list` | `circle-list.tsx` | flicked: the ring is a round window onto a long list: the rows are pulled down a little, then scroll up three rows and coast to a stop, each row fading out whole as it nears the top of the window while the next rows fade in from the bottom | ✅ done |
| 497 | `circle-minus` | `circle-minus.tsx` | fills solid, then three presses each take a third of the ink away | ✅ done |
| 498 | `circle-off` | `circle-off.tsx` | slash pulled back, the ring closes and lights up solid; the slash slices the light in two and it goes out along the cut | ✅ done |
| 501 | `circle-person-arms-spread` | `circle-person-arms-spread.tsx` | The arms sink as the ring opens and runs down with them, then sweep up as the ring closes at the top, and come to rest spread wide. | ✅ done |
| 502 | `circle-pile` | `circle-pile.tsx` | a solid cue ball breaks the pile, the balls fly apart and roll back into a pile (3.5u overflow on purpose) | ✅ done |
| 503 | `circle-play` | `circle-play.tsx` | the triangle fills solid and kicks, then a thick progress band runs all round inside the ring and clears after itself | ✅ done |
| 504 | `circle-plus` | `circle-plus.tsx` | three presses each add a third of ink until it is full, then it clears | ✅ done |
| 505 | `circle-pound-sterling` | `circle-pound-sterling.tsx` | The pound sign is written again in one bold sweep, its two bars strike across it, and the rim of the coin stands out thick with the blow before both settle. | ✅ done |

## Batch 28 — up to `clipboard-clock` (413 / 2177; 6 of 20 shipped after four blind rounds. Need human input, dropped at the concept stage: `circle-slash` (a short slash in a ring can only be redrawn, tilted or slid, and ban owns the stamp and the deadbolt), `circle-slash-2` (a corner-to-corner slash over a whole ring has nothing to interrupt, so retracting and re-striking it is a slash leaving and coming back for no reason), `circle-small` (a bare circle, like `circle`), `circle-stop` (like circle-pause, the square has no action of its own), `clef-alto`, `clef-bass` and `clef-treble` (no staff is drawn, a beat bob is a generic music wiggle and writing the clef is a redraw), `clipboard-clock` (a corner clock with 1.7u hands); dropped after review: `circle-power` (the ring whirling round the pressed stem read as a loading spinner turning into letters, and a press with the stem leaping back was a few pixels), `circle-x` (the head shake was a barely visible wiggle, the stamp's lifted, turned X read as circle-slash), `circle-question-mark` (in four rounds every lean was called timid or a wiggle, and turning the hook alone left it off its dot), `citrus` (the juice read as specks or a blob and the squeeze as the icon shrinking, since a scale thins the strokes), `clipboard` and `clipboard-check` (the clip pushed into the board read as a tab pressed like a button, and there is no room to lift it open). The icons still waiting on human input from batches 14–27 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 511 | `circle-speed-lines` | `circle-speed-lines.tsx` | The ring is drawn back and gathers its speed lines in, then shoots forward with the lines streaming away behind it until they come to rest. | ✅ done |
| 512 | `circle-star` | `circle-star.tsx` | star after star bursts out of the middle: black fills the ring, a white one shines, the plain one turns up in its wake | ✅ done |
| 514 | `circle-user` | `circle-user.tsx` | Inside the still frame the person ducks down until just the top of the head shows, comes back up filling solid, head first with the shoulders just behind, stays lit for a beat, then the ink drains back to the outline | ✅ done |
| 515 | `circle-user-round` | `circle-user-round.tsx` | Inside the still frame the person ducks down until just the top of the head shows, comes back up filling solid, head first with the shoulders just behind, stays lit for a beat, then the ink drains back to the outline | ✅ done |
| 517 | `circuit-board` | `circuit-board.tsx` | each trace runs into its pad, which lights up solid, holds and fires the current back out to the edge | ✅ done |
| 519 | `clapperboard` | `clapperboard.tsx` | action!: the clapper stick is raised a touch, then slammed shut about its hinge until it lies flat on the board; the clack knocks the slate down, it stays shut a beat and the stick is lifted back open | ✅ done |

## Batch 29 — up to `clock-7` (424 / 2177; 11 of 20 shipped after three blind rounds. Need human input, all dropped at the concept stage, because the base `clipboard` (dropped in batch 28) has no motion for them to share: `clipboard-paste` and `clipboard-copy` (the arrow can only be drawn back and shot out of, or into, the slot in the board's side, which is circle-arrow-out's mechanism, and copy alone is a generic dart); `clipboard-pen` and `clipboard-pen-line` (writing needs ink that must vanish again for the loop, so it is a redraw or a fade, and without ink the pen only wiggles or taps); `clipboard-list` (2px bullets can't carry a story, rewriting the rows is a redraw and circle-list owns the scroll); `clipboard-minus`, `clipboard-plus`, `clipboard-x` and `clipboard-type` (a centre symbol on a still board can only pop, spin in, be stamped or be struck, batch 18's generic symbol beat). The icons still waiting on human input from batches 14–28 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 535 | `clock` | `clock.tsx` | hands race round while a whole night falls over the dial, hands white in the dark, and sinks away | ✅ done |
| 536 | `clock-1` | `clock-1.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |
| 537 | `clock-10` | `clock-10.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |
| 538 | `clock-11` | `clock-11.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |
| 539 | `clock-12` | `clock-12.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |
| 540 | `clock-2` | `clock-2.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |
| 541 | `clock-3` | `clock-3.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |
| 542 | `clock-4` | `clock-4.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |
| 543 | `clock-5` | `clock-5.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |
| 544 | `clock-6` | `clock-6.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |
| 545 | `clock-7` | `clock-7.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |

## Batch 30 — up to `cloud-hail` (438 / 2177; 14 of 20 shipped after four blind rounds. Need human input, all dropped at the concept stage: `closed-caption` (the CC letters have no action: typing them is a redraw, a press-and-flood repeats circle-letter's, and roll-up is captions'); `cloud` (one soft outline drawn as one path: a drift is a generic slide across a full-width frame, a billow needs stand-ins with a non-uniform scale, which reads as jelly or shrinking, and a bob is a generic bounce); `cloud-backup` (the history arrow is two arcs of different radii and a line round no single centre, so turning it sweeps through the cloud's outline, and redrawing it is a redraw); `cloud-cog` (an 8-tooth cog's turn is invisible at 24px); `cloud-fog` (the mist lines can only slide past each other or be wiped through, and lowering the cloud onto them is a causeless sag); `cloud-hail` (the hailstones are 2px dots and there is no ground for them to bounce off). The icons still waiting on human input from batches 14–29 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 546 | `clock-8` | `clock-8.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |
| 547 | `clock-9` | `clock-9.tsx` | hands race round while a night falls over the dial, hands white in the dark (matches clock) | ✅ done |
| 548 | `clock-arrow-down` | `clock-arrow-down.tsx` | the arrow jabs down, hands whirl backward and the night is driven down across the dial | ✅ done |
| 549 | `clock-arrow-left` | `clock-arrow-left.tsx` | the arrow jabs left, hands whirl backward and the night is driven left | ✅ done |
| 550 | `clock-arrow-right` | `clock-arrow-right.tsx` | the arrow jabs right, hands whirl on and the night is driven right | ✅ done |
| 551 | `clock-arrow-up` | `clock-arrow-up.tsx` | the arrow jabs up, hands whirl on and the night is driven up | ✅ done |
| 552 | `clock-check` | `clock-check.tsx` | a night passes over the dial, then the tick is flicked out as the hands land | ✅ done |
| 553 | `clock-exclamation-point` | `clock-exclamation-point.tsx` | a night passes, then the ! springs to attention and stamps | ✅ done |
| 554 | `clock-fading` | `clock-fading.tsx` | same night over the fading dial | ✅ done |
| 555 | `clock-plus` | `clock-plus.tsx` | the plus is pressed and one more night passes over the dial | ✅ done |
| 559 | `cloud-check` | `cloud-check.tsx` | the tick is flicked and the cloud fills up solid (saved), then clears over the top | ✅ done |
| 561 | `cloud-download` | `cloud-download.tsx` | Downloading: the cloud fills up solid from the top while one white arrow after another streams down through the ink; then the ink runs out of the bottom and the last arrow is let down into place (cloud-upload the other way round) | ✅ done |
| 562 | `cloud-drizzle` | `cloud-drizzle.tsx` | drizzle: column after column, left, middle, right, the drops stream down two places at a steady rain speed, new drops growing out of the cloud and the lowest shrinking away at the foot of the column, never fading | ✅ done |
| 563 | `cloud-exclamation-point` | `cloud-exclamation-point.tsx` | the cloud pulls the mark up inside, then strikes it down like a bolt and kicks up with the shot | ✅ done |

## Batch 31 — up to `columns-2` (453 / 2177; 15 of 20 shipped after six blind rounds. Need human input: `cloudy` (two clouds: the only motions are a parallax drift, a generic slide in a full-width frame as with `cloud`, or a bob or billow, which reads as jelly); `clover` (the four-leaf outline is one path filling the frame and the stem runs corner to corner, so a sway or twirl throws it out of the frame and the leaves can't fold); `club` (a card suit has no action: a spin means nothing, a slam is a whole-icon squash, a flip is fake 3D); `coins` (two overlapping coins fill the frame, a flat spin is invisible or fake 3D, and the 4u "1" numerals are too small to strike); all dropped at the concept stage; and `coffee`, dropped after four blind reviews: the steam lines are only 2u long, so any swap of old steam for new passed through dots, a fade read as a grey smudge, and the full-height mug has too little room for a clunk that sells it. The icons still waiting on human input from batches 14–30 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 566 | `cloud-lightning` | `cloud-lightning.tsx` | thunderstorm: the cloud rumbles from side to side while its bolt is drawn up into it until it is gone; the empty cloud holds a beat, then the bolt cracks down out of it in an instant, the cloud jumps with the thunderclap, and the bolt flickers off and on twice | ✅ done |
| 567 | `cloud-moon` | `cloud-moon.tsx` | Peekaboo at night (cloud-sun's story): the cloud drifts up over the moon until it is gone, and as it drifts back off, there is the full moon with a big smile, two stars coming out beside it; it winks, and then the shadow slides back over it and it is a crescent again. | ✅ done |
| 568 | `cloud-moon-rain` | `cloud-moon-rain.tsx` | Peekaboo at night (cloud-sun's story): the rain cloud, its drops hanging under it, drifts up over the moon until it is gone, and as it drifts back off, there is the full moon with a big smile, two stars coming out beside it; it winks, and then the shadow slides back over it and it is a crescent again. | ✅ done |
| 569 | `cloud-off` | `cloud-off.tsx` | the cloud heals, fills solid with white arrows streaming up; the slash stops the upload and the ink drains along the cut | ✅ done |
| 570 | `cloud-rain` | `cloud-rain.tsx` | it pours: drizzle's dash flow with long streaks, each column's streaks running down two places, draining into the foot while the next grows out of the cloud | ✅ done |
| 571 | `cloud-rain-wind` | `cloud-rain-wind.tsx` | driving rain, lashed by a gust: the wind drops and the streaks fall a little straighter, then a gust whips them 16° further over about their tops where they leave the cloud; they flutter there, pressed over, and swing slowly back as it dies | ✅ done |
| 572 | `cloud-snow` | `cloud-snow.tsx` | the flakes pile up into a snowman under the cloud, hat dropping on last; he melts and it snows on | ✅ done |
| 573 | `cloud-sun` | `cloud-sun.tsx` | peekaboo: the cloud covers the sun, and as it drifts off the sun pops up from behind it with a smiling face and beaming rays | ✅ done |
| 574 | `cloud-sun-rain` | `cloud-sun-rain.tsx` | same peekaboo as cloud-sun, changed with it to keep the siblings together | ✅ done |
| 575 | `cloud-sync` | `cloud-sync.tsx` | arrows chase round, running white through the cloud as it fills solid, then it clears | ✅ done |
| 576 | `cloud-upload` | `cloud-upload.tsx` | arrow shoots in, cloud goes solid with white arrows streaming up through it, the next arrow is raised | ✅ done |
| 580 | `code` | `code.tsx` | every kind of bracket typed in turn: < > { } ( ) [ ] < > | ✅ done |
| 581 | `code-xml` | `code-xml.tsx` | tags typed one by one, <b> <p> <a>, then the slash is struck down: closed | ✅ done |
| 583 | `cog` | `cog.tsx` | The cog winds back a little, then ratchets round in four hard clicks, one tooth at a time. | ✅ done |
| 585 | `columns-2` | `columns-2.tsx` | solid columns drop in one by one with a thud, only the gutters stay white, then fall out through the floor | ✅ done |

## Batch 32 — up to `copy` (460 / 2177; 7 of 20 shipped after four blind rounds. Need human input: `columns-3-cog` (an 8-tooth corner cog's turn is invisible at 24px, as with cloud-cog, so it would be columns-3 with a still badge); `combine` (the top-right brackets have no clear role, and merging them, darting the arrow into the square or carrying the top-left square along the arrow all need a three-step plot or move a same-size copy of a square); `command` (a one-path ⌘ with no action: a press is a dip or a shrink, a quarter turn spins a 4-fold-symmetric shape, tracing the loops is a redraw); `component` (four identical diamonds: a quarter turn of the group spins a symmetric figure, and pulling them apart and snapping them back is biohazard's burst); `cone` (a full-frame geometric solid: a spin about its axis is invisible, tipping throws the apex out of the frame, a press is a squash pulse); `construction` (the stub posts carry no lamps to flash, the full-width barrier can't be set down or rocked without a causeless bump, and marching the stripes reads as a loading bar); `contact` and `contact-round` (a page flip is fake 3D or a same-size copy, a swing from the rings is a ≤5° tilt in a full frame, peekaboo is circle-user's and a scroll is circle-list's); `container` (a full-frame isometric box with no room to lift or drop and its doors on a skewed face); all dropped at the concept stage; and, dropped after review, `columns-4` (the dividers are 4.5u apart, so any drag bunched them into a grey barcode), `columns-3` (after two designs its dividers still doubled against the walls and each other), and `columns-2-plus-left` and `columns-2-plus-right` (after two designs and four rounds, a tapped plus read as a pulse, and pushing it in through the wall to knock the divider parked the divider beside the far wall, where it doubled into one bar). The icons still waiting on human input from batches 14–31 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 593 | `compass` | `compass.tsx` | the needle looks one way, then another, whirls round, stops on its bearing and the dial lights up solid: found | ✅ done |
| 595 | `computer` | `computer.tsx` | the screen flickers on with the happy start-up face, which blinks and grins; picture shrinks back to a line | ✅ done |
| 596 | `concierge-bell` | `concierge-bell.tsx` | three slaps on the plunger, and sound waves ring out from both shoulders each time | ✅ done |
| 602 | `contrast` | `contrast.tsx` | the half disc goes solid, its negative fans out on the other side, and the two swap over and back | ✅ done |
| 603 | `cookie` | `cookie.tsx` | chomp: the crumbs fly back in and the bite closes into a whole cookie, it is tipped back, then a bite is chomped out of its edge in one go, the cookie jerks and the crumbs spray out of the hole | ✅ done |
| 604 | `cooking-pot` | `cooking-pot.tsx` | soup fills the pot, white bubbles rise through it and the lid clatters three times | ✅ done |
| 605 | `copy` | `copy.tsx` | two lines are typed on the page, select-all sweeps over them, and the solid copy is pulled off and laid down (new base for copy-*) | ✅ done |

## Batch 33 — 20 agents in parallel, by family instead of alphabetically (712 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 275 | `briefcase` | `briefcase.tsx` | The handle is pushed in and a written document shoots up out of the top, is read, drops back, handle comes up (paper leaves the frame on purpose) | ✅ done |
| 276 | `briefcase-business` | `briefcase-business.tsx` | Handle pushed in like briefcase, a chart shoots up and its three bars climb, then it drops back | ✅ done |
| 277 | `briefcase-conveyor-belt` | `briefcase-conveyor-belt.tsx` | The rollers turn and the belt carries the case off at one end while the next one comes in at the other and stops exactly in its place. | ✅ done |
| 278 | `briefcase-medical` | `briefcase-medical.tsx` | Handle pushed in like briefcase, a big solid heart shoots up and beats twice with the cross | ✅ done |
| 279 | `briefcase-plus` | `briefcase-plus.tsx` | Handle pushed in like briefcase, a blank page shoots up and every press of the plus adds a line | ✅ done |
| 302 | `calendar` | `calendar.tsx` | two months fly by: the page's corner is picked up and the leaf swings up over the rings, then the next one, each tugging the calendar up | ✅ done |
| 303 | `calendar-1` | `calendar-1.tsx` | the page and its 1 are turned up over the rings; a new 1 drops from under the header onto the fresh page with a thud | ✅ done |
| 304 | `calendar-arrow-down` | `calendar-arrow-down.tsx` | the arrow lifts a little, then plunges as the last page swings back down from the rings and slaps flat | ✅ done |
| 305 | `calendar-arrow-left` | `calendar-arrow-left.tsx` | the arrow draws back, then darts left as the last page swings back down and slaps flat | ✅ done |
| 306 | `calendar-arrow-right` | `calendar-arrow-right.tsx` | the arrow draws back, then darts right as the page is turned up to the next one | ✅ done |
| 307 | `calendar-arrow-up` | `calendar-arrow-up.tsx` | the arrow dips, then shoots up and throws the page up over the rings | ✅ done |
| 309 | `calendar-check-2` | `calendar-check-2.tsx` | One more day done: the page is turned up over the rings and the new day fills up with ink; the tick is flicked, and its flick writes a big white tick right across the page; then the ink runs down and away. | ✅ done |
| 310 | `calendar-chevrons-left` | `calendar-chevrons-left.tsx` | the chevrons draw back and rush left while two pages in a row swing back down | ✅ done |
| 311 | `calendar-chevrons-right` | `calendar-chevrons-right.tsx` | the chevrons draw back and rush right while two pages in a row are turned up | ✅ done |
| 312 | `calendar-clock` | `calendar-clock.tsx` | the clock's hands race round and each full turn of the long one turns a page up over the rings, two in a row, tugging the calendar up | ✅ done |
| 752 | `file` | `file.tsx` | The corner of the page is peeled wide open, two lines of text run out across it, and they run off again as the corner folds back. | ✅ done |
| 753 | `file-archive` | `file-archive.tsx` | the zip pull runs up the page, is yanked down and the page falls open behind it in a deep dark V, then the seam closes tooth by tooth | ✅ done |
| 754 | `file-axis-3d` | `file-axis-3d.tsx` | a square fills the corner of the axes, is pulled out into a solid 3D cube, folds back into the origin and the axes shoot out again | ✅ done |
| 755 | `file-badge` | `file-badge.tsx` | the ribbon rolls up as the medal is lifted, the medal slams down and turns solid, light shoots across the page and the ribbon tails drop open | ✅ done |
| 756 | `file-box` | `file-box.tsx` | the lid pops straight up off the box, showing the dark inside, hangs there and drops back on with a thud | ✅ done |
| 757 | `file-braces` | `file-braces.tsx` | a solid ball of data swells between the braces and shoves them apart, then they clamp down and squeeze it out of existence | ✅ done |
| 758 | `file-braces-corner` | `file-braces-corner.tsx` | as file-braces: a ball of data swells between the braces, then they clamp shut on it | ✅ done |
| 759 | `file-chart-column` | `file-chart-column.tsx` | Bar chart race: the bars fatten up and a big number runs through the chart from left to right, each bar shooting up as the last one falls away; then they slim down on today's values. | ✅ done |
| 760 | `file-chart-column-increasing` | `file-chart-column-increasing.tsx` | Built up storey by storey: the bars drop to nothing and a solid staircase is raised out of the foot of the page instead, wall to wall, one step at a time: all of it goes up, then the last two steps again, then the last one alone to the top. It stands there, sinks back, and the three bars shoot up in its place. | ✅ done |
| 761 | `file-chart-line` | `file-chart-line.tsx` | Plotted: a solid data point swells at the end of the line and runs back down it, swallowing it, then races forward again through the dip and up to the high, plotting the line behind it while the area under it fills in solid; then the ink sinks away and the point goes back into the tip. | ✅ done |
| 762 | `file-chart-pie` | `file-chart-pie.tsx` | the slice is pressed in, turns solid and shoots out of the pie, which kicks back; it hangs out and slides home | ✅ done |
| 763 | `file-check` | `file-check.tsx` | the tick is flicked out and approval floods the page solid from the tick outward, tick and fold left white, then the ink runs off the same way | ✅ done |
| 764 | `file-check-corner` | `file-check-corner.tsx` | as file-check: the corner tick is flicked out and the page floods solid from it, then clears outward | ✅ done |
| 765 | `file-clock` | `file-clock.tsx` | The clock's hands run back a full turn as the page's outline breaks up into dashes, then sweep forward and draw the page in again. | ✅ done |
| 766 | `file-code` | `file-code.tsx` | the brackets draw apart and slam together into one solid diamond, sparks fly off in all directions, then it opens back into code | ✅ done |
| 832 | `folder` | `folder.tsx` | The front leans open, a page drops in from above and vanishes behind it, the folder claps shut with a thud (stray cut in the back edge and thick front fixed) | ✅ done |
| 833 | `folder-archive` | `folder-archive.tsx` | Unzipped: the pull runs up the teeth, the folder swings open along the zip like a jacket, falls shut and is zipped back down with a thud | ✅ done |
| 834 | `folder-bookmark` | `folder-bookmark.tsx` | Saved: the ribbon is reeled up into the top edge, shoots back down longer and solid with a jolt, then the ink drains up | ✅ done |
| 835 | `folder-check` | `folder-check.tsx` | The check is flicked and from its corner ink floods the whole folder, leaving the check white, then drains | ✅ done |
| 836 | `folder-clock` | `folder-clock.tsx` | The clock's hands run back a full turn as the folder's outline breaks up into dashes, then sweep forward and draw the folder in again. | ✅ done |
| 837 | `folder-closed` | `folder-closed.tsx` | The front leans open, a page slides up out of it, drops back in, the folder claps shut with a thud | ✅ done |
| 838 | `folder-code` | `folder-code.tsx` | The brackets part, a text cursor blinks between them, leans over and becomes the slash of </>, then they close | ✅ done |
| 839 | `folder-cog` | `folder-cog.tsx` | The cog ratchets three clicks and winds a page up out of the folder notch by notch, then spins back and the page drops in | ✅ done |
| 840 | `folder-dot` | `folder-dot.tsx` | The folder pops open, the dot shoots out like a ball, hangs in the air and drops back in as it claps shut | ✅ done |
| 841 | `folder-down` | `folder-down.tsx` | The folder opens, the arrow leaps out, dives straight back in behind the front and the folder slams shut on it | ✅ done |
| 842 | `folder-git` | `folder-git.tsx` | git log: the commit turns upright, the folder opens and its history is pulled up out of it on the line, then drops back in | ✅ done |
| 843 | `folder-git-2` | `folder-git-2.tsx` | The commit rides its branch back into the main line, which swells solid, and a solid commit shoots back out along the branch | ✅ done |
| 844 | `folder-heart` | `folder-heart.tsx` | The heart thumps twice, solid on each beat, and each thump sends a little heart floating up out of the folder | ✅ done |
| 845 | `folder-input` | `folder-input.tsx` | The arrow backs out through the gap, charges inside and the gate drops shut behind it, then opens to let it back to the door | ✅ done |
| 846 | `folder-kanban` | `folder-kanban.tsx` | The finished card is pulled up out of the folder, the others hop one column on and resize, a new card drops into the first | ✅ done |
| 847 | `folder-key` | `folder-key.tsx` | The key is wound back and turned hard over, the front of the folder drops wide open on the click, then it shuts and the key turns home. | ✅ done |
| 848 | `folder-lock` | `folder-lock.tsx` | The shackle springs open and a page sneaks out of the folder, but the lock snaps shut, turns solid and yanks it back | ✅ done |
| 849 | `folder-minus` | `folder-minus.tsx` | The minus fans out into a pile of three and two are whisked up out of the folder, each tugging it, until one is left | ✅ done |
| 899 | `git-branch` | `git-branch.tsx` | the tip commit runs back down its branch into the base commit, then splits off it and races out again, pulling the branch behind it | ✅ done |
| 900 | `git-branch-minus` | `git-branch-minus.tsx` | the minus jabs into the base commit and the branch is sucked back into the trunk; the minus slides home as it regrows | ✅ done |
| 901 | `git-branch-plus` | `git-branch-plus.tsx` | same run back while the plus is lifted and tilted; the plus slams down and the blow shoots the new commit and branch out | ✅ done |
| 902 | `git-commit-horizontal` | `git-commit-horizontal.tsx` | What is in this commit? It opens up on its line and shows the diff, a plus and then a minus, snaps shut again, solid for a moment: committed | ✅ done |
| 903 | `git-commit-vertical` | `git-commit-vertical.tsx` | What is in this commit? It opens up on its line and shows the diff, a plus and then a minus, snaps shut again, solid for a moment: committed | ✅ done |
| 904 | `git-compare` | `git-compare.tsx` | both commits draw back, then race round the loop and trade places | ✅ done |
| 905 | `git-compare-arrows` | `git-compare-arrows.tsx` | both arrows draw back to their own commit, then shoot round the corner and knock the opposite commit back | ✅ done |
| 906 | `git-fork` | `git-fork.tsx` | the two copies slide together and sink into the original; one commit climbs out and splits in two along the bar | ✅ done |
| 907 | `git-graph` | `git-graph.tsx` | the newest commits roll back (left into the one below, right onto the trunk), then climb out again one after the other | ✅ done |
| 908 | `git-merge` | `git-merge.tsx` | Merged: the branch's commit fills up and its load drops down the line and round the bend into the merge commit, which swells up solid with it and gets its white check; then it goes back to size | ✅ done |
| 909 | `git-merge-conflict` | `git-merge-conflict.tsx` | the commit runs up to merge, rams the X aside, and the X snaps back and throws it home | ✅ done |
| 910 | `git-pull-request` | `git-pull-request.tsx` | the line draws back into its commit, then shoots across the gap, plugs into the base commit, which is knocked back and lights up | ✅ done |
| 966 | `handbag` | `handbag.tsx` | The handle is laid down and picked up again, and the bag fills solid as it is lifted. | ✅ done |
| 1098 | `letter-a` | `letter-a.tsx` | The letter is rewritten in bold, down the left leg, down the right leg, and across to lock them together, then slims back to its normal weight. | ✅ done |
| 1099 | `letter-b` | `letter-b.tsx` | The letter is rewritten in bold, down the stem, round the top bowl, round the bottom bowl, then slims back to its normal weight. | ✅ done |
| 1100 | `letter-c` | `letter-c.tsx` | The letter is rewritten in bold, round the open curve in one sweep, then slims back to its normal weight. | ✅ done |
| 1101 | `letter-d` | `letter-d.tsx` | The letter is rewritten in bold, down the stem, then round the bowl and home, then slims back to its normal weight. | ✅ done |
| 1102 | `letter-e` | `letter-e.tsx` | The letter is rewritten in bold, down the stem, then out along the three arms, top, middle, bottom, then slims back to its normal weight. | ✅ done |
| 1103 | `letter-f` | `letter-f.tsx` | The letter is rewritten in bold, down the stem, then out along the long arm and the short one, then slims back to its normal weight. | ✅ done |
| 1104 | `letter-g` | `letter-g.tsx` | The letter is rewritten in bold, round the curve, then up and in along the bar, then slims back to its normal weight. | ✅ done |
| 1105 | `letter-h` | `letter-h.tsx` | The letter is rewritten in bold, down one post, down the other, and across to bridge them, then slims back to its normal weight. | ✅ done |
| 1106 | `letter-i` | `letter-i.tsx` | The letter is rewritten in bold, straight down in one stroke, then slims back to its normal weight. | ✅ done |
| 1107 | `letter-j` | `letter-j.tsx` | The letter is rewritten in bold, down the stem and round the hook, then slims back to its normal weight. | ✅ done |
| 1108 | `letter-k` | `letter-k.tsx` | The letter is rewritten in bold, down the stem, out along the arm, out along the leg, then slims back to its normal weight. | ✅ done |
| 1109 | `letter-l` | `letter-l.tsx` | The letter is rewritten in bold, down the stem, then round the corner and along the foot, then slims back to its normal weight. | ✅ done |
| 1110 | `letter-m` | `letter-m.tsx` | The letter is rewritten in bold, up, down, up, down, each stroke landing before the next, then slims back to its normal weight. | ✅ done |
| 1111 | `letter-n` | `letter-n.tsx` | The letter is rewritten in bold, up, down the diagonal, up again, then slims back to its normal weight. | ✅ done |
| 1112 | `letter-o` | `letter-o.tsx` | The letter is rewritten in bold, round the ring from the top, one full lap, then slims back to its normal weight. | ✅ done |
| 1113 | `letter-p` | `letter-p.tsx` | The letter is rewritten in bold, down the stem, then round the bowl and back in, then slims back to its normal weight. | ✅ done |
| 1114 | `letter-q` | `letter-q.tsx` | The letter is rewritten in bold, round the ring from the top, then out through it for the tail, then slims back to its normal weight. | ✅ done |
| 1115 | `letter-r` | `letter-r.tsx` | The letter is rewritten in bold, down the stem, round the bowl, and out along the leg, then slims back to its normal weight. | ✅ done |
| 1116 | `letter-s` | `letter-s.tsx` | The letter is rewritten in bold, through both bends in one sweep, then slims back to its normal weight. | ✅ done |
| 1118 | `letter-t` | `letter-t.tsx` | The letter is rewritten in bold, down the stem, then out to both ends of the bar, then slims back to its normal weight. | ✅ done |
| 1119 | `letter-u` | `letter-u.tsx` | The letter is rewritten in bold, down one side, round the bowl and up the other, then slims back to its normal weight. | ✅ done |
| 1120 | `letter-v` | `letter-v.tsx` | The letter is rewritten in bold, down to the point and up again, then slims back to its normal weight. | ✅ done |
| 1121 | `letter-w` | `letter-w.tsx` | The letter is rewritten in bold, down, up, down, up, each stroke landing before the next, then slims back to its normal weight. | ✅ done |
| 1122 | `letter-x` | `letter-x.tsx` | The letter is rewritten in bold, one stroke down, then the other slashed across it, then slims back to its normal weight. | ✅ done |
| 1123 | `letter-y` | `letter-y.tsx` | The letter is rewritten in bold, down one arm, up the other, then down the stem, then slims back to its normal weight. | ✅ done |
| 1124 | `letter-z` | `letter-z.tsx` | The letter is rewritten in bold, along the top, down the slope, along the base, then slims back to its normal weight. | ✅ done |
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
| 1157 | `list-indent-decrease` | `list-indent-decrease.tsx` | Shift tab, twice: the middle row goes bold and is found two levels in, the chevron turns into a solid pointer, hooks on to it and with two hard tugs pulls it out, one level and then another, back to the margin. | ✅ done |
| 1158 | `list-indent-increase` | `list-indent-increase.tsx` | Tab, tab: the middle row is picked and goes bold, the chevron turns into a solid pointer, and with two hard knocks it shoves the row in, one level and then another; then it lets the row back out. | ✅ done |
| 1159 | `list-minus` | `list-minus.tsx` | the minus jabs the middle row off the list, the outer rows close the gap, then part as the row slides back in | ✅ done |
| 1186 | `luggage` | `luggage.tsx` | Seen the world: the suitcase is painted solid black and with every trip another sticker is slapped onto it, a heart, a star and a round one; then the paint runs off and it is ready for the next holiday. | ✅ done |
| 1240 | `message-circle` | `message-circle.tsx` | Says hi: the message comes in and spells it out, a big H, an i, and an exclamation mark that lands so hard the bubble drops with it; then the word pops away and the bubble is blank again. | ✅ done |
| 1241 | `message-circle-check` | `message-circle-check.tsx` | Sent, delivered, read: the tick is flicked in as the message goes out, a second tick joins it, and then the bubble floods with ink round the two of them, white on solid: they have seen it. The ink opens from the middle and only the one tick is left. | ✅ done |
| 1242 | `message-circle-code` | `message-circle-code.tsx` | A slash is struck between the brackets and drives them apart, making the full sign for code, then runs out as they close again. | ✅ done |
| 1243 | `message-circle-dashed` | `message-circle-dashed.tsx` | A draft gets sent: the text is typed while the bubble is still a sketch, then the outline seals itself all the way round, and the moment it closes the message turns to solid ink: sent. The ink clears and the outline breaks up into a new draft. | ✅ done |
| 1244 | `message-circle-dashed-check` | `message-circle-dashed-check.tsx` | Approved: the tick is flicked so hard that it runs on into the outline, up at the corner, and from there the line seals itself both ways round the draft; where the two ends meet, at the tail, ink wells up and fills it, white tick on solid. Then it drains back out through the tail and the outline breaks up into dashes again. | ✅ done |
| 1245 | `message-circle-exclamation-point` | `message-circle-exclamation-point.tsx` | SHOUTING: the bubble draws breath and bursts into the spiky balloon of a comic-book yell with the exclamation mark fat inside it, then yells again, louder, white on solid ink, before it calms down. | ✅ done |
| 1246 | `message-circle-heart` | `message-circle-heart.tsx` | The heart is pressed like a button, springs up filled solid, beats once more and clears from its middle. | ✅ done |
| 1247 | `message-circle-more` | `message-circle-more.tsx` | The three dots hop one after another while the message is typed, three lines of text are written out, and they run back into the dots. | ✅ done |
| 1248 | `message-circle-off` | `message-circle-off.tsx` | Muted: the slash pulls out, the bubble heals and starts to say hi, like message-circle, an H, an i, but the slash strikes through it and shuts it up in the middle of the word. | ✅ done |
| 1249 | `message-circle-plus` | `message-circle-plus.tsx` | The plus is pressed in, the bubble moves up to make room, and a second bubble springs up beside it, then ducks away again. | ✅ done |
| 1250 | `message-circle-question-mark` | `message-circle-question-mark.tsx` | Hmm... got it! The bubble goes dark while it thinks, a white question mark left alone in it; its hook closes up into a light bulb, which flickers once and shines out white with rays all round; then day comes back with the next question. | ✅ done |
| 1673 | `shopping-bag` | `shopping-bag.tsx` | A parcel drops in through the open top, the bag gives under its weight and fills up solid with its handle white, and then the ink sinks out of it. | ✅ done |
| 1674 | `shopping-basket` | `shopping-basket.tsx` | The handles fold open, two parcels drop in one after the other, the handles close, and the basket stands there solid and full for a beat before it clears. | ✅ done |
| 1675 | `shopping-cart` | `shopping-cart.tsx` | Two parcels drop into the cart one after the other, each making it dip, the basket fills up solid, and then the ink sinks out of it. | ✅ done |
| 1676 | `shopping-cart-minus` | `shopping-cart-minus.tsx` | Take that out again, and that: two parcels drop into the cart with a thump; the minus draws back and jabs, and one is kicked out over the rim, jabs again, and the other one goes too, and the cart, lighter each time, hops off the floor. | ✅ done |
| 1677 | `shopping-cart-plus` | `shopping-cart-plus.tsx` | Add to cart, and again: the plus is pressed and a parcel drops into the cart, pressed again and there are two, each landing with a thump; the cart is shoved off so hard that it rears up on its back wheel, and when it slams down, both fly out again. | ✅ done |
| 1732 | `square` | `square.tsx` | The square closes up to a small one at its top left corner and is dragged back out to full size. | ✅ done |
| 1733 | `square-activity` | `square-activity.tsx` | On the monitor: the screen is switched on and lights up from the middle, solid black, with the heartbeat in white, and the trace runs along, beat after beat after beat; then it is switched off, the picture collapses into a line, and the last beat stays on the glass. | ✅ done |
| 1734 | `square-arrow-down` | `square-arrow-down.tsx` | Direction sign lights up solid and white arrows stream through it the way it points | ✅ done |
| 1735 | `square-arrow-down-enter` | `square-arrow-down-enter.tsx` | Come in: the arrow is drawn out, darts in through the opening, the doors slide shut and the box lights up solid around a white arrow | ✅ done |
| 1736 | `square-arrow-down-exit` | `square-arrow-down-exit.tsx` | Breaking out: the opening slides shut on the arrow, it crouches and smashes out past the wall, bits fly and the box is knocked back | ✅ done |
| 1737 | `square-arrow-down-left` | `square-arrow-down-left.tsx` | Direction sign lights up solid and white arrows stream through it the way it points | ✅ done |
| 1738 | `square-arrow-down-left-enter` | `square-arrow-down-left-enter.tsx` | Come in: the arrow is drawn out, darts in through the opening, the doors slide shut and the box lights up solid around a white arrow | ✅ done |
| 1739 | `square-arrow-down-left-exit` | `square-arrow-down-left-exit.tsx` | Breaking out: the opening slides shut on the arrow, it crouches and smashes out past the wall, bits fly and the box is knocked back | ✅ done |
| 1740 | `square-arrow-down-right` | `square-arrow-down-right.tsx` | Direction sign lights up solid and white arrows stream through it the way it points | ✅ done |
| 1741 | `square-arrow-down-right-enter` | `square-arrow-down-right-enter.tsx` | Come in: the arrow is drawn out, darts in through the opening, the doors slide shut and the box lights up solid around a white arrow | ✅ done |
| 1742 | `square-arrow-down-right-exit` | `square-arrow-down-right-exit.tsx` | Breaking out: the opening slides shut on the arrow, it crouches and smashes out past the wall, bits fly and the box is knocked back | ✅ done |
| 1743 | `square-arrow-left` | `square-arrow-left.tsx` | Direction sign lights up solid and white arrows stream through it the way it points | ✅ done |
| 1744 | `square-arrow-left-enter` | `square-arrow-left-enter.tsx` | Come in: the arrow is drawn out, darts in through the opening, the doors slide shut and the box lights up solid around a white arrow | ✅ done |
| 1745 | `square-arrow-left-exit` | `square-arrow-left-exit.tsx` | Breaking out: the opening slides shut on the arrow, it crouches and smashes out past the wall, bits fly and the box is knocked back | ✅ done |
| 1758 | `square-asterisk` | `square-asterisk.tsx` | winds back tight, bursts, its six spokes flying out to the walls, and a fresh asterisk blooms from the centre | ✅ done |
| 1759 | `square-axis-dashed-horizontal` | `square-axis-dashed-horizontal.tsx` | perforated: the axis is wound back dash by dash while the halves close into one whole square; the dashes are then punched through it one by one and the halves break apart, jump clear and ease back | ✅ done |
| 1760 | `square-axis-dashed-vertical` | `square-axis-dashed-vertical.tsx` | perforated: the axis is wound back dash by dash while the halves close into one whole square; the dashes are then punched through it one by one and the halves break apart, jump clear and ease back | ✅ done |
| 1761 | `square-axis-horizontal` | `square-axis-horizontal.tsx` | cut in two: the axis draws back while the halves close into one whole square; then it slices across from the left like a blade and the halves spring apart, jump clear and ease back | ✅ done |
| 1762 | `square-axis-vertical` | `square-axis-vertical.tsx` | cut in two: the axis draws back while the halves close into one whole square; then it slices down from the top like a blade and the halves spring apart, jump clear and ease back | ✅ done |
| 1763 | `square-bookmark` | `square-bookmark.tsx` | Marked: the ribbon is drawn up into the top edge until only its forked tail shows, then it drops right down the page in solid ink, twice as long, and jolts it, like the bookmarks; it slides back up to its mark and the ink runs out through the tail. The ribbon runs on above the edge and is clipped there, so that sliding it changes its length. | ✅ done |
| 1764 | `square-bottom-dashed-scissors` | `square-bottom-dashed-scissors.tsx` | the dashed bottom heals into a whole line and two snips of the scissors cut the gaps back in | ✅ done |
| 1765 | `square-chart-gantt` | `square-chart-gantt.tsx` | a "today" line is dragged back, unrolling the bars, then time runs forward and the bars fill in behind it (cleaner exit) | ✅ done |
| 1766 | `square-check` | `square-check.tsx` | tick is flicked out and the box bursts solid with a white tick (circle twin) | ✅ done |
| 1767 | `square-check-big` | `square-check-big.tsx` | tick is flicked out through the corner and the box bursts solid with a white tick (circle twin) | ✅ done |
| 1768 | `square-chevron-down` | `square-chevron-down.tsx` | ink is dragged down behind the chevron, white one follows, ink sweeps off (circle-chevron-down's twin) | ✅ done |
| 1769 | `square-chevron-left` | `square-chevron-left.tsx` | ink is dragged left behind the chevron, white one follows, ink sweeps off (circle twin) | ✅ done |
| 1770 | `square-chevron-right` | `square-chevron-right.tsx` | ink is dragged right behind the chevron, white one follows, ink sweeps off (circle twin) | ✅ done |
| 1771 | `square-chevron-up` | `square-chevron-up.tsx` | ink is dragged up behind the chevron, white one follows, ink sweeps off (circle twin) | ✅ done |
| 1772 | `square-chevrons-down` | `square-chevrons-down.tsx` | road sign floods solid downward, two big white chevrons flash in sequence twice (circle twin) | ✅ done |
| 1773 | `square-chevrons-left` | `square-chevrons-left.tsx` | road sign floods solid leftward, two big white chevrons flash in sequence twice (circle twin) | ✅ done |
| 1774 | `square-chevrons-right` | `square-chevrons-right.tsx` | road sign floods solid rightward, two big white chevrons flash in sequence twice (circle twin) | ✅ done |
| 1775 | `square-chevrons-up` | `square-chevrons-up.tsx` | road sign floods solid upward, two big white chevrons flash in sequence twice (circle twin) | ✅ done |
| 1776 | `square-code` | `square-code.tsx` | the brackets are squeezed shut into a diamond, a slash is struck between them (</>) and the box bursts wider to make room, then it all closes up | ✅ done |
| 1777 | `square-dashed` | `square-dashed.tsx` | marching ants: like a live selection, the dashes march clockwise round the outline and glide to a stop a quarter of the way round, where they fit the original again | ✅ done |
| 1778 | `square-dashed-bottom` | `square-dashed-bottom.tsx` | marching ants: the dashed stretch runs one whole lap clockwise round the box, spreading over half the outline on the way and closing up as it glides back into the bottom | ✅ done |
| 1779 | `square-dashed-bottom-code` | `square-dashed-bottom-code.tsx` | as square-code: diamond, then </> bursts the box wider and stretches its dashed bottom edge apart, then it closes up | ✅ done |
| 1780 | `square-dashed-kanban` | `square-dashed-kanban.tsx` | A task gets done (square-kanban's story, on a dashed board): the last card of the first column drops out, is carried under the middle column and pushed up into it, waits there, then goes on to the last one; a big tick is flicked in under it all and from it the whole board floods solid, the ink closing the gaps in its outline, columns and tick in white: done. The ink clears from the middle and a new card fills the first column. | ✅ done |
| 1781 | `square-dashed-mouse-pointer` | `square-dashed-mouse-pointer.tsx` | the pointer drags the selection's free corner in until it is small, then drags it back out to full size | ✅ done |
| 1782 | `square-dashed-plus` | `square-dashed-plus.tsx` | the plus is pressed small, springs open to the walls and seals the dashed outline into a whole box, then lets go | ✅ done |
| 1783 | `square-dashed-search` | `square-dashed-search.tsx` | lens looks about, grows over the middle and shows a hidden star that twinkles, goes home | ✅ done |
| 1784 | `square-dashed-text` | `square-dashed-text.tsx` | A caret deletes the text line by line, then types all three lines back a word at a time | ✅ done |
| 1786 | `square-dashed-x` | `square-dashed-x.tsx` | The X lifts off tilted and slams down; the blow knocks every loose dash of the box outward, then they draw back | ✅ done |
| 1789 | `square-divide` | `square-divide.tsx` | Division: the bar and both dots rush together into one big whole, a solid disc. Then the bar cuts straight through it and splits it in two: the halves are flung apart, up and down, hang there a beat, and shrink into the two dots of the sign. | ✅ done |
| 1790 | `square-dot` | `square-dot.tsx` | The dot is pressed and ink bursts out of it until the box is solid, a white ring opens round the dot, holds as selected, and spreads out to clear the box. | ✅ done |
| 1791 | `square-equal` | `square-equal.tsx` | same story as circle-equal: long and short bar, the surplus piece drops onto the short one, the sign lights up solid | ✅ done |
| 1792 | `square-exclamation-point` | `square-exclamation-point.tsx` | The stem hammers onto the dot like an alarm button and the sign lights up solid twice, mark in paper | ✅ done |
| 1793 | `square-function` | `square-function.tsx` | The f runs back to its foot, then the curve is written in bold from bottom to top and the crossbar is struck through it. | ✅ done |
| 1794 | `square-kanban` | `square-kanban.tsx` | same story, but the tick now floods the whole board solid with columns and tick in white (peak 19% -> 119%) | ✅ done |
| 1795 | `square-kanban-plus` | `square-kanban-plus.tsx` | same story, but the docking card floods the board solid with white columns, the middle one a card longer (peak 21% -> 117%) | ✅ done |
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
| 1811 | `square-letter-p` | `square-letter-p.tsx` | Light sweeps up from the bottom until the sign is solid with a white P, holds, and sweeps out at the top. | ✅ done |
| 1812 | `square-letter-p-off` | `square-letter-p-off.tsx` | The slash pulls back and light sweeps up the sign behind a white P; then the slash strikes across it and the light goes out. | ✅ done |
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
| 1824 | `square-list` | `square-list.tsx` | a selection bar steps down the rows, white on black, and blinks twice on the last one: picked | ✅ done |
| 1825 | `square-menu` | `square-menu.tsx` | Menu toggle: the lines swing into a close X, hold, and open back into the menu | ✅ done |
| 1826 | `square-minus` | `square-minus.tsx` | box fills, three presses each take a third away (circle twin) | ✅ done |
| 1827 | `square-mouse-pointer` | `square-mouse-pointer.tsx` | pointer closes the box into a button, clicks, it lights up solid with a white pointer | ✅ done |
| 1828 | `square-off` | `square-off.tsx` | slash withdrawn, box lights up solid, slash slices the light and it goes out (circle-off's twin) | ✅ done |
| 1836 | `square-pause` | `square-pause.tsx` | the two bars pump against each other like pistons, then the pause button goes down 1px and both stop dead level | ✅ done |
| 1837 | `square-pen` | `square-pen.tsx` | the pen writes a wavy line across the page, tip on the ink, then swings home as the line fades | ✅ done |
| 1838 | `square-percent` | `square-percent.tsx` | Counting up to a hundred: the square fills in solid like a pie chart, a quarter at a time, 25, 50, 75, 100 percent, with the sign showing white where the ink covers it; it stands there full, and then the ink runs out the way it came in. | ✅ done |
| 1839 | `square-pi` | `square-pi.tsx` | slot-machine reel stops on 3. then 1 then 4 and comes back to pi | ✅ done |
| 1840 | `square-pilcrow` | `square-pilcrow.tsx` | the mark lies down and becomes a paragraph: indented first line and two full lines, stands up again | ✅ done |
| 1841 | `square-play` | `square-play.tsx` | circle-play's story with the progress band running round the square frame | ✅ done |
| 1842 | `square-plus` | `square-plus.tsx` | three presses, each fills another third of the box with ink (circle twin) | ✅ done |
| 1843 | `square-plus-corner` | `square-plus-corner.tsx` | three presses drop three solid tiles into the box, the plus is the fourth | ✅ done |
| 1844 | `square-power` | `square-power.tsx` | the upright is pressed into the ring, the button dips and the ring runs out; it pops up and a charge races round the ring | ✅ done |
| 1845 | `square-radical` | `square-radical.tsx` | a 4 drops under the root, the sign runs off and a big 2 is left; the sign is rewritten | ✅ done |
| 1847 | `square-scissors` | `square-scissors.tsx` | a thread is let down between the open blades and snipped, its ends whip back | ✅ done |
| 1848 | `square-sigma` | `square-sigma.tsx` | three balls roll into the sum's mouth and add up to a big one, which is swallowed | ✅ done |
| 1849 | `square-slash` | `square-slash.tsx` | the slash winds back, strikes corner to corner, and the square's two halves slip apart along the cut and close up | ✅ done |
| 1850 | `square-sparkles` | `square-sparkles.tsx` | the light passes between the sparkles: the big one turns and dwindles to a glint as the small one flares, then turns on and bursts back lit solid | ✅ done |
| 1853 | `square-star` | `square-star.tsx` | follows the redone circle-star: a solid star bursts out and fills the square, a white one shines in it, and the plain star turns up in its wake | ✅ done |
| 1854 | `square-stop` | `square-stop.tsx` | the inner square spins up faster and faster until the button is pressed: it halts dead square and lights up solid, then the button comes back up | ✅ done |
| 1855 | `square-terminal` | `square-terminal.tsx` | the cursor blinks, a line of output prints under the prompt, and the screen scrolls up to a fresh prompt | ✅ done |
| 1856 | `square-text` | `square-text.tsx` | a caret backspaces the three lines, waits in the empty box and types them out again two letters at a time | ✅ done |
| 1857 | `square-text-align-bottom-center` | `square-text-align-bottom-center.tsx` | the text is selected, deleted and typed again, growing out both ways; Enter pushes the first line up a row | ✅ done |
| 1858 | `square-text-align-bottom-left` | `square-text-align-bottom-left.tsx` | the text is selected, deleted and typed again, growing from the left; Enter pushes the first line up a row | ✅ done |
| 1859 | `square-text-align-bottom-right` | `square-text-align-bottom-right.tsx` | the text is selected, deleted and typed again, pushed left from a fixed caret; Enter pushes the first line up a row | ✅ done |
| 1860 | `square-text-align-middle-center` | `square-text-align-middle-center.tsx` | the text is selected, deleted and typed again, growing out both ways; Enter lifts the first line half a row so the pair stays centred | ✅ done |
| 1861 | `square-text-align-middle-left` | `square-text-align-middle-left.tsx` | the text is selected, deleted and typed again, growing from the left; Enter lifts the first line half a row so the pair stays centred | ✅ done |
| 1862 | `square-text-align-middle-right` | `square-text-align-middle-right.tsx` | the text is selected, deleted and typed again, pushed left from a fixed caret; Enter lifts the first line half a row so the pair stays centred | ✅ done |
| 1863 | `square-text-align-top-center` | `square-text-align-top-center.tsx` | the text is selected, deleted and typed again, growing out both ways; the next line hangs under it | ✅ done |
| 1864 | `square-text-align-top-left` | `square-text-align-top-left.tsx` | the text is selected, deleted and typed again, growing from the left; the next line hangs under it | ✅ done |
| 1865 | `square-text-align-top-right` | `square-text-align-top-right.tsx` | the text is selected, deleted and typed again, pushed left from a fixed caret; the next line hangs under it | ✅ done |
| 1866 | `square-user` | `square-user.tsx` | Inside the still frame the person ducks down until just the top of the head shows, comes back up filling solid, head first with the shoulders just behind, stays lit for a beat, then the ink drains back to the outline | ✅ done |
| 1867 | `square-user-round` | `square-user-round.tsx` | Inside the still frame the person ducks down until just the top of the head shows, comes back up filling solid, head first with the shoulders just behind, stays lit for a beat, then the ink drains back to the outline | ✅ done |
| 1868 | `square-x` | `square-x.tsx` | same as circle-x, on the box | ✅ done |
| 1869 | `squares-exclude` | `squares-exclude.tsx` | both squares ink in solid, then the shared part is knocked out as a square hole and the rest stays solid, wiped back to outline | ✅ done |
| 1870 | `squares-intersect` | `squares-intersect.tsx` | the dashes join and both squares ink in, then the ink draws in to the shared box and the rest falls back to dashes | ✅ done |
| 1871 | `squares-subtract` | `squares-subtract.tsx` | the solid square inks in whole, then the corner under the dashed square is cut out and carried off through it | ✅ done |
| 1872 | `squares-unite` | `squares-unite.tsx` | two overlapping squares ink in with an edge between them, the edge closes and they fuse into one solid shape | ✅ done |
| 1873 | `squircle` | `squircle.tsx` | squares up to sharp corners, turns over and rounds off into a full circle, then rests halfway between the two | ✅ done |
| 1874 | `squircle-dashed` | `squircle-dashed.tsx` | made real (as circle-dashed): the dashes stretch until the squircle closes solid, hold, then shrink back | ✅ done |
| 2053 | `user` | `user.tsx` | The person ducks down until just the top of the head shows, comes back up filling solid, head first with the shoulders just behind, stays lit for a beat, then the ink drains back to the outline | ✅ done |
| 2054 | `user-check` | `user-check.tsx` | The tick is wiped and flicked back in, and as it lands the person fills up solid from the shoulders to the crown, then the ink drains away | ✅ done |
| 2055 | `user-cog` | `user-cog.tsx` | The cog winds back and lets the person down until only the head shows, then two hard clicks raise them back into place. | ✅ done |
| 2056 | `user-exclamation-point` | `user-exclamation-point.tsx` | The ! hammers down on its dot twice, and each blow flashes the person solid like an alert light, then the ink drains away | ✅ done |
| 2057 | `user-group` | `user-group.tsx` | the leader is alone, calls with a jump, the two at the back pop up one by one and all three jump together | ✅ done |
| 2058 | `user-key` | `user-key.tsx` | The key swings level and is pushed into the person, who fills up solid round it, then the ink drains and the key swings back up | ✅ done |
| 2059 | `user-lock` | `user-lock.tsx` | The shackle lifts and swings open, slams shut, and on the click the padlock and the person fill up solid, then the ink drains away | ✅ done |
| 2060 | `user-minus` | `user-minus.tsx` | the bar punches down and the person drops through the floor, leaving a dashed empty outline; pops back up | ✅ done |
| 2061 | `user-pen` | `user-pen.tsx` | the person is wiped, a banded pencil draws the head in one loop, then sweeps the shoulders in with one turn of the wrist | ✅ done |
| 2062 | `user-plus` | `user-plus.tsx` | the plus is pressed in and a real second person springs up beside the first (the users icon), then ducks away | ✅ done |
| 2063 | `user-round` | `user-round.tsx` | The person ducks down until just the top of the head shows, comes back up filling solid, head first with the shoulders just behind, stays lit for a beat, then the ink drains back to the outline | ✅ done |
| 2064 | `user-round-arrow-left` | `user-round-arrow-left.tsx` | The arrow draws back, shoots into the person and is taken in, then the next one comes in from the right and points at them again | ✅ done |
| 2065 | `user-round-check` | `user-round-check.tsx` | The tick is wiped and flicked back in, and as it lands the person fills up solid from the shoulders to the crown, then the ink drains away. | ✅ done |
| 2066 | `user-round-clock` | `user-round-clock.tsx` | The person's outline breaks up into dashes, and as the clock's hands sweep once round it is drawn in again, from the shoulders up and round the head | ✅ done |
| 2067 | `user-round-cog` | `user-round-cog.tsx` | The cog winds back and lets the person down until only the head shows, then two hard clicks raise them back into place. | ✅ done |
| 2068 | `user-round-exclamation-point` | `user-round-exclamation-point.tsx` | The ! hammers down on its dot twice, and each blow flashes the person solid like an alert light, then the ink drains away | ✅ done |
| 2069 | `user-round-group` | `user-round-group.tsx` | same as user-group: the team assembles and jumps together | ✅ done |

Improved in this batch (their rows above are updated): `circle-exclamation-point`, `circle-minus`, `circle-plus`, `circuit-board`, `cloud-exclamation-point`, `code-xml`, `activity`, `air-vent`, `alarm-smoke`, `align-horizontal-distribute-end`, `align-vertical-distribute-end`, `antenna`, `app-window-mac`, `app-window-mac-plus`, `app-window-plus`, `app-window-x`, `app-window-mac-x`, `audio-waveform`, `balcony`, `banknote-arrow-down`, `banknote-arrow-up`, `barcode`, `battery-full`, `boxes`, `brain-circuit`, `cake`, `calculator`, `calendar-range`, `chart-bar-increasing`, `chart-candlestick`, `chart-column-increasing`, `chart-line`, `chart-network`, `chart-spline`, `circle-check`, `circle-check-big`.

## Batch 34 — 20 agents in parallel, by family (wave 2) (938 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 293 | `building-complex` | `building-complex.tsx` | Lights go out, the tower sinks to wing height, then is pushed up a storey at a time, each floor lighting as it is added | ✅ done |
| 294 | `building-complex-plus` | `building-complex-plus.tsx` | Same tower; the plus closes to a minus as it sinks and springs open to add the last lit floor | ✅ done |
| 399 | `chess-bishop` | `chess-bishop.tsx` | Changes sides: ink sweeps through on the diagonal of its cut, white bishop turns black and back | ✅ done |
| 400 | `chess-king` | `chess-king.tsx` | checkmate: the king rocks back, then topples over and falls flat on his side with his cross to the right; he lies there a beat, resigned, and is stood back up | ✅ done |
| 401 | `chess-knight` | `chess-knight.tsx` | Secretly a unicorn: ducks, tosses its head, a horn shoots out and a star twinkles at its tip | ✅ done |
| 402 | `chess-pawn` | `chess-pawn.tsx` | Promotion: hops onto the last square and becomes a solid black queen with rays, then a pawn again | ✅ done |
| 403 | `chess-queen` | `chess-queen.tsx` | Juggles her three crown jewels, solid, round and round over the points of the crown | ✅ done |
| 404 | `chess-rook` | `chess-rook.tsx` | A flagpole shoots up from the battlements and a big solid flag waves on it, then sinks back | ✅ done |
| 431 | `church` | `church.tsx` | The cross goes up and the bell comes down, tolls hard side to side, and each toll throws a sound wave off that side of the roof | ✅ done |
| 524 | `clipboard` | `clipboard.tsx` | Clip springs up, a written sheet is slid up the board under it, the clip snaps down on it (1px dip), then opens and the sheet drops out | ✅ done |
| 525 | `clipboard-check` | `clipboard-check.tsx` | Tick winds back and flicks out; from its tip a wave of ink floods the board solid with the tick bare in it, then clears from the same point | ✅ done |
| 526 | `clipboard-clock` | `clipboard-clock.tsx` | the clock fills up solid like a pie and every third of the way enters another line on the board; then both clear | ✅ done |
| 527 | `clipboard-copy` | `clipboard-copy.tsx` | Arrow darts in, the board turns solid, and that solid duplicate lifts off the original, is held beside it and stacked back | ✅ done |
| 528 | `clipboard-list` | `clipboard-list.tsx` | Both bullets are ticked off one after the other, then the done list moves up under the clip and the next two items come in | ✅ done |
| 529 | `clipboard-minus` | `clipboard-minus.tsx` | A word is scribbled, the minus slashes across it and the struck word drops off the foot of the page, leaving the stroke | ✅ done |
| 530 | `clipboard-paste` | `clipboard-paste.tsx` | A block of text is slapped down on the board (dip), then the arrow pushes it out through the side gap | ✅ done |
| 531 | `clipboard-pen` | `clipboard-pen.tsx` | Pen goes to the top line and writes three lines under each other, returns home while the ink runs off | ✅ done |
| 532 | `clipboard-pen-line` | `clipboard-pen-line.tsx` | Pen signs with a tall and a small wave, then underlines the name from the short line at the foot; ink runs off | ✅ done |
| 533 | `clipboard-plus` | `clipboard-plus.tsx` | Plus comes apart into two list rows, a new row is written between them, and they close into the plus again | ✅ done |
| 580 | `club` | `club.tsx` | the deck is run through: solid club, spade, heart, diamond, club, then the ink drains | ✅ done |
| 602 | `container` | `container.tsx` | three solid containers are stacked on the quay with thuds and lifted off again (9.5u overflow on purpose) | ✅ done |
| 660 | `diamond` | `diamond.tsx` | topples and slaps down flat as a square, the ink splashes up it until solid, then runs out level as it is heaved onto its next point (diamond-plus left alone, it matches) | ✅ done |
| 661 | `diamond-minus` | `diamond-minus.tsx` | the minus jabs the diamond over, the slap floods it solid round a white minus | ✅ done |
| 662 | `diamond-percent` | `diamond-percent.tsx` | topples into a solid square with a white division sign, then the sign swings on round | ✅ done |
| 708 | `earth` | `earth.tsx` | leans onto its axis and turns one lap, continents drifting across the disc, then rights itself | ✅ done |
| 709 | `earth-lock` | `earth-lock.tsx` | shackle swings open and the Earth turns freely; it snaps shut and the Earth stops dead with a clunk | ✅ done |
| 745 | `factory` | `factory.tsx` | Three machines pump in turn; each stroke squeezes a puff out of the chimney top that swells and blows away above the roof | ✅ done |
| 881 | `gallery-horizontal` | `gallery-horizontal.tsx` | Flicking through the album: one photo after another is swiped across through the frame, the hills, a heart, a smiling face, until the next one is an empty frame again | ✅ done |
| 882 | `gallery-horizontal-end` | `gallery-horizontal-end.tsx` | Dealt onto the pile: one photo after another lands on the front, the hills, a heart, a smiling face, each covering the last and knocking the pile behind it back a notch; the last one is still blank | ✅ done |
| 883 | `gallery-thumbnails` | `gallery-thumbnails.tsx` | Slideshow: the four thumbnails are picked one after another, each stretching out while it is on, and its picture comes up large in the frame: the hills, a heart, a smiling face, the moon | ✅ done |
| 884 | `gallery-vertical` | `gallery-vertical.tsx` | Flicking through the album: one photo after another is swiped up through the frame, the hills, a heart, a smiling face, until the next one is an empty frame again | ✅ done |
| 885 | `gallery-vertical-end` | `gallery-vertical-end.tsx` | Dealt onto the pile: one photo after another lands on the front, the hills, a heart, a smiling face, each covering the last and knocking the pile behind it back a notch; the last one is still blank | ✅ done |
| 918 | `globe` | `globe.tsx` | The globe tips onto its axis, spins with its meridians sweeping across the front, and stops upright. | ✅ done |
| 919 | `globe-ban` | `globe-ban.tsx` | ban sign turns a quarter like a valve and the globe spins; its bar is wrenched back and the globe stops dead | ✅ done |
| 920 | `globe-check` | `globe-check.tsx` | Loading the page: the check is drawn back and the globe fills up from the bottom, in three goes, its lines white in the ink; at a hundred per cent the check flicks out, done, and the ink runs off | ✅ done |
| 921 | `globe-clock` | `globe-clock.tsx` | A day goes by: the hands race round and night comes over the edge of the globe, passes across it, the lines white in the dark, and leaves on the far side as the hands glide back to the time | ✅ done |
| 922 | `globe-code` | `globe-code.tsx` | View source: the brackets part, the grid is wiped off the globe and its code is typed out in its place, line by line; then the brackets click together, run, and the page is drawn over it again | ✅ done |
| 923 | `globe-lock` | `globe-lock.tsx` | shackle swings open and the globe spins freely; it snaps shut and the globe stops dead with a clunk | ✅ done |
| 924 | `globe-off` | `globe-off.tsx` | slash retracts, the globe heals and spins; the slash strikes across and it stops dead | ✅ done |
| 925 | `globe-plus` | `globe-plus.tsx` | A new place on the map: the plus is pressed down hard and a pin drops onto the globe, sticks in it with a thud, stands there a moment and sinks into the spot it marked | ✅ done |
| 926 | `globe-x` | `globe-x.tsx` | The X lifts off and the globe spins faster and faster, until the X slams back down and stops it dead. | ✅ done |
| 957 | `hand` | `hand.tsx` | The four fingers fold down and are thrown open all at once, and the raised hand turns solid from the wrist to the fingertips before the ink sinks away. | ✅ done |
| 958 | `hand-coins` | `hand-coins.tsx` | The coin over the palm drops into the hand, the other one hops into its place and turns solid, and a new coin drops in from above. | ✅ done |
| 959 | `hand-fist` | `hand-fist.tsx` | The fist is pulled down and back, then thrust up to its full size, solid, before the ink sinks away. | ✅ done |
| 960 | `hand-grab` | `hand-grab.tsx` | the fingers stretch up into an open hand, reach a beat, snap shut one behind the other, and the fist is tugged down with its catch | ✅ done |
| 961 | `hand-heart` | `hand-heart.tsx` | Mending a broken heart: the heart in the palm cracks in two and falls open; the hand lifts it up and presses the halves together, and whole again it beats, solid, twice | ✅ done |
| 962 | `hand-helping` | `hand-helping.tsx` | Caught: somebody falls out of the sky, the hand goes down to meet them and gives under the weight, holds them safe for a moment, then heaves them back up to where they came from | ✅ done |
| 963 | `hand-metal` | `hand-metal.tsx` | the horns fold into the fist, shoot up, and the hand headbangs: thrown back slowly, slammed forward hard, twice | ✅ done |
| 964 | `hand-platter` | `hand-platter.tsx` | the cloche swings open on its right rim to show a pudding, is held open, then claps shut and the hand gives (intentional overflow) | ✅ done |
| 965 | `hand-truck` | `hand-truck.tsx` | The truck is stood upright, its parcels turn solid as they are taken on, and it is tipped back onto its wheel ready to roll before they clear again. | ✅ done |
| 968 | `hands-folded` | `hands-folded.tsx` | the hands open like a book, are pressed together and light shines out round them as they bow | ✅ done |
| 969 | `handshake` | `handshake.tsx` | two firm shakes, straight up and down; the grip spreads as ink until both hands are solid with white fingers, one more shake, clears | ✅ done |
| 989 | `heart-crack` | `heart-crack.tsx` | the heart fills with love, a white crack tears down to the tip, the solid halves break apart and run empty, then are pressed together | ✅ done |
| 990 | `heart-handshake` | `heart-handshake.tsx` | the heart fills up until the hands are drawn white on it, two shakes, drains | ✅ done |
| 991 | `heart-minus` | `heart-minus.tsx` | full heart beats lub-dub, then the minus draws the love out in two pulls | ✅ done |
| 992 | `heart-off` | `heart-off.tsx` | the heart heals, fills and beats once; the slash strikes and the love drains along the cut | ✅ done |
| 993 | `heart-plus` | `heart-plus.tsx` | the plus pumps the heart full in two pushes, it beats lub-dub, drains | ✅ done |
| 994 | `heart-pulse` | `heart-pulse.tsx` | the trace sweeps across and leaves the heart solid with a white beat, lub-dub, the next sweep clears it | ✅ done |
| 995 | `heart-x` | `heart-x.tsx` | the heart fills and swells, the lifted X slams down, the heart is knocked back and the love drops out | ✅ done |
| 1005 | `hospital` | `hospital.tsx` | the tower goes dark as a screen, the white cross flattens into a heart trace with two beats and springs back | ✅ done |
| 1007 | `hotel` | `hotel.tsx` | rooms go dark, the two doors glide wide open under the awning and shut, then room lights come on one by one | ✅ done |
| 1010 | `house` | `house.tsx` | night comes down over the house, attic lamp and hall light on, the door shuts, the lamp goes out, day breaks | ✅ done |
| 1011 | `house-arrow-left` | `house-arrow-left.tsx` | night falls, the arrow darts in, the door shuts and the attic lamp goes on; day, next arrow arrives | ✅ done |
| 1012 | `house-arrow-right` | `house-arrow-right.tsx` | the arrow goes in as night falls, lamp on, lamp off, the door opens and the arrow shoots out; day | ✅ done |
| 1013 | `house-cog` | `house-cog.tsx` | the cog winds the night down and the door shut in two clicks, a third puts the lamp on, then winds it all back | ✅ done |
| 1014 | `house-heart` | `house-heart.tsx` | Home is where the heart is: night comes down over the house, a warm white heart lights up in it and beats, lub-dub, and on the second beat two little hearts burst out through the roof; then day breaks. | ✅ done |
| 1025 | `image` | `image.tsx` | a day in the picture: the sun sets, black sky with a white moon and two stars, the sun comes up again | ✅ done |
| 1026 | `image-down` | `image-down.tsx` | the arrow is drawn up behind the ridge, shoots down out of the mountain and stops hard; the jolt knocks the sun down, then it rises again | ✅ done |
| 1027 | `image-minus` | `image-minus.tsx` | the minus jabs into the picture and pokes the sun out of the sky; a new sun comes up | ✅ done |
| 1028 | `image-off` | `image-off.tsx` | the slash pulls back and the picture heals, the sun sets and rises, then the slash cuts through it again | ✅ done |
| 1029 | `image-play` | `image-play.tsx` | triangle fills and kicks, the sun runs across the picture while the progress band runs round the inside of the frame | ✅ done |
| 1030 | `image-plus` | `image-plus.tsx` | sun and mountain sink out of the frame, the plus clicks round a quarter turn and pushes the mountain up again, the sun pops up after it | ✅ done |
| 1031 | `image-sparkles` | `image-sparkles.tsx` | Conjured up: the picture goes blank, the big sparkle flares into a solid star, dives into the empty frame, swells and turns there, and bursts: a solid mountain shoots up in its place and the sun pops out over it, while the two sparkles come back out in the corner. Then the ink goes and the lines are left. | ✅ done |
| 1032 | `image-up` | `image-up.tsx` | the arrow ducks into its shaft as the sun sinks, then springs up and the sun shoots up into the sky with it | ✅ done |
| 1033 | `image-upscale` | `image-upscale.tsx` | the arrow shoots into its corner and the small picture grows to fill the whole dashed frame, holds, then shrinks back | ✅ done |
| 1034 | `images` | `images.tsx` | the front photo circles to the back of the pile while the one behind comes round and lands in front | ✅ done |
| 1064 | `land-plot` | `land-plot.tsx` | The flag is lowered to the ground on its foot, hoisted up and planted with a jolt; the boundary lines shoot out from under it (no speck, shorter tail) | ✅ done |
| 1067 | `laptop` | `laptop.tsx` | shut and opened again: a video caller pops up on the screen, waves and ducks away | ✅ done |
| 1068 | `laptop-minimal` | `laptop-minimal.tsx` | shut and opened again: the screen goes black with a white prompt and a line is typed | ✅ done |
| 1069 | `laptop-minimal-check` | `laptop-minimal-check.tsx` | shut and opened again: the tick is flicked and the screen lights up solid with a white tick | ✅ done |
| 1188 | `mail` | `mail.tsx` | The flap swings open, a written letter rises out of the envelope to be read and slides back in, and the flap is slapped shut on it. | ✅ done |
| 1189 | `mail-badge` | `mail-badge.tsx` | Sealed with a rosette: the seal is peeled off to one side and the flap swings open; the flap is slapped shut and the seal is stamped back over it, which knocks the envelope down, and shines solid like a medal. | ✅ done |
| 1190 | `mail-check` | `mail-check.tsx` | Unread, then read: the envelope comes in as solid black new mail, its flap swings open and the ink runs out of it as it is read, the tick is flicked, and the flap is slapped shut. | ✅ done |
| 1191 | `mail-clock` | `mail-clock.tsx` | The flap stands open while the clock face fills solid like a timer; time up, the flap is slapped shut and the face clears | ✅ done |
| 1192 | `mail-dot` | `mail-dot.tsx` | The dot lifts while the flap opens, lands on the corner with weight, lights up solid and switches off | ✅ done |
| 1193 | `mail-exclamation-point` | `mail-exclamation-point.tsx` | URGENT: the flap flies open and a huge exclamation mark jumps out of the envelope and shouts three times, while the little one in the corner stamps on its dot with every shout; then the flap is slapped shut on it. | ✅ done |
| 1194 | `mail-minus` | `mail-minus.tsx` | Clearing the post: the flap swings open and two letters pop up; the minus jabs at the envelope and one letter is gone, jabs again and the other is gone too, and the flap is slapped shut on nothing. | ✅ done |
| 1195 | `mail-open` | `mail-open.tsx` | A written letter rises out of the open envelope in front of its flap, holds and slips back into the pocket | ✅ done |
| 1196 | `mail-pen` | `mail-pen.tsx` | The pen reaches across the open envelope, writes a line, and goes home as the flap is slapped shut | ✅ done |
| 1197 | `mail-plus` | `mail-plus.tsx` | One more letter, and one more: the flap swings open, and each time the plus is pressed another letter pops up out of the envelope; then the pair is packed in and the flap is slapped shut. | ✅ done |
| 1198 | `mail-question-mark` | `mail-question-mark.tsx` | The flap swings open, the question mark is written afresh from the top of its hook, and as the dot drops in under it the flap is slapped shut. | ✅ done |
| 1199 | `mail-search` | `mail-search.tsx` | The lens comes over the envelope and grows, lines of text run up through the glass and stop on the right one, bold in the middle, and the lens goes home. | ✅ done |
| 1200 | `mail-send` | `mail-send.tsx` | The plane winds back and shoots off to the upper right; the next one comes out of the envelope into its place | ✅ done |
| 1201 | `mail-x` | `mail-x.tsx` | Torn up: the flap swings open and the letter pops up; the X is struck, one stroke and then the other, and each one rips the letter from corner to corner until nothing is left of it, and the flap is slapped shut. | ✅ done |
| 1202 | `mailbox` | `mailbox.tsx` | You have got mail: the little door drops open on the dark inside, a white letter falls in with a thump and the flag swings up onto the roof; the letter is taken, the flag goes down and the door is shut. | ✅ done |
| 1203 | `mails` | `mails.tsx` | Two new messages: ding, the one at the back fills with ink, ding, the one in front does too, solid black and unread; then they are read, front one first, and the ink runs out of them. | ✅ done |
| 1205 | `map` | `map.tsx` | The map is folded shut panel by panel along its creases, then snapped wide open again. | ✅ done |
| 1206 | `map-minus` | `map-minus.tsx` | The map is folded shut along its creases, then snapped open again, and the minus shoots out with the last panel. | ✅ done |
| 1207 | `map-pin` | `map-pin.tsx` | You are here: the pin is plucked up, hangs for a moment, drops and sticks by its tip with an impact line on each side, and the hit sends the ink shooting up it until it is solid with a white eye; then it stands up straight and the ink runs out. | ✅ done |
| 1208 | `map-pin-check` | `map-pin-check.tsx` | Been there: the pin is plucked up, hangs while the tick is drawn back, drops and sticks by its tip; the hit sends the ink shooting up it until it is solid, and the tick is flicked out beside it. | ✅ done |
| 1209 | `map-pin-check-inside` | `map-pin-check-inside.tsx` | Arrived: the pin is plucked up, hangs while the tick inside is drawn back, drops and sticks by its tip; the hit sends the ink shooting up it until it is solid, and the tick is flicked out in white. | ✅ done |
| 1210 | `map-pin-house` | `map-pin-house.tsx` | Home is here: the pin is plucked up, hangs, drops and sticks by its tip right beside the house; the hit sends the ink shooting up the pin and then over the house, and both stand there solid, the lit front door shining white; then the ink runs out. | ✅ done |
| 1211 | `map-pin-minus` | `map-pin-minus.tsx` | Off the map: while the pin is plucked up and hangs, the minus slides in under it to take its place; the pin drops, sticks by its tip, knocks the minus straight back out, and the hit sends the ink shooting up it until it is solid. | ✅ done |
| 1212 | `map-pin-minus-inside` | `map-pin-minus-inside.tsx` | No entry: the pin is plucked up, hangs, drops and sticks by its tip; the hit sends the ink shooting up it until it is solid, and the minus shoots out to both sides in white, a no entry sign planted on the map; then the ink runs out. | ✅ done |
| 1213 | `map-pin-off` | `map-pin-off.tsx` | Struck off the map: the slash draws back and its cuts heal, the pin is plucked up like the rest of map-pin-*, drops and sticks by its tip, and the hit sends the ink shooting up it; no sooner is it solid than the slash strikes right through it, and the ink runs out of both halves. The gaps are filled by the missing pieces of the same outline, shown with steps() as the slash passes them. | ✅ done |
| 1214 | `map-pin-pen` | `map-pin-pen.tsx` | A new address: while the pin is plucked up and hangs, the pen writes the address on the ground beside it, tipping upright as it goes; the pin drops, sticks by its tip and the hit sends the ink shooting up it until it is solid, and the pen swings home as the writing runs out. | ✅ done |
| 1291 | `monitor` | `monitor.tsx` | A line of light opens up until the whole screen is lit, a gleam runs over the glass, and the picture closes to a line and goes out. | ✅ done |
| 1292 | `monitor-activity` | `monitor-activity.tsx` | A bright point runs along the pulse line from left to right, wiping the old trace ahead of it and drawing the new one behind it, twice. | ✅ done |
| 1293 | `monitor-check` | `monitor-check.tsx` | The tick is drawn back and flicked across the screen big and bold, with a knock the monitor feels, then eases back to its size. | ✅ done |
| 1294 | `monitor-cloud` | `monitor-cloud.tsx` | The cloud turns solid and spreads out until the whole screen is lit with the cloud in white, then the ink draws back into the cloud. | ✅ done |
| 1295 | `monitor-cog` | `monitor-cog.tsx` | The cog winds back and turns two hard clicks, each one bringing the light of the screen up a step, then runs back as the light goes down. | ✅ done |
| 1296 | `monitor-dot` | `monitor-dot.tsx` | The dot is pressed in and springs back solid, two lines of a message shoot out of it across the screen, then run back in and the dot clears. | ✅ done |
| 1297 | `monitor-down` | `monitor-down.tsx` | Downloading: the arrow dives into the floor of the screen and the ink splashes up, a second one and a third come down after it, and with each of them the screen fills up further, until it is solid black and the last one stands in it in white: complete. Then it drains. | ✅ done |
| 1298 | `monitor-off` | `monitor-off.tsx` | The slash pulls back and the screen lights up solid; then the slash strikes through it and the light goes out from the cut to the corners. | ✅ done |
| 1299 | `monitor-pause` | `monitor-pause.tsx` | The two bars pump up and down against each other like pistons, then stop dead side by side, level and bold. | ✅ done |
| 1372 | `package` | `package.tsx` | The tape comes off and the lid slides open, something drops in, and the box is shut and taped up again. | ✅ done |
| 1373 | `package-2` | `package-2.tsx` | The box fills up solid from the floor to the lid, a white strip of tape is run over the top and down the front, and then the ink sinks away. | ✅ done |
| 1374 | `package-arrow-bend-up-left` | `package-arrow-bend-up-left.tsx` | The lid slides open and something drops in, then the lid is shut and taped, and the arrow shoots off round its bend to the left. | ✅ done |
| 1375 | `package-check` | `package-check.tsx` | The lid slides open, something drops in, the box is shut and taped up again, and the tick is flicked. | ✅ done |
| 1376 | `package-minus` | `package-minus.tsx` | The lid slides open, the minus jabs the box, something comes up and out of it, and the box is shut again. | ✅ done |
| 1377 | `package-open` | `package-open.tsx` | The flaps are folded shut and fly open again on the dark inside, and what was in the box comes up out of it. | ✅ done |
| 1378 | `package-pen` | `package-pen.tsx` | This way up: the pen goes over to the box and draws a big arrow on its side, following the slope of the face, and goes back to its corner; then the whole side turns solid with the arrow shining out of it in white, like a proper label, before it is gone. | ✅ done |
| 1379 | `package-plus` | `package-plus.tsx` | The lid slides open, the plus drops into the box, and once it is shut and taped a new plus pops up. | ✅ done |
| 1380 | `package-question-mark` | `package-question-mark.tsx` | The lid slides open and a question mark looks up out of the dark while the one outside tilts its head, then the box is shut. | ✅ done |
| 1381 | `package-search` | `package-search.tsx` | The magnifying glass goes over the top of the box and down to its side, which lights up solid with a white label as found and stays marked while the glass goes back. | ✅ done |
| 1382 | `package-x` | `package-x.tsx` | The lid slides open and something drops in, then the lid is shut and taped, and the X is struck across the box again in two bold strokes. | ✅ done |
| 1390 | `panel-bottom` | `panel-bottom.tsx` | The divider drops to the floor so the panel is gone, then it comes back up with the panel solid under it, holds for a beat, and clears. | ✅ done |
| 1391 | `panel-bottom-close` | `panel-bottom-close.tsx` | The panel fills up solid, the chevron draws back and pushes it shut against the bottom edge, and then both come back. | ✅ done |
| 1392 | `panel-bottom-dashed` | `panel-bottom-dashed.tsx` | The dashes of the divider run along the line while the panel slides shut against the bottom wall and back out to its place. | ✅ done |
| 1393 | `panel-bottom-open` | `panel-bottom-open.tsx` | The chevron and divider drop back to the floor, then the chevron pushes up and the panel comes out behind it, solid, before the ink sinks away. | ✅ done |
| 1394 | `panel-left` | `panel-left.tsx` | The divider slides shut against the left wall, then comes back out with the panel solid behind it, and the ink sinks away. | ✅ done |
| 1395 | `panel-left-close` | `panel-left-close.tsx` | The panel fills up while the chevron draws back, then the chevron pushes it shut against the left wall; after a beat both come back. | ✅ done |
| 1396 | `panel-left-dashed` | `panel-left-dashed.tsx` | The dashes run along the divider while the left panel slides shut against its wall and back out again. | ✅ done |
| 1397 | `panel-left-open` | `panel-left-open.tsx` | The chevron and divider go back to the left wall, then the chevron pushes right and the panel comes out behind it, solid, before the ink sinks away. | ✅ done |
| 1398 | `panel-left-right-dashed` | `panel-left-right-dashed.tsx` | The dashes run along both dividers while the left and right panels slide shut against their walls and back out again. | ✅ done |
| 1399 | `panel-right` | `panel-right.tsx` | The divider slides shut against the right wall, then comes back out with the panel solid behind it, and the ink sinks away. | ✅ done |
| 1400 | `panel-right-close` | `panel-right-close.tsx` | The panel fills up while the chevron draws back, then the chevron pushes it shut against the right wall; after a beat both come back. | ✅ done |
| 1401 | `panel-right-dashed` | `panel-right-dashed.tsx` | The dashes run along the divider while the right panel slides shut against its wall and back out again. | ✅ done |
| 1402 | `panel-right-open` | `panel-right-open.tsx` | The chevron and divider go back to the right wall, then the chevron pushes left and the panel comes out behind it, solid, before the ink sinks away. | ✅ done |
| 1403 | `panel-top` | `panel-top.tsx` | The divider slides up until the top panel is gone, then comes back down with the panel solid above it, and the ink draws up out of it. | ✅ done |
| 1404 | `panel-top-bottom-dashed` | `panel-top-bottom-dashed.tsx` | The dashes run along both dividers while the top and bottom panels slide shut against their edges and back out again. | ✅ done |
| 1405 | `panel-top-close` | `panel-top-close.tsx` | The panel fills up while the chevron draws back, then the chevron pushes it shut against the top edge; after a beat both come back. | ✅ done |
| 1406 | `panel-top-dashed` | `panel-top-dashed.tsx` | The dashes run along the divider while the top panel slides shut against its edge and back out again. | ✅ done |
| 1407 | `panel-top-open` | `panel-top-open.tsx` | The chevron and divider go back to the top edge, then the chevron pushes down and the panel comes out behind it, solid, before the ink sinks away. | ✅ done |
| 1408 | `panels-left-bottom` | `panels-left-bottom.tsx` | The bottom panel and the left sidebar slide shut until the window is one empty pane, then the sidebar and the bottom panel slide back in. | ✅ done |
| 1409 | `panels-right-bottom` | `panels-right-bottom.tsx` | The bottom panel and the right sidebar slide shut until the window is one empty pane, then the sidebar and the bottom panel slide back in. | ✅ done |
| 1410 | `panels-top-left` | `panels-top-left.tsx` | The sidebar and the header slide shut until the window is one empty pane, then the header drops back in and the sidebar slides out under it. | ✅ done |
| 1433 | `person` | `person.tsx` | The figure dips at the knees, straightens up with both arms thrown overhead, and lowers them back to its sides. | ✅ done |
| 1434 | `person-arms-spread` | `person-arms-spread.tsx` | Star jump: crouches, springs into a star, hangs, lands on bent knees (matches circle-person-arms-spread) | ✅ done |
| 1435 | `person-cycling` | `person-cycling.tsx` | The rider pedals two full turns with the spokes going round in the wheels and the wind streaming past behind, then coasts to a stop. | ✅ done |
| 1436 | `person-ellipse` | `person-ellipse.tsx` | Picked up like the street-view pegman, legs dangling, and dropped back into its spot (overflow is the story) | ✅ done |
| 1437 | `person-height` | `person-height.tsx` | he squats and the scale runs down with him mark by mark, then he stretches up and the marks shoot out from the bottom, the top one reaching over to his head | ✅ done |
| 1438 | `person-running` | `person-running.tsx` | The figure runs one full stride on each leg on the spot, arms driving against the legs. | ✅ done |
| 1439 | `person-sitting` | `person-sitting.tsx` | The figure leans forward, gets up out of the chair and sits down again, and the chair gives slightly under it. | ✅ done |
| 1440 | `person-swimming` | `person-swimming.tsx` | Front crawl: both arms wheel over the head and through the water while the waves stream past | ✅ done |
| 1441 | `person-walking` | `person-walking.tsx` | The figure takes two long steps on the spot, arms swinging against the legs, and ends back in its stride. | ✅ done |
| 1442 | `person-walking-cane` | `person-walking-cane.tsx` | The cane is planted and the figure steps up past it, then the cane is lifted, swung forward and planted again. | ✅ done |
| 1443 | `person-walking-stick` | `person-walking-stick.tsx` | The stick is planted and the figure strides past it, then the stick is lifted, swung forward and planted again. | ✅ done |
| 1444 | `person-wheelchair` | `person-wheelchair.tsx` | The arm reaches back and pushes the wheel twice, the wheel spins and the chair rolls forward, then eases back into place. | ✅ done |
| 1445 | `person-wheelchair-mobility` | `person-wheelchair-mobility.tsx` | Reaches back and shoves the wheel round twice, body diving into each push, wheel coasting to a stop | ✅ done |
| 1446 | `persons-holding-hands` | `persons-holding-hands.tsx` | The two people dip at the knees, straighten up and lift their joined hands high between them, then lower them again. | ✅ done |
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
| 1623 | `scroll` | `scroll.tsx` | A treasure map! The bottom roll winds up the paper until the scroll is closed, holds a beat, and then it runs back down, and there is a trail on it, one step, two steps, three steps, and an X marks the spot, struck down in two strokes. Then the ink fades back into the paper. A mask riding with the roll cuts both paper edges where they go into it. | ✅ done |
| 1624 | `scroll-text` | `scroll-text.tsx` | same roll-up as scroll; the roll covers the text lines and they come back one by one as it unrolls | ✅ done |
| 1652 | `shield` | `shield.tsx` | The shield fills up solid from its point to its rim, a glint of light crosses its face, and the ink sinks away again. | ✅ done |
| 1653 | `shield-ban` | `shield-ban.tsx` | The bar is drawn like a bolt and slams home; two armour plates close on it, leaving a solid shield with the ban as a slit | ✅ done |
| 1654 | `shield-check` | `shield-check.tsx` | The check flicks out and the shield powers up solid from it, check cut out, rays bursting off the rim | ✅ done |
| 1655 | `shield-cog` | `shield-cog.tsx` | The rim breaks into armour links that chase round the shield like a chain driven by the turning cog, then close up | ✅ done |
| 1656 | `shield-cog-corner` | `shield-cog-corner.tsx` | The cog is a winch: it reels the shield's rim in over the top, then spins back and pays it out again | ✅ done |
| 1657 | `shield-ellipsis` | `shield-ellipsis.tsx` | Passcode: a solid visor drops, the three dots are punched through it one by one, and it lifts open | ✅ done |
| 1658 | `shield-exclamation-point` | `shield-exclamation-point.tsx` | The stroke of the ! pounds its dot twice like a hammer, each blow sending alarm waves out of both sides | ✅ done |
| 1659 | `shield-half` | `shield-half.tsx` | A solid plate drops down the left half, falls away as its twin drops down the right half, then clears | ✅ done |
| 1660 | `shield-house` | `shield-house.tsx` | The house thumps down and protective waves spread from it across the shield; the rim flares as they arrive | ✅ done |
| 1661 | `shield-keyhole` | `shield-keyhole.tsx` | A vault: the keyhole turns a quarter and bolts shoot out of both sides, then it turns back and they slide home | ✅ done |
| 1662 | `shield-lock` | `shield-lock.tsx` | The shackle springs open and snaps shut, and the shield slams solid outwards from the padlock, then stands down | ✅ done |
| 1663 | `shield-minus` | `shield-minus.tsx` | The plating swells double thick, the minus draws in and punches out, and the outer layer is thrown off outwards | ✅ done |
| 1664 | `shield-off` | `shield-off.tsx` | The slash pulls out, the shield heals and its power core lights up; the core flickers out and the slash strikes through | ✅ done |
| 1665 | `shield-plus` | `shield-plus.tsx` | The plus drops its upright, a second shield closes in from outside and clamps on, the rim doubles and the upright returns | ✅ done |
| 1666 | `shield-question-mark` | `shield-question-mark.tsx` | The dot jumps up and the question mark is rolled back, then it is written out again and the dot drops into place as the rim turns bold. | ✅ done |
| 1667 | `shield-user` | `shield-user.tsx` | The shield opens at the top and sinks down, then runs up around the person again, closes over their head and turns bold for a moment. | ✅ done |
| 1668 | `shield-x` | `shield-x.tsx` | A blade slashes across the shield from the right and then the left, each cut leaving one stroke of the X | ✅ done |
| 1890 | `sticker` | `sticker.tsx` | peeled off and tipped, then smacked flat with its eyes squeezed shut; the pressed corner curls up again and the face looks up at it | ✅ done |
| 1891 | `sticky-note` | `sticky-note.tsx` | The corner of the note is peeled up wide and pressed down flat again, and two lines of text are written on it before they run out. | ✅ done |
| 1892 | `sticky-note-check` | `sticky-note-check.tsx` | Two lines are written on the note while the tick is drawn back, then the tick is flicked out with force and the note dips under it. | ✅ done |
| 1893 | `sticky-note-minus` | `sticky-note-minus.tsx` | Two lines are written on the note, then the minus strikes out with force and the second line is wiped off. | ✅ done |
| 1894 | `sticky-note-off` | `sticky-note-off.tsx` | The slash pulls out and two lines are written on the whole note, but the slash strikes back through them and they are gone. | ✅ done |
| 1895 | `sticky-note-plus` | `sticky-note-plus.tsx` | A line is written on the note, then the plus strikes out, one bar and then the other, and adds a second line. | ✅ done |
| 1896 | `sticky-note-x` | `sticky-note-x.tsx` | Two lines are written on the note, then the X is struck, one stroke and then the other, and each one wipes a line away. | ✅ done |
| 1897 | `sticky-notes` | `sticky-notes.tsx` | the front note goes back onto the one behind as a single stack, then is peeled off and slapped down next to it (slivers of the covered note removed) | ✅ done |
| 1938 | `tag` | `tag.tsx` | Colour spreads from the hole of the tag until it is solid, two lines of text are written on it in white, and the colour clears from the hole outwards. | ✅ done |
| 1939 | `tag-plus` | `tag-plus.tsx` | The plus is pressed onto the tag as its open side closes; the finished tag flashes solid with the plus in paper | ✅ done |
| 1940 | `tag-x` | `tag-x.tsx` | The X slams down and the blow makes the outline whip back into its corner until only the X is left; a new tag runs out | ✅ done |
| 1941 | `tags` | `tags.tsx` | Dyed: colour pours from the hole over the front tag, spills onto the one behind, and washes out | ✅ done |
| 1975 | `thumbs-down` | `thumbs-down.tsx` | The thumb folds onto the fist and is jabbed down hard, ink runs down through the whole hand to the tip of the thumb, holds, and runs out the same way. | ✅ done |
| 1976 | `thumbs-up` | `thumbs-up.tsx` | The thumb folds onto the fist and is thrust up hard, ink runs up through the whole hand to the tip of the thumb, holds, and runs out the same way. | ✅ done |
| 1978 | `ticket` | `ticket.tsx` | the stub is ripped open down the perforation from the top, comes away to the right, and is laid back | ✅ done |
| 1979 | `ticket-check` | `ticket-check.tsx` | Scanned at the door: the tick makes way for a barcode, a scan line passes down over it, and the ticket lights up solid with its tick: valid, come in. | ✅ done |
| 1980 | `ticket-minus` | `ticket-minus.tsx` | Punched: the minus is lifted off, then driven straight down through the ticket, which turns solid with a slot cut in it, while the punched-out piece drops out underneath; then it goes back in. | ✅ done |
| 1981 | `ticket-percent` | `ticket-percent.tsx` | The price drops: the sign gives way to the discount, which climbs 10, 30, 50 as each number falls into place on the ticket, and the percent sign lands last. | ✅ done |
| 1982 | `ticket-plus` | `ticket-plus.tsx` | the plus is pressed, the ticket fills up solid and splits into two whole tickets, the black one in front, then they close up | ✅ done |
| 1983 | `ticket-slash` | `ticket-slash.tsx` | Cancelled: the slash runs out both ways into a cut from edge to edge, the ticket comes apart in two halves, and they are fitted back together. | ✅ done |
| 1984 | `ticket-x` | `ticket-x.tsx` | Refused: a rubber stamp comes down on the ticket, presses hard, and lifts off again to leave a heavy X, which dries to its normal weight. | ✅ done |
| 1985 | `tickets` | `tickets.tsx` | Tickets for the show: the back ticket is tucked away and swings up wide from behind the front one, and the star of the show jumps out on the front ticket and takes a turn before it goes. | ✅ done |
| 1986 | `tickets-plane` | `tickets-plane.tsx` | the pair is fanned like tickets while the plane takes off behind the ticket's edge and flies back in from the perforation | ✅ done |
| 2163 | `zodiac-aquarius` | `zodiac-aquarius.tsx` | The water bearer: the upper wave runs off, a jar takes its place, tips over and pours a stream into the lower wave, which starts to roll; then the jar goes and the upper wave flows back in. | ✅ done |
| 2164 | `zodiac-aries` | `zodiac-aries.tsx` | The ram: the stem of the sign fills out into a long face under the two curled horns, blinks, draws its head back and butts, hard enough to shake dust out on both sides. | ✅ done |
| 2165 | `zodiac-cancer` | `zodiac-cancer.tsx` | The crab: the two rings of the sign slide up side by side and become its eyes, the body, legs and claws pop out under them; it looks one way, then the other, snapping its claws twice. | ✅ done |
| 2166 | `zodiac-capricorn` | `zodiac-capricorn.tsx` | The sea-goat: water rises, and the goat with the tail of a fish leaps up out of it, horns first, slaps its tail and dives back under. | ✅ done |
| 2167 | `zodiac-gemini` | `zodiac-gemini.tsx` | The twins: the two posts of the sign turn into two identical kids, who jump up together, give each other a high five that sparks, and stand still as posts again. | ✅ done |
| 2168 | `zodiac-leo` | `zodiac-leo.tsx` | The lion: the sign turns into his head, with a big shaggy mane; he takes a breath, then his mane shakes out, his eyes screw up and his mouth opens wide in a roar. | ✅ done |
| 2169 | `zodiac-libra` | `zodiac-libra.tsx` | The scales: the dome of the sign opens out into a balance on the same base line; a ball drops into one pan and tips it down, a block drops into the other one, and the two hang level. | ✅ done |
| 2170 | `zodiac-ophiuchus` | `zodiac-ophiuchus.tsx` | The serpent bearer: the wavy line wakes up as a snake, which slithers off one arm, rears up in an S between the two, looks at you and flicks its forked tongue twice. | ✅ done |
| 2171 | `zodiac-pisces` | `zodiac-pisces.tsx` | The two fish: both curves of the sign swell into fish, one swimming up and one down, still tied together by the cord, and they chase each other round in half a circle. | ✅ done |
| 2172 | `zodiac-sagittarius` | `zodiac-sagittarius.tsx` | The archer: the short stroke of the sign bends into a bow with its string drawn right back to the end of the arrow, aims, and lets fly out of the corner; then a new arrow is laid on. | ✅ done |
| 2173 | `zodiac-scorpio` | `zodiac-scorpio.tsx` | The scorpion: the sign turns into the animal itself, its tail arched over its back; it cocks the stinger, strikes over its own head and leaves a drop of venom. | ✅ done |
| 2174 | `zodiac-taurus` | `zodiac-taurus.tsx` | The bull: the ring of the sign fills in as his head, with ears, two eyes and a big muzzle; he glares, lowers his horns and snorts two clouds of steam out of his nose. | ✅ done |
| 2175 | `zodiac-virgo` | `zodiac-virgo.tsx` | The maiden: the sign turns into a girl with long hair; a flower opens in it by her temple, and she smiles and winks. | ✅ done |

Improved in this batch (their rows above are updated): `calendar`, `calendar-1`, `calendar-arrow-down`, `calendar-arrow-left`, `calendar-arrow-right`, `calendar-arrow-up`, `calendar-check-2`, `calendar-chevrons-left`, `calendar-chevrons-right`, `calendar-clock`, `briefcase-plus`, `letter-a`, `letter-e`, `square-chart-gantt`, `square-code`, `square-dashed-bottom-code`, `square-divide`, `square-equal`, `square-kanban-plus`, `square-pause`, `square-sigma`, `file-axis-3d`, `file-chart-pie`, `file-clock`, `folder`, `folder-clock`, `folder-cog`.

## Batch 35 — 20 agents in parallel, by family (wave 3) (1154 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 357 | `case-lower` | `case-lower.tsx` | Changing case: a then b crouch and shoot up into capitals, stand as AB, and are pressed back down one after the other into lowercase | ✅ done |
| 358 | `case-sensitive` | `case-sensitive.tsx` | The two letters trade cases: A is pressed down into an a while a shoots up into an A, they stand the wrong way round, and trade back | ✅ done |
| 359 | `case-upper` | `case-upper.tsx` | Changing case: A then B are pressed down into lowercase, sit as ab, then crouch and shoot back up into capitals | ✅ done |
| 361 | `cast` | `cast.tsx` | waves roll away, two fresh ones are thrown from the corner toward the screen (never touching it) and a solid play triangle starts on the screen | ✅ done |
| 558 | `cloud` | `cloud.tsx` | billows: a puff swells out of the big lobe, rolls over the top and sinks into the small one, which bulges as it takes it in | ✅ done |
| 559 | `cloud-backup` | `cloud-backup.tsx` | the history arrow winds up, spins one turn back in time, drawn in a little, and brakes into place (cloud-sync's turn reversed) | ✅ done |
| 561 | `cloud-cog` | `cloud-cog.tsx` | the cog drives the cloud: the outline breaks into chain links that run round as the cog makes a full turn, then closes up again | ✅ done |
| 565 | `cloud-fog` | `cloud-fog.tsx` | the fog streams across in two layers, top one right, bottom one left, each bank draining away as the next follows it in | ✅ done |
| 566 | `cloud-hail` | `cloud-hail.tsx` | Hailstones the size of golf balls: three of them swell up inside the cloud and drop out of it one by one, left, right and middle, and each one smashes on the ground into chips that fly off both ways, the cloud giving a jolt as it lets go. Then it is back to a common hail. | ✅ done |
| 578 | `cloudy` | `cloudy.tsx` | the far cloud sinks out of sight behind the near one, then rises out from behind it again (less time on the lone cloud) | ✅ done |
| 587 | `columns-2-plus-left` | `columns-2-plus-left.tsx` | the plus pushes in from the left edge and shoves the divider over, a solid new column drops in with the plus cut out of it, holds, runs out through the floor, and plus and divider glide back | ✅ done |
| 588 | `columns-2-plus-right` | `columns-2-plus-right.tsx` | the plus pushes in from the right edge and shoves the divider over, a solid new column drops in with the plus cut out of it, holds, runs out through the floor, and plus and divider glide back | ✅ done |
| 589 | `columns-3` | `columns-3.tsx` | same, three columns | ✅ done |
| 590 | `columns-3-cog` | `columns-3-cog.tsx` | same, each click of the cog lets one column drop | ✅ done |
| 591 | `columns-4` | `columns-4.tsx` | same, four columns | ✅ done |
| 613 | `corner-down-left` | `corner-down-left.tsx` | The arrowhead backs up its own pipe round the bend to a short down arrow, then shoots down, turns the corner left and runs past the end with its tail pulled along, and eases home | ✅ done |
| 614 | `corner-down-right` | `corner-down-right.tsx` | The arrowhead backs up its own pipe round the bend to a short down arrow, then shoots down, turns the corner right and runs past the end with its tail pulled along, and eases home | ✅ done |
| 615 | `corner-left-down` | `corner-left-down.tsx` | The arrowhead backs up its own pipe round the bend to a short left arrow, then shoots left, turns the corner down and runs past the end with its tail pulled along, and eases home | ✅ done |
| 616 | `corner-left-up` | `corner-left-up.tsx` | The arrowhead backs up its own pipe round the bend to a short left arrow, then shoots left, turns the corner up and runs past the end with its tail pulled along, and eases home | ✅ done |
| 617 | `corner-right-down` | `corner-right-down.tsx` | The arrowhead backs up its own pipe round the bend to a short right arrow, then shoots right, turns the corner down and runs past the end with its tail pulled along, and eases home | ✅ done |
| 618 | `corner-right-up` | `corner-right-up.tsx` | The arrowhead backs up its own pipe round the bend to a short right arrow, then shoots right, turns the corner up and runs past the end with its tail pulled along, and eases home | ✅ done |
| 619 | `corner-up-left` | `corner-up-left.tsx` | The arrowhead backs up its own pipe round the bend to a short up arrow, then shoots up, turns the corner left and runs past the end with its tail pulled along, and eases home | ✅ done |
| 620 | `corner-up-right` | `corner-up-right.tsx` | The arrowhead backs up its own pipe round the bend to a short up arrow, then shoots up, turns the corner right and runs past the end with its tail pulled along, and eases home | ✅ done |
| 686 | `door-closed` | `door-closed.tsx` | The handle is pressed, the door swings wide open on its right-hand hinges, then slams shut and knocks the frame aside | ✅ done |
| 687 | `door-closed-cog` | `door-closed-cog.tsx` | The cog turns in two hard clicks, each cranking the door further open; it spins back and the door slams shut | ✅ done |
| 688 | `door-closed-locked` | `door-closed-locked.tsx` | The shackle springs open, the door swings open and slams shut, and the shackle snaps closed behind it | ✅ done |
| 689 | `door-closed-package` | `door-closed-package.tsx` | The parcel is lifted and dropped on the doorstep; the door is opened to look and slammed shut again | ✅ done |
| 690 | `door-open` | `door-open.tsx` | The open door is blown wider, slams shut and knocks the frame; the handle is pressed and it is opened again | ✅ done |
| 691 | `door-stairwell` | `door-stairwell.tsx` | the stairwell goes dark, then the steps light up one after another | ✅ done |
| 698 | `droplet` | `droplet.tsx` | drip: drawn up to a bead, swells, hangs, falls, splats and fills out into the full drop | ✅ done |
| 699 | `droplet-off` | `droplet-off.tsx` | the slash pulls back and the drop heals, drips once, and the slash strikes through it as it is full | ✅ done |
| 700 | `droplets` | `droplets.tsx` | drip, drip: the small drop and then the big one bead up, fall, splat and fill out | ✅ done |
| 704 | `ear` | `ear.tsx` | A note floats up, is sucked in through the open side, and a bulge of sound runs round the inner curl and along the whole outline to the lobe | ✅ done |
| 705 | `ear-off` | `ear-off.tsx` | The ear heals and a note heads for the opening; the slash strikes first and the note bounces off and drops | ✅ done |
| 706 | `earbuds` | `earbuds.tsx` | Stereo test: left bud goes solid with waves out of its tip, then the right one, then both | ✅ done |
| 707 | `earbuds-off` | `earbuds-off.tsx` | The healed pair plays left, then both at full volume; the slash strikes and buds and waves go dead at once | ✅ done |
| 732 | `expand` | `expand.tsx` | The four arrows swallow their shafts and close corner to corner into a small square, which bursts open to the edges and eases home | ✅ done |
| 876 | `fullscreen` | `fullscreen.tsx` | The little window tenses, blows up and knocks the brackets out into one closed full screen, holds, and drops back to a window | ✅ done |
| 889 | `gap-horizontal` | `gap-horizontal.tsx` | The two boxes slam together until they share one wall (gap: 0), then the gap forces them apart again and its dashed line shows between them. | ✅ done |
| 890 | `gap-vertical` | `gap-vertical.tsx` | The two boxes slam together until they share one wall (gap: 0), then the gap forces them apart again and its dashed line shows between them. | ✅ done |
| 936 | `grid-2x2` | `grid-2x2.tsx` | A lit tile switches on and darts lap-wise through all four cells, then slides home and switches off | ✅ done |
| 937 | `grid-2x2-check` | `grid-2x2-check.tsx` | The lit tile goes through the three cells while the tick pulls back; the tick flicks out, the light goes off and the grid is knocked 1px | ✅ done |
| 938 | `grid-2x2-plus` | `grid-2x2-plus.tsx` | The lit tile goes through the three cells, then drops into the empty fourth place as a new solid cell with the plus cut out of it, and only the plus is left | ✅ done |
| 939 | `grid-2x2-x` | `grid-2x2-x.tsx` | The lit tile goes through the three cells while the X lifts off tilted; it slams down, the light goes out and the grid is knocked away | ✅ done |
| 940 | `grid-3x2` | `grid-3x2.tsx` | The top row is selected cell by cell and merged into one wide cell, then the dividers shoot back up and split it again | ✅ done |
| 941 | `grid-3x3` | `grid-3x3.tsx` | A wave runs from corner to corner and turns the nine cells into solid tiles, which hold for a beat before the same wave turns them back into the grid. | ✅ done |
| 942 | `grid-3x3-off` | `grid-3x3-off.tsx` | The slash pulls out and a wave turns the cells into solid tiles, then the slash strikes across them and the tiles go out one diagonal after another. | ✅ done |
| 943 | `grid-lines` | `grid-lines.tsx` | Endless zoom: the lines rush out to the edges, a finer cross appears between them and splits into the next set of lines | ✅ done |
| 944 | `grid-lines-horizontal` | `grid-lines-horizontal.tsx` | Endless zoom: the two lines rush apart, a finer line appears between them and splits into the next pair | ✅ done |
| 945 | `grid-lines-vertical` | `grid-lines-vertical.tsx` | Endless zoom, upright: the two lines rush apart, a finer line appears between them and splits into the next pair | ✅ done |
| 946 | `grip` | `grip.tsx` | Grabbed and dragged: the dots bunch into the top right corner, corner dot leading, are dragged to the bottom left and let go | ✅ done |
| 947 | `grip-horizontal` | `grip-horizontal.tsx` | Grabbed by the middle, the dots are hauled up in a bunch with the outer ones trailing, pulled all the way down and let go | ✅ done |
| 948 | `grip-vertical` | `grip-vertical.tsx` | Grabbed and dragged: the dots bunch to the top, leading pair first, are dragged to the bottom and let go | ✅ done |
| 976 | `haze` | `haze.tsx` | the haze rises in drifting layers and swallows the sun up to its brow, then sinks back and the rays shoot out one after another | ✅ done |
| 979 | `heading-1` | `heading-1.tsx` | A line of plain text becomes a level 1 heading: the H grows from body size to its own size in bold and the 1 is written in beside it. | ✅ done |
| 980 | `heading-2` | `heading-2.tsx` | A line of plain text becomes a level 2 heading: the H grows from body size to its own size in bold and the 2 is written in beside it. | ✅ done |
| 981 | `heading-3` | `heading-3.tsx` | A line of plain text becomes a level 3 heading: the H grows from body size to its own size in bold and the 3 is written in beside it. | ✅ done |
| 982 | `heading-4` | `heading-4.tsx` | A line of plain text becomes a level 4 heading: the H grows from body size to its own size in bold and the 4 is written in beside it. | ✅ done |
| 983 | `heading-5` | `heading-5.tsx` | A line of plain text becomes a level 5 heading: the H grows from body size to its own size in bold and the 5 is written in beside it. | ✅ done |
| 984 | `heading-6` | `heading-6.tsx` | A line of plain text becomes a level 6 heading: the H grows from body size to its own size in bold and the 6 is written in beside it. | ✅ done |
| 985 | `headphone-off` | `headphone-off.tsx` | The healed headphones play the same beats up to both cups thumping; the slash strikes and cups and notes are dead at once | ✅ done |
| 986 | `headphones` | `headphones.tsx` | Listening to music: left cup thumps solid and a quaver jumps out, right cup thumps and a beamed pair replaces it, then both cups thump and the notes hop | ✅ done |
| 987 | `headset` | `headset.tsx` | Answering a call: boom slides up while both earcups thump with the caller's voice, then slides out and a speech bubble pops up from it | ✅ done |
| 1041 | `italic` | `italic.tsx` | A text selection sweeps over the letter, which shows as a cut-out; inside it the letter clicks upright, is thrown into italic, and the selection runs off | ✅ done |
| 1042 | `iteration-ccw` | `iteration-ccw.tsx` | arrow is pulled back round its loop like a toy car, let go, runs the lap anticlockwise laying its line behind it | ✅ done |
| 1043 | `iteration-cw` | `iteration-cw.tsx` | arrow is pulled back round its loop like a toy car, let go, runs the lap clockwise laying its line behind it | ✅ done |
| 1051 | `key` | `key.tsx` | The teeth sink into the shaft leaving a blank key, then are punched out in one hard hit that knocks the key back and throws sparks | ✅ done |
| 1052 | `key-round` | `key-round.tsx` | The key is tossed, spins end over end once and is caught with a dip (overflows 2.5u on purpose) | ✅ done |
| 1053 | `key-square` | `key-square.tsx` | Flick key: the slot is thumbed back and pulls the blade into the fob, then the blade shoots out with a kick | ✅ done |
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
| 1081 | `layout-arrow-down` | `layout-arrow-down.tsx` | The arrow is wound in and runs down the column, and each tile goes solid with a kick as the arrowhead passes it. | ✅ done |
| 1082 | `layout-arrow-right` | `layout-arrow-right.tsx` | The arrow is wound in and runs along the row, and each tile goes solid with a kick as the arrowhead passes it. | ✅ done |
| 1083 | `layout-dashboard` | `layout-dashboard.tsx` | Widgets are resized: the left gutter slides up while the right one slides down (mirrored layout), and back | ✅ done |
| 1084 | `layout-freeform` | `layout-freeform.tsx` | Drag and drop: a mouse pointer comes up to the right tile, grabs it (it goes solid in its grip), drags it down into the free corner and lets go, has a look, then changes its mind and drags it back to where it was. | ✅ done |
| 1085 | `layout-grid` | `layout-grid.tsx` | The crossing of the gutters is dragged to one corner and then to the other, so the tiles grow and shrink before the grid comes back even. | ✅ done |
| 1086 | `layout-grid-circles` | `layout-grid-circles.tsx` | The four balls wind back and roll half a turn round the middle like a carousel | ✅ done |
| 1087 | `layout-grid-plus` | `layout-grid-plus.tsx` | Plus is punched into the empty corner, a fourth tile pops out there and knocks the others outward, then folds back into the plus | ✅ done |
| 1088 | `layout-list` | `layout-list.tsx` | the list loads: text lines are pulled back into their pictures, then each picture comes in solid and shoots out its two lines, row by row | ✅ done |
| 1089 | `layout-panel-left` | `layout-panel-left.tsx` | navigating: a sidebar entry lights up and the tile beside it fills; the pick drops to the next entry and the other tile fills | ✅ done |
| 1090 | `layout-panel-top` | `layout-panel-top.tsx` | switching tabs: a header tab lights up and the tile under it fills; the pick moves to the other tab and the other tile fills | ✅ done |
| 1091 | `layout-template` | `layout-template.tsx` | the template is filled in: header, wide block, narrow block flood solid one after another, hold, then clear out in the same order | ✅ done |
| 1133 | `line-dot-bottom-vertical` | `line-dot-bottom-vertical.tsx` | the dot swallows its line and fills up solid, then fires it: sparks burst off and the line shoots back out as the dot empties | ✅ done |
| 1134 | `line-dot-left-horizontal` | `line-dot-left-horizontal.tsx` | the dot swallows its line and fills up solid, then fires it: sparks burst off and the line shoots back out as the dot empties | ✅ done |
| 1135 | `line-dot-right-horizontal` | `line-dot-right-horizontal.tsx` | the dot swallows its line and fills up solid, then fires it: sparks burst off and the line shoots back out as the dot empties | ✅ done |
| 1136 | `line-dot-top-vertical` | `line-dot-top-vertical.tsx` | the dot swallows its line and fills up solid, then fires it: sparks burst off and the line shoots back out as the dot empties | ✅ done |
| 1137 | `line-height` | `line-height.tsx` | The lines above and below close in until the letter is squashed flat, then it springs up tall and pushes them far apart. | ✅ done |
| 1138 | `line-squiggle` | `line-squiggle.tsx` | A marble run: the squiggle is the track, and two marbles are let go at the top, creep round the first bend, dive down, swoop up over the hump, down again and round the loop, one chasing the other, and are gone. | ✅ done |
| 1139 | `line-style` | `line-style.tsx` | The dots and dashes close up into solid lines, then the lines snap apart again: first into dashes, then into dots. | ✅ done |
| 1178 | `lock` | `lock.tsx` | Locked up tight: the shackle springs out and swings wide open, hangs there, then slams shut, and with the click the whole lock turns solid black with a white keyhole; then the ink runs back out through the keyhole. | ✅ done |
| 1179 | `lock-keyhole` | `lock-keyhole.tsx` | The shackle swings open and snaps shut, and the lock turns solid around a white keyhole before the ink runs back out through it. | ✅ done |
| 1180 | `lock-keyhole-open` | `lock-keyhole-open.tsx` | Opened with the key: the shackle is slammed shut and the lock turns solid black; a key goes into the white keyhole, turns a quarter, and with the click the shackle springs open and the ink runs out of the lock. | ✅ done |
| 1181 | `lock-open` | `lock-open.tsx` | Click, and it is free: the open shackle is slammed shut and the lock turns solid black, holds, then the shackle springs open again with a click that sparks at its tip and all the ink runs out of the lock. | ✅ done |
| 1182 | `log-in` | `log-in.tsx` | Type your password: the arrow is backspaced down to a single dot, a second and a third dot are typed after it, and on enter the three dots run together into the arrow, which shoots in through the doorway. | ✅ done |
| 1183 | `log-out` | `log-out.tsx` | Gone home: the arrow winds up inside and shoots off out of the doorway, the door swings shut behind it and it is dark, only the white doorknob to be seen; then the door is opened again and the next one steps out. | ✅ done |
| 1222 | `margin` | `margin.tsx` | Keep your distance: the box swells until it fills the whole page; then the margins inflate out of all four edges like airbags, solid black, and squeeze it down to a little square, and let go, leaving just the right amount of white space. | ✅ done |
| 1223 | `margin-bottom` | `margin-bottom.tsx` | Keep your distance: the box stretches out until it touches the bottom edge; then the margin inflates out of that edge like an airbag, solid black, shoves the box clear off it, and let go, leaving just the right amount of white space. | ✅ done |
| 1224 | `margin-horizontal` | `margin-horizontal.tsx` | Keep your distance: the box stretches out until it touches the edges on both sides; then the margins inflate out of the left and the right edge like airbags, solid black, and squeeze it flat between them, and let go, leaving just the right amount of white space. | ✅ done |
| 1225 | `margin-left` | `margin-left.tsx` | Keep your distance: the box stretches out until it touches the left edge; then the margin inflates out of that edge like an airbag, solid black, shoves the box clear off it, and let go, leaving just the right amount of white space. | ✅ done |
| 1226 | `margin-right` | `margin-right.tsx` | Keep your distance: the box stretches out until it touches the right edge; then the margin inflates out of that edge like an airbag, solid black, shoves the box clear off it, and let go, leaving just the right amount of white space. | ✅ done |
| 1227 | `margin-top` | `margin-top.tsx` | Keep your distance: the box stretches out until it touches the top edge; then the margin inflates out of that edge like an airbag, solid black, shoves the box clear off it, and let go, leaving just the right amount of white space. | ✅ done |
| 1228 | `margin-vertical` | `margin-vertical.tsx` | Keep your distance: the box stretches out until it touches the edges on both sides; then the margins inflate out of the top and the bottom edge like airbags, solid black, and squeeze it flat between them, and let go, leaving just the right amount of white space. | ✅ done |
| 1274 | `mic` | `mic.tsx` | Sound waves run in from both sides and each one that arrives makes the level in the capsule jump higher until it is full, then it drains | ✅ done |
| 1275 | `mic-audio-lines` | `mic-audio-lines.tsx` | bars hush to dots while the voice fills the mic, then a tall crest rolls from the centre bars outwards | ✅ done |
| 1276 | `mic-off` | `mic-off.tsx` | The healed mic picks up waves and fills to the top; the slash strikes and waves and level are gone at once | ✅ done |
| 1277 | `mic-signal` | `mic-signal.tsx` | signal goes silent, the mic fills, then a pulse jumps from near to far waves twice until all are on | ✅ done |
| 1307 | `moon` | `moon.tsx` | phases: the shadow slides off to a full moon with craters, holds, and slides back (shorter hold) | ✅ done |
| 1308 | `moon-star` | `moon-star.tsx` | the moon waxes full and its star spins out in the light; the shadow returns and the star flares up again (shorter hold) | ✅ done |
| 1317 | `mouse` | `mouse.tsx` | The wheel swells and is rolled all the way down through the body twice, each time followed by the next turn from the top. | ✅ done |
| 1318 | `mouse-left` | `mouse-left.tsx` | Double click: the left button is pressed, click, click, and turns solid each time, and out of it a window flies open over the mouse, with a solid title bar and a page that fills up with text; then it is closed again. | ✅ done |
| 1319 | `mouse-off` | `mouse-off.tsx` | The slash pulls back and the wheel rolls down through the body, until the slash strikes and it stops dead. | ✅ done |
| 1320 | `mouse-pointer` | `mouse-pointer.tsx` | The pointer drags a dashed selection box open, lets go, and everything in the box is selected, solid; then it is itself again. | ✅ done |
| 1321 | `mouse-pointer-2` | `mouse-pointer-2.tsx` | Freehand: the pointer pulls itself together, turns solid and draws a heart in one go, right round from the tip back to the tip; a click, and the heart fills up and beats, lub-dub; then it is gone and the pointer is itself again. | ✅ done |
| 1322 | `mouse-pointer-2-off` | `mouse-pointer-2-off.tsx` | No drawing here: the slash pulls out, the pointer heals, pulls itself together and starts to draw a heart, like in mouse-pointer-2, but half way round it is whipped back to its place and the slash comes down on it, straight through pointer and drawing. | ✅ done |
| 1323 | `mouse-pointer-ban` | `mouse-pointer-ban.tsx` | Access denied: the slash steps aside and the ring looks like a button, the pointer cannot resist, dashes over and clicks it, solid; then the slash slams down through it, white on ink, no!, and the pointer is thrown out head over heels, back into its corner. | ✅ done |
| 1324 | `mouse-pointer-click` | `mouse-pointer-click.tsx` | sparks fly off as the pointer draws back, it darts in, clicks solid and fresh sparks burst out | ✅ done |
| 1325 | `mouse-right` | `mouse-right.tsx` | Right click: the button is pressed and turns solid, and the context menu drops out of it over the mouse, black with three white entries; the highlight runs down them, one, two, three, the last one is clicked and blinks, and the menu is gone. | ✅ done |
| 1349 | `nfc` | `nfc.tsx` | Tap to pay: the waves fall silent, a phone is held up to the reader, beep, beep, and the waves run out from it, near to far, twice, while a tick lights up on its screen: paid. Then the phone is put away and its first wave is back. | ✅ done |
| 1463 | `pilcrow` | `pilcrow.tsx` | The bowl of the paragraph mark fills with solid ink and its two stems strike down in bold, one after the other, before the ink runs back out. | ✅ done |
| 1464 | `pilcrow-left` | `pilcrow-left.tsx` | the arrow backs up to where the line begins and the mark is inked solid, then it runs left leaving a line of words behind it, which close up into its shaft as the ink dries | ✅ done |
| 1465 | `pilcrow-right` | `pilcrow-right.tsx` | the arrow backs up to where the line begins and the mark is inked solid, then it runs right leaving a line of words behind it, which close up into its shaft as the ink dries | ✅ done |
| 1488 | `pointer` | `pointer.tsx` | The pointing finger is pressed down and three short rays spring out above its tip, then the finger comes up again. | ✅ done |
| 1489 | `pointer-off` | `pointer-off.tsx` | The slash pulls back and the finger starts to press, then the slash strikes across the hand and stops it. | ✅ done |
| 1511 | `radio` | `radio.tsx` | old waves roll out of frame, the dot thumps twice and each thump throws a new pair of waves outward | ✅ done |
| 1512 | `radio-off` | `radio-off.tsx` | slash pulls back and the cuts heal, the dot broadcasts two pairs of waves, then the slash strikes and everything stops dead, jolted along the slash | ✅ done |
| 1513 | `radio-receiver` | `radio-receiver.tsx` | turned on and playing: the aerial swings up, and on each beat the light swells, the set thumps and a music note jumps out of its top and floats away | ✅ done |
| 1514 | `radio-tower` | `radio-tower.tsx` | a charge runs up the mast into the beacon, which swells and throws a pair of waves; a second charge sends the inner pair | ✅ done |
| 1537 | `recycle` | `recycle.tsx` | three arrows wind back, then chase one another one full turn round the triangle and brake | ✅ done |
| 1538 | `redo` | `redo.tsx` | Do it again: the arrow is drawn back over its arc, let go, and as it leaps over it again the scribble that undo swallowed is put back, the whole line of it written out in one go behind the arrow; it stays for a beat and then runs off along itself. The other half of undo. | ✅ done |
| 1539 | `redo-2` | `redo-2.tsx` | Do it again: the arrow is hauled back towards the bend, held for a beat, then let go: it shoots off to the right and the thread flies out behind it into the very tangle that undo-2 reeled in; it lies there for a beat, then it is pulled straight. The line, longer at both ends, is an __fx- copy with a dash as its visible part. The other half of undo-2. | ✅ done |
| 1540 | `redo-dot` | `redo-dot.tsx` | Spill it again: the arrow is drawn back over its arc, let go, and as it lands on the other side the dot goes splat, a big blot with splashes, just like before it was undone; it stays for a beat and then the ink runs back together into a tidy little dot. The other half of undo-dot. | ✅ done |
| 1541 | `refresh-ccw` | `refresh-ccw.tsx` | The arrows wind back and gather their tails in, then whirl once round anticlockwise with the tails streaming out behind until the ring is whole again. | ✅ done |
| 1542 | `refresh-ccw-dot` | `refresh-ccw-dot.tsx` | Undo: the dot swells up and bursts, and its bits fly apart in all directions; then the arrows wind back and whirl once right round backwards, and that drags the bits round with them, spiralling in, until they are all back together in one solid dot, with a thump. | ✅ done |
| 1543 | `refresh-cw` | `refresh-cw.tsx` | The arrows wind back and gather their tails in, then whirl once round clockwise with the tails streaming out behind until the ring is whole again. | ✅ done |
| 1544 | `refresh-cw-off` | `refresh-cw-off.tsx` | The slash pulls out and the arrows wind back and start their lap, but half way round the slash strikes down and stops them dead. | ✅ done |
| 1548 | `repeat` | `repeat.tsx` | Two arrows pull back, then chase each other one full lap clockwise round the track, each head steering through the corners behind its own line | ✅ done |
| 1549 | `repeat-1` | `repeat-1.tsx` | repeat's lap as a lap counter: the 1 is wiped at the start and written back as the lap completes; heads now steer cleanly through the corners | ✅ done |
| 1550 | `repeat-2` | `repeat-2.tsx` | Two arrows pull back down their sides, then chase each other one full lap round the square, heads steering cleanly through the corners | ✅ done |
| 1578 | `rows-2` | `rows-2.tsx` | Laid out: two solid rows are shot in from the left, one after another, and each one slams into the right wall and knocks the frame over a notch; with all two in place only the gutters stay white, and then one after another runs out through it | ✅ done |
| 1579 | `rows-2-plus-bottom` | `rows-2-plus-bottom.tsx` | the plus pushes in from the bottom edge and shoves the divider up, a solid new row sweeps in from the left with the plus cut out of it, holds, runs out on the right, and plus and divider glide back | ✅ done |
| 1580 | `rows-2-plus-top` | `rows-2-plus-top.tsx` | the plus pushes in from the top edge and shoves the divider down, a solid new row sweeps in from the left with the plus cut out of it, holds, runs out on the right, and plus and divider glide back | ✅ done |
| 1581 | `rows-3` | `rows-3.tsx` | Laid out: three solid rows are shot in from the left, one after another, and each one slams into the right wall and knocks the frame over a notch; with all three in place only the gutters stay white, and then one after another runs out through it | ✅ done |
| 1582 | `rows-4` | `rows-4.tsx` | Laid out: four solid rows are shot in from the left, one after another, and each one slams into the right wall and knocks the frame over a notch; with all four in place only the gutters stay white, and then one after another runs out through it | ✅ done |
| 1583 | `rss` | `rss.tsx` | the dot winds back into its corner and punches twice, each punch throwing a new wave that shoves the others outward | ✅ done |
| 1585 | `ruler` | `ruler.tsx` | The ruler swings level, a line is ruled along its edge with each mark jumping out to count it off, and it swings back as the line runs off the end. | ✅ done |
| 1586 | `ruler-dimension-line` | `ruler-dimension-line.tsx` | The end of the dimension line slides in as the ruler marks draw back, then it is pulled out to full length and the marks drop in behind it. | ✅ done |
| 1603 | `scan` | `scan.tsx` | The four brackets spread, a laser line sweeps down and back up between them, and the brackets snap in and lock on before they open out again. | ✅ done |
| 1604 | `scan-barcode` | `scan-barcode.tsx` | The brackets spread, a laser line runs down the bars and leaves them thick and bold behind it, and the brackets snap in: read. | ✅ done |
| 1605 | `scan-box` | `scan-box.tsx` | A scanner line runs down the box, which turns solid behind it, and the brackets snap in on it before everything opens up again. | ✅ done |
| 1606 | `scan-eye` | `scan-eye.tsx` | Access granted: the brackets spread, the eye looks left and looks right, then holds still while the laser runs down it and leaves it solid black; the brackets snap in and a white tick is flicked across it: it really is you. One blink, and it is an eye again. | ✅ done |
| 1607 | `scan-face` | `scan-face.tsx` | Face ID: the face rolls once around, the brackets lock and the eyes blink | ✅ done |
| 1608 | `scan-heart` | `scan-heart.tsx` | The brackets spread, a laser line runs down the heart and leaves it solid, and as the brackets snap in the heart gives one strong beat. | ✅ done |
| 1609 | `scan-line` | `scan-line.tsx` | The brackets spread and the line runs up, sweeps all the way down and comes back to the middle, where the brackets snap in on it. | ✅ done |
| 1610 | `scan-qr-code` | `scan-qr-code.tsx` | The brackets spread, a laser line runs down the code and leaves its finder square solid, and the brackets snap in: read. | ✅ done |
| 1611 | `scan-search` | `scan-search.tsx` | The brackets spread, the magnifier looks in one corner and then the other, and back in the middle the brackets snap in on it and it lights up solid. | ✅ done |
| 1612 | `scan-square` | `scan-square.tsx` | The brackets spread, a laser line runs down the square and leaves it solid, and the brackets snap in tight on it: captured. | ✅ done |
| 1613 | `scan-text` | `scan-text.tsx` | The lines of text draw back, a scanner line sweeps down and writes each one out as it passes, and the brackets snap in. | ✅ done |
| 1625 | `search` | `search.tsx` | The lines of a list race up through the glass and stop on the right one, thick and solid in the middle, before the list runs on. | ✅ done |
| 1626 | `search-check` | `search-check.tsx` | Is this it? No. The magnifier goes over one thing after another, a triangle, a square, and then a star: that is the one; the glass goes solid black and the tick is flicked across it in white, and then the ink runs out. | ✅ done |
| 1627 | `search-code` | `search-code.tsx` | The angle brackets run up out of the glass, indented lines of code come through it and stop for a beat, then they run on and the brackets are back. | ✅ done |
| 1628 | `search-exclamation-point` | `search-exclamation-point.tsx` | Lines race through the glass without a stop, then the exclamation mark drops back in from above and lands hard, knocking the glass down. | ✅ done |
| 1629 | `search-slash` | `search-slash.tsx` | The slash pulls out, a list races through the glass without a stop until nothing is left, and the slash strikes across the empty glass. | ✅ done |
| 1630 | `search-sparkles` | `search-sparkles.tsx` | Ask the smart one: the two sparkles dive into the glass, which closes round them, and light up as two big solid stars that twinkle, first one, then the other; then the glass opens and they pop back out to their corner. | ✅ done |
| 1631 | `search-x` | `search-x.tsx` | Not that one either: the magnifier goes over one thing after another; a ball, no, the X is struck through it in white, one stroke, two strokes; a square, no, crossed out as well; and after that there is nothing left, and the X stands alone. The lens takes a knock from each X. | ✅ done |
| 1636 | `separator-horizontal` | `separator-horizontal.tsx` | the line withdraws and the two halves close into a diamond, then the line shoots out from the middle and drives them apart | ✅ done |
| 1637 | `separator-vertical` | `separator-vertical.tsx` | the line withdraws and the two halves close into a diamond, then the line shoots out from the middle and drives them apart | ✅ done |
| 1688 | `signal` | `signal.tsx` | bars drop out from tallest to shortest down to the dot, then climb back one after another | ✅ done |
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
| 1910 | `subscript` | `subscript.tsx` | x and a full-size 2 are typed, the 2 is selected and sent down small below the line | ✅ done |
| 1919 | `superscript` | `superscript.tsx` | x and a full-size 2 are typed, the 2 is selected and sent up small above the line | ✅ done |
| 1957 | `text-align-center` | `text-align-center.tsx` | the lines clear to the middle and a caret types them again, each keystroke pushing the line outwards both ways so it stays centred | ✅ done |
| 1958 | `text-align-end` | `text-align-end.tsx` | the lines clear to the right edge and a caret that stays there types them again, pushing each line out to the left | ✅ done |
| 1959 | `text-align-justify` | `text-align-justify.tsx` | the lines clear, a caret types each one to a ragged length and it snaps out flush with both edges | ✅ done |
| 1960 | `text-align-justify-center` | `text-align-justify-center.tsx` | the lines clear, a caret types the full ones, which snap out flush, and the short last one grows out of the middle | ✅ done |
| 1961 | `text-align-justify-end` | `text-align-justify-end.tsx` | the lines clear, a caret types the full ones, which snap out flush, and the short last one is pushed out from the right edge | ✅ done |
| 1962 | `text-align-justify-start` | `text-align-justify-start.tsx` | the lines are cleared, a caret types the full ones and they snap out flush, then the short last one from the left | ✅ done |
| 1963 | `text-align-start` | `text-align-start.tsx` | the lines are cleared to the left edge and a caret types them again, line after line | ✅ done |
| 1964 | `text-cursor` | `text-cursor.tsx` | the I-beam glides left, drags a solid text selection out to the right, drops it and glides home | ✅ done |
| 1965 | `text-cursor-input` | `text-cursor-input.tsx` | the cursor blinks, types a word letter by letter along the field, blinks, sends it and is home | ✅ done |
| 1966 | `text-initial` | `text-initial.tsx` | The A shrinks to an ordinary letter with the text running under it, then swells into a drop cap and shoves both lines aside | ✅ done |
| 1967 | `text-pen` | `text-pen.tsx` | The pen drags back along the last line taking the ink off, then rewrites it in three small strokes and returns | ✅ done |
| 1968 | `text-quote` | `text-quote.tsx` | The two quoted lines draw back to the bar, a big quotation mark pops up in their place, then the words pour out of it line by line | ✅ done |
| 1969 | `text-search` | `text-search.tsx` | The magnifying glass slides out over the middle line and, as it moves back, the words appear behind it highlighted in bold. | ✅ done |
| 1970 | `text-wrap` | `text-wrap.tsx` | The arrow is pulled back to its own row, then runs right, swings round the bend and pushes the wrapped word out | ✅ done |
| 2001 | `touchpad` | `touchpad.tsx` | a fingertip swipes across the pad as a stretching streak, then the left button is clicked solid | ✅ done |
| 2002 | `touchpad-off` | `touchpad-off.tsx` | slash retracts, a fingertip swipes across the healed pad, the slash strikes before the click | ✅ done |
| 2039 | `type` | `type.tsx` | The T's arms draw in to make a text cursor, it blinks, and the T is typed as the arms shoot back out | ✅ done |
| 2040 | `type-outline` | `type-outline.tsx` | The hollow T is lifted and struck onto the page, prints solid, and the ink drains out from the top | ✅ done |
| 2043 | `underline` | `underline.tsx` | The U hops while the line gathers under it, slams down and squeezes the line out to both sides | ✅ done |
| 2093 | `vector-polygon` | `vector-polygon.tsx` | one corner is picked (turns solid) and dragged deep into the shape with its two edges following, then dragged back | ✅ done |
| 2094 | `vector-square` | `vector-square.tsx` | the bottom-right handle is picked (turns solid) and dragged in so the whole box shrinks to the opposite corner, then dragged back out | ✅ done |
| 2176 | `zoom-in` | `zoom-in.tsx` | The magnifier drops back into the distance, then comes right up to you with its plus big and bold in the glass, and settles | ✅ done |
| 2177 | `zoom-out` | `zoom-out.tsx` | The minus stretches wide across the glass, then the magnifier falls back into the distance and comes home at its own size | ✅ done |

Improved in this batch (their rows above are updated): `map-pin-minus`, `building-complex`, `building-complex-plus`, `church`, `factory`, `mail-clock`, `mail-dot`, `image`, `image-sparkles`, `heart-handshake`, `person-height`, `sticky-note-plus`, `sticky-note-x`, `sticky-notes`, `package-2`, `package-plus`, `package-x`, `clipboard-pen`, `land-plot`, `shield-cog`, `shield-cog-corner`, `laptop-minimal-check`, `ticket-minus`, `sticky-note-minus`.

## Batch 36 — 20 agents in parallel, by family (wave 4) (1352 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 296 | `bus-front` | `bus-front.tsx` | Goes into service: headlights on, windscreen dark, and the lit destination blind rolls past 7 to 42 | ✅ done |
| 341 | `car-battery` | `car-battery.tsx` | charges: a solid level climbs the case in three gulps with + and - knocked out, the posts jump live, then the charge drains | ✅ done |
| 342 | `car-front` | `car-front.tsx` | Unlocked by key fob: folded mirrors flick out and the front flashes solid twice round two big headlights | ✅ done |
| 343 | `car-taxi-front` | `car-taxi-front.tsx` | The roof light comes on and shines while a chequerboard band blinks across the front | ✅ done |
| 344 | `caravan` | `caravan.tsx` | Night falls, only window and door are lit, the lights go out one by one and two Zs float up | ✅ done |
| 350 | `carets-to-axis-dashed-horizontal` | `carets-to-axis-dashed-horizontal.tsx` | The carets back off while the dashes bunch into a short bar between them, then pinch it and the dashes squirt back out to their places | ✅ done |
| 351 | `carets-to-axis-dashed-vertical` | `carets-to-axis-dashed-vertical.tsx` | Same squeeze sideways: the dashes bunch up, the carets pinch them and they fly back out along the axis | ✅ done |
| 352 | `carets-to-axis-horizontal` | `carets-to-axis-horizontal.tsx` | The carets back off while the axis gathers into a short bar, then pinch it and it squirts out to full length | ✅ done |
| 353 | `carets-to-axis-vertical` | `carets-to-axis-vertical.tsx` | Same squeeze sideways: the gathered axis is pinched by the carets and shoots out up and down | ✅ done |
| 354 | `carrot` | `carrot.tsx` | crunch, crunch: two clean round bites take the tip, jerking the carrot and flicking its leaves; then it grows back | ✅ done |
| 355 | `carton` | `carton.tsx` | Black cow patches splash onto the milk carton one after another until it is spotted like a Friesian | ✅ done |
| 356 | `carton-off` | `carton-off.tsx` | The cuts heal and cow patches start to splash on; the slash strikes and knocks them all off | ✅ done |
| 367 | `chart-area` | `chart-area.tsx` | A surge rolls through the data from left to right, point by point, and ends as the high on the right | ✅ done |
| 373 | `chart-bell-curve` | `chart-bell-curve.tsx` | Galton board: the curve lies flat, balls drop onto it one after another and the pile grows until it is a bell | ✅ done |
| 380 | `chart-gantt` | `chart-gantt.tsx` | A deadline line drops in and drives the task bars back against the axis, then backs off and they slide out to their dates | ✅ done |
| 386 | `chart-no-axes-combined` | `chart-no-axes-combined.tsx` | Everything sinks low and flat, then the columns shoot up one after another and lift the trend line above them | ✅ done |
| 387 | `chart-no-axes-gantt` | `chart-no-axes-gantt.tsx` | The tasks draw in to their start dates, then each runs out to its full length as a bold bar, one starting as the one before it finishes. | ✅ done |
| 389 | `chart-quadrant` | `chart-quadrant.tsx` | The dividers swing a quarter turn like a revolving door and carry every item into the next quadrant | ✅ done |
| 391 | `chart-scatter` | `chart-scatter.tsx` | finding the trend: the scattered points fall into line, a trend line is struck through them, and they scatter back | ✅ done |
| 435 | `circle` | `circle.tsx` | drawn with a compass: an arm reaches from the centre to the rim, winds back 300° taking the line up, then sweeps round drawing the circle again and folds away | ✅ done |
| 457 | `circle-divide` | `circle-divide.tsx` | Division: the bar and both dots rush together into one big whole, a solid disc. Then the bar cuts straight through it and splits it in two: the halves are flung apart, up and down, hang there a beat, and shrink into the two dots of the sign. | ✅ done |
| 459 | `circle-dot` | `circle-dot.tsx` | This one: a radio button. The dot goes out, a pointer glides in and clicks, and at the click the dot bursts in big and solid, nearly filling the ring; the pointer leaves and it settles to its size: selected. | ✅ done |
| 462 | `circle-equal` | `circle-equal.tsx` | long and short bar: the surplus breaks off, drops onto the short one, and the sign lights up solid (square-equal still tilts) | ✅ done |
| 486 | `circle-letter-p-off` | `circle-letter-p-off.tsx` | the slash pulls back and the ring and P heal, the freed P jumps up, then the slash strikes back through it, drives it home and jolts the sign 1px | ✅ done |
| 500 | `circle-pause` | `circle-pause.tsx` | the two bars pump against each other like pistons, then the button is pressed and both stop dead level (square-pause) | ✅ done |
| 501 | `circle-percent` | `circle-percent.tsx` | Counting up to a hundred: the circle fills in solid like a pie chart, a quarter at a time, 25, 50, 75, 100 percent, with the sign showing white where the ink covers it; it stands there full, and then the ink runs out the way it came in. | ✅ done |
| 507 | `circle-power` | `circle-power.tsx` | the upright is pushed in like a plunger and the arc goes out; it pops up and a fresh charge races round the arc (square-power) | ✅ done |
| 508 | `circle-question-mark` | `circle-question-mark.tsx` | The hook of the question mark reels down into its dot and springs back out larger in one sweep before it settles. | ✅ done |
| 509 | `circle-slash` | `circle-slash.tsx` | the slash winds back and strikes from rim to rim, the ring's halves slip apart along the cut, hang and slide back (square-slash) | ✅ done |
| 510 | `circle-slash-2` | `circle-slash-2.tsx` | nothing left: the slash pulls out, the ring fills up like a glass, the slash strikes and the contents part along the cut and are wiped out to the rim | ✅ done |
| 511 | `circle-small` | `circle-small.tsx` | The ring closes in to a solid dot, grows big and bold as if switched on, then settles to its own size and opens up again from the middle. | ✅ done |
| 514 | `circle-stop` | `circle-stop.tsx` | the little square spins up faster and faster until the button is pressed: it halts dead square and lights up solid (square-stop) | ✅ done |
| 517 | `circle-x` | `circle-x.tsx` | two slashes: each stroke strikes and blacks out its half of the ring, until the X stands in white; the ink clears from the middle | ✅ done |
| 521 | `clef-alto` | `clef-alto.tsx` | viola string: the outer bar is plucked far out, let go and twangs while the sound shoves the curls away | ✅ done |
| 522 | `clef-bass` | `clef-bass.tsx` | the head booms twice like a speaker cone and the two dots turn into sound waves | ✅ done |
| 523 | `clef-treble` | `clef-treble.tsx` | a round note head rolls back along the line taking it up, then races round laying the whole clef again | ✅ done |
| 534 | `clipboard-type` | `clipboard-type.tsx` | T draws in its arms into a text cursor, jumps to the line start, types a word in three strokes, blinks, backspaces and opens into the T again (new) | ✅ done |
| 535 | `clipboard-x` | `clipboard-x.tsx` | Two slashes put the X on, each jolting the board; the clip springs open and the crossed-out sheet drops off, the X having gone through to the page below (new) | ✅ done |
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
| 701 | `drum` | `drum.tsx` | drum fill: sticks strike left, right, left, right and the drum jumps under each hit | ✅ done |
| 714 | `eighth-note` | `eighth-note.tsx` | struck, the head fills solid; struck again, a second flag flicks out (a sixteenth); then it folds in and drains | ✅ done |
| 715 | `eighth-notes` | `eighth-notes.tsx` | the heads are struck da-dum and fill; struck together, a second beam shoots across; then it runs back and they drain | ✅ done |
| 716 | `eject` | `eject.tsx` | The triangle presses down on the bar, which goes solid, then pushes back up and carries the load out through its tip. | ✅ done |
| 718 | `ellipse` | `ellipse.tsx` | Drawn the gardener's way: a pencil runs round on a taut string between two pegs, leaving the ellipse behind it | ✅ done |
| 719 | `ellipsis` | `ellipsis.tsx` | And so on: the first dot leapfrogs over the other two to the front as they move up a place, then the next one follows | ✅ done |
| 720 | `ellipsis-vertical` | `ellipsis-vertical.tsx` | And so on: the top dot swings out around the other two to the bottom as they move up a place, then the next one follows | ✅ done |
| 723 | `equal` | `equal.tsx` | the top bar grows long and the bottom one short; the surplus piece breaks off, tumbles onto the short one and makes them equal | ✅ done |
| 724 | `equal-approximately` | `equal-approximately.tsx` | ripples run along the wavy bars while their lengths trade places, long and short, and come out about the same | ✅ done |
| 725 | `equal-approximately-not` | `equal-approximately-not.tsx` | the slash pulls back, one rippling bar runs long and the other short, the slash strikes, stops the ripples and jolts the sign | ✅ done |
| 726 | `equal-not` | `equal-not.tsx` | Slash pulls back, top bar runs out long while the bottom one draws in short (plainly unequal), the slash strikes through, bars even out | ✅ done |
| 727 | `eraser` | `eraser.tsx` | Tipped up on its corner, it scrubs right along its ground line in two hard strokes until the line is rubbed out, then slides home leaving the line behind it | ✅ done |
| 731 | `exclamation-mark` | `exclamation-mark.tsx` | Shout: stem draws down to its dot, then shoots up in heavy bold type with noise lines bursting on both sides, calms to normal weight | ✅ done |
| 747 | `fast-forward` | `fast-forward.tsx` | Solid arrow-shaped bursts stream through both triangles, faster and faster, and the last one carries the pair out to the right (rewind should mirror this) | ✅ done |
| 810 | `film` | `film.tsx` | The strip is pulled down frame by frame: a small heart comes in on one frame, a big one on the next, and both run out at the bottom | ✅ done |
| 871 | `forklift` | `forklift.tsx` | a crate lands on the forks, the truck noses down under the weight, the forks carry it up the mast and set it down | ✅ done |
| 951 | `guitar` | `guitar.tsx` | A pick strums down across the twanging strings and two music notes spring out, one after the other | ✅ done |
| 952 | `guitar-electric` | `guitar-electric.tsx` | A pick slams one power chord; the strings ring on and a lightning bolt cracks out of them | ✅ done |
| 953 | `half-note` | `half-note.tsx` | Struck twice, it runs through the note values: the head fills up (quarter), a flag flicks out (eighth), then it returns to a half note | ✅ done |
| 974 | `hash` | `hash.tsx` | The two uprights are drawn up and strike back down, then the two crossbars shoot across them, all bold for a moment. | ✅ done |
| 997 | `helicopter` | `helicopter.tsx` | Rotors spin up and it lifts straight off out of the frame, the downwash curling away along the ground, then lands | ✅ done |
| 998 | `hexagon` | `hexagon.tsx` | The six facets turn solid one after another, clockwise from the top, close up into one solid shape for a beat, and go out in the same order. | ✅ done |
| 999 | `highlighter` | `highlighter.tsx` | The marker stands up on its chisel tip and sweeps across, laying a thick solid band; the band sits a beat and dries off from its start as the marker swings back | ✅ done |
| 1006 | `hot-air-balloon` | `hot-air-balloon.tsx` | the envelope sags, the burner flame roars up out of the basket and the hot air fills it out taut, then it eases back | ✅ done |
| 1038 | `infinity` | `infinity.tsx` | Line opens and chases its own tail round the eight for two laps until head catches tail | ✅ done |
| 1049 | `kayak` | `kayak.tsx` | A paddler pops up in the cockpit and strokes one side then the other, wet blades solid, leaving rings on the water | ✅ done |
| 1057 | `lambda` | `lambda.tsx` | Arrow function: short leg falls flat and splits into =, long stroke runs on into the arrow head, reads => for a beat, folds back | ✅ done |
| 1234 | `medal` | `medal.tsx` | comes forward as a big solid coin that counts 3, 2, 1, holds first place, then hangs back on its ribbon | ✅ done |
| 1273 | `metronome` | `metronome.tsx` | The weighted arm swings fully over and back, twice, with tick strokes sparking off the weight at each end | ✅ done |
| 1288 | `minus` | `minus.tsx` | Takes away: two pieces are knocked off the bar and drop, the stub shoots back out to full length | ✅ done |
| 1311 | `moped` | `moped.tsx` | off on a delivery: it rolls back and shoots out of the frame with its front wheel light, leaving a puff of exhaust, then rides in from the other side, brakes with its nose diving over the front wheel and settles | ✅ done |
| 1313 | `motorbike` | `motorbike.tsx` | wheelie: it rolls back, rears up on its back wheel, rides the balance point for a beat, then the front wheel drops back onto the road | ✅ done |
| 1359 | `numbers` | `numbers.tsx` | 1, 2 and 3 pull back, then run one lap round their triangle through each other's places and end in order | ✅ done |
| 1362 | `octagon` | `octagon.tsx` | Painted in as a solid stop sign, then the word goes up in white one letter at a time: S, T, O, P | ✅ done |
| 1363 | `octagon-exclamation-point` | `octagon-exclamation-point.tsx` | Alarm: the mark jumps twice and the sign flashes solid behind it each time | ✅ done |
| 1364 | `octagon-minus` | `octagon-minus.tsx` | No entry: the minus draws in, then punches out into the wide white bar as the sign floods solid | ✅ done |
| 1365 | `octagon-pause` | `octagon-pause.tsx` | The bars dance like an equaliser, then stop dead level and the sign floods solid: paused | ✅ done |
| 1366 | `octagon-x` | `octagon-x.tsx` | The X lifts off tilted and slams back down; the blow knocks the sign down a pixel and floods it solid, X in white | ✅ done |
| 1367 | `omega` | `omega.tsx` | Big O: feet reel in, the ring closes and swells into a big O, then opens and sets its feet down | ✅ done |
| 1383 | `paint-bucket` | `paint-bucket.tsx` | Rocks back, tips over its lip and pours a fat stream into a pool while the paint inside stays level; the tail falls away and one last drop falls into its place | ✅ done |
| 1384 | `paint-gun` | `paint-gun.tsx` | Swings up, the trigger is squeezed and it sweeps down, specks streaking out and a solid coat growing down the wall; the coat runs off and a last puff of specks spreads to rest | ✅ done |
| 1385 | `paint-roller` | `paint-roller.tsx` | Run up to the top, pulled down in one long stroke with a solid band of paint left above it, held, then rolled back up over the band | ✅ done |
| 1386 | `paintbrush` | `paintbrush.tsx` | Cocked back, then swept down and round in an arc, leaving one fat curved brushstroke that runs dry from its start as the brush comes back | ✅ done |
| 1387 | `paintbrush-vertical` | `paintbrush-vertical.tsx` | Paint soaks down through the bristles in a wavy front until they are loaded solid, then runs on through, and two fat drops swell under the brush one after the other, fall and splat | ✅ done |
| 1414 | `parentheses` | `parentheses.tsx` | Three dots are typed between them as they make room, then they clap shut over the dots and reopen empty | ✅ done |
| 1418 | `pause` | `pause.tsx` | The two bars pump like pistons, stop dead level and turn solid as the button is pressed | ✅ done |
| 1421 | `pen` | `pen.tsx` | Picked up, signs a tall wave that calms into a flourish, rolling upright as it writes with the nib on the ink; the ink dries off and the pen swings home | ✅ done |
| 1422 | `pen-line` | `pen-line.tsx` | Set down at the start of the line, which draws back to meet it, then rules the line out again in one confident stroke, tipping upright, and swings home | ✅ done |
| 1423 | `pen-off` | `pen-off.tsx` | The slash pulls back and the pen heals and starts to sign like pen; the slash strikes, knocks it back to its place and cuts it, and the ink is gone | ✅ done |
| 1431 | `percent` | `percent.tsx` | Slash winds back, swings half a turn like a bat and knocks both zeros round into each other's places | ✅ done |
| 1447 | `phi` | `phi.tsx` | Stem is drawn up out of the ring, held, then driven back down through it, dragging the ring down the rod before it slides home | ✅ done |
| 1457 | `pi` | `pi.tsx` | pulls its legs into its roof and 3 .1 4 rolls down out of it, then rolls up again | ✅ done |
| 1458 | `piano` | `piano.tsx` | A run up the five white keys, then a held chord that sinks the piano; a note flies out on each | ✅ done |
| 1460 | `picture-in-picture` | `picture-in-picture.tsx` | The arrow darts into the small window and knocks it out of the screen, where it lights up solid, then it is drawn back | ✅ done |
| 1461 | `picture-in-picture-2` | `picture-in-picture-2.tsx` | The small window goes into the screen, whose corner snaps shut, then breaks out through it, lit up solid | ✅ done |
| 1472 | `plane` | `plane.tsx` | holding pattern: it eases back, then banks left into a full circle around a point off its wing and rolls out on its original heading | ✅ done |
| 1473 | `plane-landing` | `plane-landing.tsx` | touchdown: it sinks to the runway, flares level, touches with a puff of tyre smoke and rolls out of the frame; the next one glides in from the top left onto the same approach | ✅ done |
| 1474 | `plane-off` | `plane-off.tsx` | grounded: the slash pulls back and the cuts heal, it flies the same circle as plane, and the slash strikes as it comes round, stopping it dead with a jolt | ✅ done |
| 1475 | `plane-takeoff` | `plane-takeoff.tsx` | cleared for takeoff: it climbs away out of the frame; the next one rolls in level along the runway, lifts its nose and climbs into place | ✅ done |
| 1477 | `play` | `play.tsx` | The triangle fills up solid from flat side to tip like a track running, kicks once, and the fill runs out through the tip | ✅ done |
| 1478 | `play-off` | `play-off.tsx` | the slash pulls out, the triangle heals and fills up like play; the slash strikes, cuts the ink off and the rest runs back to the start | ✅ done |
| 1485 | `plus` | `plus.tsx` | Comes apart into four pieces that spread out as they turn, then slam together into one plus a quarter turn on | ✅ done |
| 1503 | `pyramid` | `pyramid.tsx` | three solid courses of stone drop into place from the base to the capstone, stand a beat, and come off from the top | ✅ done |
| 1505 | `question-mark` | `question-mark.tsx` | The hook of the question mark reels down into its dot and springs back out larger in one sweep before it settles. | ✅ done |
| 1506 | `quote` | `quote.tsx` | the marks part into an opening and a closing quote, three lines of text are typed between them, then they come back | ✅ done |
| 1510 | `radical` | `radical.tsx` | Bar is reeled back, an x drops into the space, and the bar shoots out over it to take it under the root | ✅ done |
| 1515 | `radius` | `radius.tsx` | Like compasses: the radius swings back rubbing the circle out, then sweeps round again drawing it | ✅ done |
| 1529 | `rectangle-circle` | `rectangle-circle.tsx` | the disc slides into the rectangle to its far wall, the shared area lights up solid, and it slides back out | ✅ done |
| 1530 | `rectangle-ellipsis` | `rectangle-ellipsis.tsx` | the dots are selected white on solid ink and deleted, then each typed key shows 7, x, o before it hides behind a dot | ✅ done |
| 1531 | `rectangle-goggles` | `rectangle-goggles.tsx` | the goggles are pushed up onto the forehead, two eyes look out and blink, and the goggles are pulled down over them | ✅ done |
| 1532 | `rectangle-horizontal` | `rectangle-horizontal.tsx` | The two short sides slide in until the shape is a square, then shoot back out to full width. | ✅ done |
| 1533 | `rectangle-horizontal-play` | `rectangle-horizontal-play.tsx` | square-play's story: triangle fills and kicks, the thick progress band runs round inside the wide screen | ✅ done |
| 1534 | `rectangle-horizontal-plus` | `rectangle-horizontal-plus.tsx` | add a picture: the plus is pressed and a landscape fills the placeholder, hills coming up and the sun rising behind them | ✅ done |
| 1535 | `rectangle-vertical` | `rectangle-vertical.tsx` | The top and bottom slide in until the shape is a square, then shoot back out to full height. | ✅ done |
| 1536 | `rectangle-vertical-arrow-down` | `rectangle-vertical-arrow-down.tsx` | downloaded: the arrow drops into the phone, which fills up solid from the bottom and shows a tick; it empties and the next arrow comes down | ✅ done |
| 1546 | `regex` | `regex.tsx` | Star means repeat: the asterisk clicks round twice and each click repeats the character box, up to three in a row, then they shut back into one | ✅ done |
| 1556 | `rewind` | `rewind.tsx` | solid arrow bursts stream backwards through both triangles, faster and faster, and the last carries the pair out left (fast-forward mirrored) | ✅ done |
| 1561 | `rocket` | `rocket.tsx` | liftoff: it sinks back as its flame draws in, the flame flares and it blasts out of the frame, then comes up from below on a long flame that throttles down as it eases into place | ✅ done |
| 1563 | `roller-coaster` | `roller-coaster.tsx` | the posts duck away, a big three-car train climbs, plunges, loops and shoots out, and the posts spring back up behind it | ✅ done |
| 1588 | `sailboat` | `sailboat.tsx` | the sail is lowered to the boom, then hauled up the mast in three pulls to a full solid sail | ✅ done |
| 1617 | `scooter` | `scooter.tsx` | bunny hop: the front wheel is pulled up, the whole scooter pops off the ground, tips forward in the air and lands front wheel first, then back wheel | ✅ done |
| 1632 | `section` | `section.tsx` | The section sign steps to the margin in bold and three lines of its clause are set beside it, then the text clears and the sign returns. | ✅ done |
| 1669 | `ship` | `ship.tsx` | the hull turns solid with two portholes, waves run past and the horn sounds two blasts (overflow) | ✅ done |
| 1670 | `ship-cargo` | `ship-cargo.tsx` | a crane hoists the cargo off and the ship floats up; the load is set down and the ship sinks deep, then levels (overflow) | ✅ done |
| 1671 | `ship-wheel` | `ship-wheel.tsx` | A fist grips the top handle, winds back and hauls the wheel hard over, holds it, then lets go and the wheel runs back to midships | ✅ done |
| 1685 | `shuffle` | `shuffle.tsx` | both arrows are drawn back to the left, then shoot along their lanes and cross, swapping top and bottom | ✅ done |
| 1687 | `sigma` | `sigma.tsx` | three dots roll into its mouth and add up to one big ball, which it swallows | ✅ done |
| 1698 | `sixteenth-notes` | `sixteenth-notes.tsx` | the heads are struck in turn, da-da-da-da, the solid ink jumping between them; the last beat fills both, then they drain | ✅ done |
| 1699 | `skip-back` | `skip-back.tsx` | skip-forward mirrored (overflow) | ✅ done |
| 1700 | `skip-forward` | `skip-forward.tsx` | the song fills the triangle slowly, then the rest floods in and it knocks the bar past the edge (overflow) | ✅ done |
| 1702 | `slash` | `slash.tsx` | The slash is drawn back up into its top corner, then struck down from corner to corner in one bold stroke. | ✅ done |
| 1718 | `sparkle` | `sparkle.tsx` | turns onto its corners and draws in, whirls upright lit solid and flashes four rays between its arms, then the light fades | ✅ done |
| 1719 | `sparkles` | `sparkles.tsx` | twinkle in turn: the big one dwindles as the small one flares, then the dot, then the big one bursts back lit solid | ✅ done |
| 1879 | `star` | `star.tsx` | The star is pressed in tight and springs back filled with solid ink from its base to its tip while five short rays burst out between its points, then the ink drains. | ✅ done |
| 1880 | `star-check` | `star-check.tsx` | leans back as the tick winds in; the tick flicks out and light floods from it across the star | ✅ done |
| 1881 | `star-half` | `star-half.tsx` | tips back, light runs in from the left point and stops at the middle while the empty half is traced out: a half rating | ✅ done |
| 1882 | `star-minus` | `star-minus.tsx` | springs up shining; the minus jabs into it, knocks it back and its light runs out from the top | ✅ done |
| 1883 | `star-off` | `star-off.tsx` | slash pulls out, the star heals and shines; the slash strikes through it again and the light dies as it is knocked down | ✅ done |
| 1884 | `star-plus` | `star-plus.tsx` | the plus is lifted and dropped in with weight, and the star fills with light from the bottom up | ✅ done |
| 1885 | `star-x` | `star-x.tsx` | shines as the X lifts off tilted; the X slams back, the light goes out and the star is knocked aside | ✅ done |
| 1887 | `step-back` | `step-back.tsx` | step-forward mirrored | ✅ done |
| 1888 | `step-forward` | `step-forward.tsx` | the bar taps the triangle three times, each tap moves it a notch and fills another third | ✅ done |
| 1942 | `tally-1` | `tally-1.tsx` | marks wiped, a proper pencil (nib, body, eraser) scratches them back in one at a time | ✅ done |
| 1943 | `tally-2` | `tally-2.tsx` | marks wiped, a proper pencil (nib, body, eraser) scratches them back in one at a time | ✅ done |
| 1944 | `tally-3` | `tally-3.tsx` | marks wiped, a proper pencil (nib, body, eraser) scratches them back in one at a time | ✅ done |
| 1945 | `tally-4` | `tally-4.tsx` | marks wiped, a proper pencil (nib, body, eraser) scratches them back in one at a time | ✅ done |
| 1946 | `tally-5` | `tally-5.tsx` | marks wiped, a proper pencil (nib, body, eraser) scratches them back in one at a time, then strikes the fifth through them all | ✅ done |
| 1947 | `tangent` | `tangent.tsx` | both handles are pulled into one solid point, it runs down the curve and back, then shoots the handles out along the tangent; they open into rings | ✅ done |
| 2000 | `torus` | `torus.tsx` | The ring tips away until it is seen almost from the side, swings up to face you with its hole wide open, then lies back down. | ✅ done |
| 2006 | `tractor` | `tractor.tsx` | Chugs twice, rearing up on its big rear wheel each time while a cloud of smoke is blown out of the exhaust pipe | ✅ done |
| 2008 | `trailer` | `trailer.tsx` | precious cargo: a giraffe shoots its neck up out of the roof, chews twice and ducks back in, the trailer dipping on its axle (overflow intentional) | ✅ done |
| 2009 | `train-front` | `train-front.tsx` | full speed at night: the headlights flicker on and flare, the rails stretch out ahead and the sleepers stream in under the train (overflow intentional) | ✅ done |
| 2010 | `train-front-tunnel` | `train-front-tunnel.tsx` | Slips back into the tunnel until only two glaring headlights show in the dark, then rushes out to fill the tunnel mouth | ✅ done |
| 2011 | `train-high-speed` | `train-high-speed.tsx` | Draws back along the track until just the nose shows, then shoots in at full speed with air streaking over the nose | ✅ done |
| 2012 | `train-track` | `train-track.tsx` | The line is taken up, gathering the sleepers into one, then laid again a length of rail and one sleeper at a time | ✅ done |
| 2013 | `tram-front` | `tram-front.tsx` | Runs off down its rails to the vanishing point, the rails stretching out behind it, then rolls back and pulls in | ✅ done |
| 2025 | `triangle` | `triangle.tsx` | The sides draw back into the three corners, then run out again one after another, corner to corner, until the triangle closes. | ✅ done |
| 2026 | `triangle-dashed` | `triangle-dashed.tsx` | The dashes run round the outline and stretch until they join into one whole triangle, then break up into dashes again. | ✅ done |
| 2027 | `triangle-exclamation-point` | `triangle-exclamation-point.tsx` | The stem of the exclamation mark lifts and hammers down on its dot, and the whole sign flashes solid twice like a warning lamp. | ✅ done |
| 2028 | `triangle-right` | `triangle-right.tsx` | a ball drops onto the top of the ramp, rolls down the slope and shoots off the low end (overflow intentional) | ✅ done |
| 2029 | `trophy` | `trophy.tsx` | fills with gold, a star is punched into the cup and confetti bursts out of its mouth, then the gold drains | ✅ done |
| 2030 | `truck` | `truck.tsx` | Three blocks drop into the box like Tetris until the load is a solid square, which flashes and clears | ✅ done |
| 2031 | `truck-electric` | `truck-electric.tsx` | The bolt strikes three times, each strike filling the body a third more with solid charge until it is full | ✅ done |
| 2070 | `user-round-key` | `user-round-key.tsx` | The key swings level and is pushed into the person, who fills up solid round it, then the ink drains and the key swings back up | ✅ done |
| 2071 | `user-round-minus` | `user-round-minus.tsx` | The minus is punched down and the person drops through the floor; a dashed empty outline stays for a beat, then they pop back up (same as user-minus) | ✅ done |
| 2072 | `user-round-pen` | `user-round-pen.tsx` | the person is wiped, a banded pencil draws the head in one loop, then sweeps the shoulders in with one turn of the wrist | ✅ done |
| 2073 | `user-round-plus` | `user-round-plus.tsx` | The plus is pressed in and a second person springs up beside the first, exactly the users-round pair, then ducks away (same as user-plus) | ✅ done |
| 2074 | `user-round-search` | `user-round-search.tsx` | The magnifying glass flies up over the head and grows, and through it the person is enlarged with a face that blinks and smiles | ✅ done |
| 2075 | `user-round-shield` | `user-round-shield.tsx` | shield grows over the whole person, a ball hits it, it turns solid with the person inside and the ball bounces off (stray shoulder ends under the shield removed) | ✅ done |
| 2076 | `user-round-star` | `user-round-star.tsx` | The star leaps up spinning and slams down, the person fills in solid from it with rays round the head, then the shine drains back into the star | ✅ done |
| 2077 | `user-round-stethoscope` | `user-round-stethoscope.tsx` | A chest piece and a solid heart thump lub-dub twice while the doctor listens with closed eyes, then opens them and smiles | ✅ done |
| 2078 | `user-round-x` | `user-round-x.tsx` | The X is struck again one stroke after the other, and on the second the person's outline breaks up into dashes, an empty seat, then closes up whole again | ✅ done |
| 2079 | `user-search` | `user-search.tsx` | Same as user-round-search: enlarged face in the lens blinks and smiles | ✅ done |
| 2080 | `user-shield` | `user-shield.tsx` | shield grows over the whole person, a ball hits it, it turns solid with the person inside and the ball bounces off (stray shoulder ends under the shield removed) | ✅ done |
| 2081 | `user-star` | `user-star.tsx` | Same as user-round-star: star slams, person fills solid with rays | ✅ done |
| 2082 | `user-x` | `user-x.tsx` | The X is struck again one stroke after the other, and on the second the person's outline breaks up into dashes, an empty seat, then closes up whole again | ✅ done |
| 2083 | `users` | `users.tsx` | The front person ducks down and comes back up filling solid, the second does the same a beat later behind them, they stay lit together, then the ink drains back to the outlines | ✅ done |
| 2084 | `users-collaboration` | `users-collaboration.tsx` | One person lights up solid, the two swing round each other with the arcs and trade places, the second lights up too, and they swing on home | ✅ done |
| 2085 | `users-round` | `users-round.tsx` | The front person ducks down and comes back up filling solid, the second does the same a beat later behind them, they stay lit together, then the ink drains back to the outlines | ✅ done |
| 2086 | `users-round-collaboration` | `users-round-collaboration.tsx` | Same as users-collaboration: lit idea, swing round, both lit, swing home | ✅ done |
| 2090 | `van` | `van.tsx` | A suitcase lands on the roof and the van sinks on its springs, then it pulls away nose up and the case slides off the back | ✅ done |
| 2091 | `variable` | `variable.tsx` | x takes a value: the brackets clap shut on it and open with a 7 inside, then clap again and the x is back | ✅ done |
| 2101 | `video` | `video.tsx` | a clapperboard arm rises from the camera, opens, claps shut, and the record light blinks (overflow) | ✅ done |
| 2102 | `video-off` | `video-off.tsx` | slash pulls out, the clapper claps and recording starts; the slash strikes and all of it stops (overflow) | ✅ done |
| 2103 | `videotape` | `videotape.tsx` | tape lifts and drops in with a clunk, the left reel empties onto the swelling right one, then it is ejected as it winds back | ✅ done |
| 2159 | `x` | `x.tsx` | slash, slash: both strokes draw back into the top corners like swords and cut down across each other, each blow knocking the mark | ✅ done |
| 2160 | `x-line-top` | `x-line-top.tsx` | scissor lift: the crossed legs fold flat and the platform sinks, then they push it up to the top | ✅ done |

Improved in this batch (their rows above are updated): `user`, `user-check`, `user-cog`, `user-exclamation-point`, `user-group`, `user-key`, `user-lock`, `user-minus`, `user-pen`, `user-plus`, `user-round`, `user-round-arrow-left`, `user-round-check`, `user-round-clock`, `user-round-cog`, `user-round-exclamation-point`, `user-round-group`, `clipboard`, `clipboard-check`, `clipboard-clock`, `clipboard-copy`, `clipboard-list`, `clipboard-minus`, `clipboard-paste`, `clipboard-pen`, `clipboard-pen-line`, `clipboard-plus`, `folder-archive`, `folder-bookmark`, `folder-check`, `folder-clock`, `folder-code`, `folder-cog`, `folder-dot`, `folder-down`, `folder-git`, `folder-git-2`, `folder-heart`, `folder-input`, `folder-kanban`, `folder-key`, `folder-lock`, `folder-minus`, `file-archive`, `file-axis-3d`, `file-badge`, `file-box`, `file-braces`, `file-braces-corner`, `file-chart-column`, `file-chart-column-increasing`, `file-chart-line`, `file-chart-pie`, `file-check`, `file-check-corner`, `file-clock`, `file-code`, `shield`, `shield-ban`, `shield-check`, `shield-cog`, `shield-cog-corner`, `shield-ellipsis`, `shield-exclamation-point`, `shield-half`, `shield-house`, `shield-keyhole`, `shield-lock`, `shield-minus`, `shield-off`, `shield-plus`, `shield-question-mark`, `shield-user`, `shield-x`, `ear`, `ear-off`, `earbuds`, `earbuds-off`, `headphones`, `headphone-off`, `headset`, `mic`, `mic-off`, `letter-j`, `letter-n`, `letter-q`, `letter-s`, `letter-z`, `square-exclamation-point`, `circle-exclamation-point`, `anchor`, `briefcase`, `house-heart`, `tag`, `tag-plus`, `tag-x`, `tags`, `shopping-bag`, `mail-question-mark`, `monitor-check`, `monitor-cloud`, `monitor-cog`, `fullscreen`, `italic`, `grid-3x3`, `grid-3x3-off`, `grip-horizontal`, `scan-square`, `door-closed-cog`, `stroke-line-join-round`, `layout-list`, `layout-panel-left`, `layout-panel-top`, `layout-template`, `cloud-cog`, `cloud-hail`, `haze`, `radio-receiver`, `cloudy`, `moon`, `moon-star`, `key`, `repeat`, `repeat-1`, `repeat-2`, `text-quote`, `line-dot-bottom-vertical`, `line-dot-left-horizontal`, `line-dot-right-horizontal`, `line-dot-top-vertical`, `pilcrow-left`, `pilcrow-right`, `text-align-center`, `text-align-end`, `text-align-justify`, `text-align-justify-center`, `text-align-justify-end`.

## Batch 37 — 20 agents in parallel, by family (wave 5) (1499 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 281 | `broccoli` | `broccoli.tsx` | the crown draws back into one bud on the stalk, then the florets burst out of it one after another until the head is full | ✅ done |
| 290 | `bug-stop` | `bug-stop.tsx` | Puts on the ladybird coat and scurries until stop is pressed solid and it freezes mid-stride | ✅ done |
| 291 | `bug-x` | `bug-x.tsx` | Puts on the ladybird coat and runs until the X slams down and it drops dead | ✅ done |
| 297 | `cable` | `cable.tsx` | Live wire: the upper plug lights up solid and sends two long fat surges of power racing down the cable and round its loops; the lower plug lights up as the first one hits it, and each hit shoots sparks out past its prongs. | ✅ done |
| 300 | `cake-slice` | `cake-slice.tsx` | the frosted top sinks to the plate, then the cake is stacked back a storey at a time as filling is spread twice, and the cherry hops and lands on top | ✅ done |
| 332 | `candy` | `candy.tsx` | both wrapper ends untwist and slip off, the bare sweet rolls over solid with its stripes, then the ends twist shut again | ✅ done |
| 333 | `candy-cane` | `candy-cane.tsx` | Gift wrapped: the peppermint stripes run down the cane like a barber pole, round the hook and down the stick, and as they come to a stop a big ribbon bow is tied onto it; it sits there a beat and is pulled undone. | ✅ done |
| 334 | `candy-off` | `candy-off.tsx` | the slash pulls back, the candy untwists and the bare sweet starts to roll, then the slash strikes and it is wrapped again on the spot | ✅ done |
| 396 | `cheese` | `cheese.tsx` | a mouse pops up from behind the cheese, blinks, looks along it, sniffs twice and ducks back down | ✅ done |
| 397 | `chef-hat` | `chef-hat.tsx` | the crown sags onto its band, then two breaths of air puff it back up to a full cloud while the pleats pull straight | ✅ done |
| 398 | `cherry` | `cherry.tsx` | the cherries shrink to buds, two blossoms open on the stems, then ripe solid cherries swell up in their place | ✅ done |
| 430 | `chocolate-bar` | `chocolate-bar.tsx` | the top row of squares snaps off and is carried away, and the next row is pushed up out of the wrapper (leaves the frame on purpose) | ✅ done |
| 519 | `citrus` | `citrus.tsx` | the wedge is squeezed twice and fat drops of juice squirt out of the cut face | ✅ done |
| 583 | `coffee` | `coffee.tsx` | coffee pours in and fills the mug solid, steam curls off it, then it is sipped away | ✅ done |
| 599 | `construction` | `construction.tsx` | Road works at night: warning lamps flash on the two posts in turn, left, right, left, right, while the hazard stripes run through the board | ✅ done |
| 621 | `cpu` | `cpu.tsx` | Computing: every other pin fires in turn as the core counts in binary, 01, 10, 11, then lights up solid with the answer | ✅ done |
| 622 | `cpu-ai` | `cpu-ai.tsx` | Thinking: the pins fire in turn and the letters AI turn into the AI sparkle, a big star that flares with a small one beside it, then the letters return | ✅ done |
| 630 | `croissant` | `croissant.tsx` | a mug of coffee pops up in its crook, the croissant dunks its end in it and comes up with that end soaked solid | ✅ done |
| 632 | `cross` | `cross.tsx` | A pulse: the cross fills up solid and a heartbeat trace runs through it in white before it empties back to its outline | ✅ done |
| 633 | `crosshair` | `crosshair.tsx` | On the hunt: a target darts about in the sight with the four marks sliding round the ring after it; it stops in the middle, they clamp in and it flashes twice, locked on | ✅ done |
| 636 | `cup-soda` | `cup-soda.tsx` | the cup is drunk down in two gulps that run up the straw as bulges, then it fizzes full again with bubbles | ✅ done |
| 637 | `cupcake` | `cupcake.tsx` | The frosting sinks into the case and the cherry lands on the rim; it is piped back tier by tier, tossing the ripe cherry up to the top | ✅ done |
| 655 | `dessert` | `dessert.tsx` | The old drips are drawn up, then thick dark chocolate sauce runs down over the bare scoop from under the cherry | ✅ done |
| 676 | `display-port` | `display-port.tsx` | The port stretches up into a monitor on a stand, its contact bar becomes a smile and two eyes blink hello, then it folds back into the port | ✅ done |
| 680 | `dock` | `dock.tsx` | the bar splits into three app icons that swell in turn, the last hops up and opens into a window, then shrinks back into the dock | ✅ done |
| 681 | `dog` | `dog.tsx` | ears perk up, eyes shut with joy and it pants, a big solid tongue pumping over its chin while the ears flap | ✅ done |
| 682 | `doghouse` | `doghouse.tsx` | a floppy-eared pup pops out of the doorway and barks twice, each bark making the roof jump off the walls, then ducks back in | ✅ done |
| 685 | `donut` | `donut.tsx` | Dark glaze wells up over the donut, then white sprinkles rain down on it one by one | ✅ done |
| 696 | `drill` | `drill.tsx` | Drilling into a wall: the wall comes up, the drill bores in with its bit whirring and chips tumbling, then pulls out and leaves a clean hole | ✅ done |
| 702 | `drumstick` | `drumstick.tsx` | A flame catches underneath and flickers while the meat browns solid from the bottom up | ✅ done |
| 711 | `egg` | `egg.tsx` | Two knocks crack the shell, then a chick pops up with the shell top as a hat, blinks and ducks back in | ✅ done |
| 712 | `egg-fried` | `egg-fried.tsx` | sunny side up: the white fries solid from the yolk outwards, leaving the yolk as a bright sun with turning rays, a smile and a wink | ✅ done |
| 713 | `egg-off` | `egg-off.tsx` | Slash retracts, the egg cracks and the chick peeks out, sees the slash coming, ducks, and it slices down over the shut egg | ✅ done |
| 728 | `ethernet-port` | `ethernet-port.tsx` | Plugged in: a plug slides up into the port and fills it solid, traffic blinks across its contacts twice, and the plug drops out again | ✅ done |
| 746 | `fan` | `fan.tsx` | the blades wind back and whirl two full turns while gusts are flung off the corners, then run down | ✅ done |
| 748 | `faucet` | `faucet.tsx` | the handle twists open, water fills the pipe solid, gushes out and splashes, the handle shuts and a last drop falls | ✅ done |
| 749 | `feather` | `feather.tsx` | a puff of air whisks it up out of the frame and it floats back down like a falling leaf in shrinking arcs (leaves the frame on purpose) | ✅ done |
| 813 | `fish` | `fish.tsx` | it swishes its tail and blows two bubbles, its eye following each one up until it pops | ✅ done |
| 814 | `fish-off` | `fish-off.tsx` | the slash pulls back, the fish heals, swims and blows a bubble, then the slash slices down, bursts the bubble and stops it dead | ✅ done |
| 815 | `fish-symbol` | `fish-symbol.tsx` | the drawn fish comes alive: an eye opens, the two strokes hinge into jaws and it gobbles three crumbs | ✅ done |
| 816 | `fishing-hook` | `fishing-hook.tsx` | a fish swims in, bites and tugs the hook up and down, then slips off, turns round and darts away (leaves the frame on purpose) | ✅ done |
| 817 | `fishing-rod` | `fishing-rod.tsx` | a fish bites, the rod bows, the reel cranks and hauls it up wriggling, then it drops back and the line runs down (leaves the frame on purpose) | ✅ done |
| 824 | `flashlight` | `flashlight.tsx` | swings into the corner and clicks on; a pair of eyes opens and blinks in the solid beam, then it is switched off | ✅ done |
| 825 | `flashlight-off` | `flashlight-off.tsx` | the slash slips off, the beam catches the blinking eyes, sputters and dies, and the flashlight is crossed out again | ✅ done |
| 870 | `footprints` | `footprints.tsx` | the right print is swept away, a foot rolls heel to toe over the left one, then the other foot stamps a fresh right print | ✅ done |
| 892 | `gavel` | `gavel.tsx` | Order, order: the gavel winds back over a sound block and slams down on it twice, each blow ringing out | ✅ done |
| 897 | `ghost` | `ghost.tsx` | it fades until only its eyes are left, they sneak around low, then BOO: it bursts back with wide eyes and a big round mouth | ✅ done |
| 916 | `glass-water` | `glass-water.tsx` | The water is drunk to the bottom, then a stream pours in and the glass fills dark and rolling past its line, and settles | ✅ done |
| 929 | `gpu` | `gpu.tsx` | Under load: the slot connector lights up solid with power and the two fans swing out their blades and spin up in opposite directions, then wind down | ✅ done |
| 931 | `grape` | `grape.tsx` | Grapes ripen dark one after another from the stem to the tip, then are plucked from the tip back up, leaving fresh ones (the plucking reads as the wave going back) | ✅ done |
| 949 | `groceries` | `groceries.tsx` | The greens duck into the crate and a baguette and a milk bottle spring up in their place, then the greens come back | ✅ done |
| 954 | `ham` | `ham.tsx` | Carved: a kitchen knife slides in across the ham, saws back and through, and the end comes away as one thick dark slice that drops off, leaving a fresh cut face further up; then the ham fills back out to its full size. | ✅ done |
| 955 | `hamburger` | `hamburger.tsx` | The burger is thrown open into its layers, which drop back one by one with a clap (intentional overflow at the top) | ✅ done |
| 956 | `hammer` | `hammer.tsx` | The hammer is raised over a nail, knocks it halfway in, then flush into the wood | ✅ done |
| 970 | `hard-drive` | `hard-drive.tsx` | Writing: the disk fills up solid block by block with a light blinking as each block lands, then it is wiped clean | ✅ done |
| 971 | `hard-drive-download` | `hard-drive-download.tsx` | Downloading: the arrow plunges into the drive, which jolts and floods solid from where it went in, the lights blink as it is written, and the next arrow comes down | ✅ done |
| 972 | `hard-drive-upload` | `hard-drive-upload.tsx` | the arrow plunges into the drive, the lights flicker, and a 1, 0, 1 shoot up out of it before the arrow follows | ✅ done |
| 973 | `hard-hat` | `hard-hat.tsx` | a brick drops on the hat and smashes in two, the halves fly off both sides, the hat only sinks a little and comes back up | ✅ done |
| 978 | `hdmi-port` | `hdmi-port.tsx` | a cable comes up from below, plugs in and shoves the port up; it turns solid with a play symbol, then the cable is pulled out | ✅ done |
| 996 | `heater` | `heater.tsx` | solid heat climbs up the body with knobs and slats left bright, hot air streams off the top, then it cools down | ✅ done |
| 1003 | `hop` | `hop.tsx` | The cone draws its scales in under the cap, then sprouts them again tier by tier, each bursting out solid and ripe before it opens | ✅ done |
| 1004 | `hop-off` | `hop-off.tsx` | The slash pulls back, the hop sprouts its scales tier by tier, and the slash cuts down before the tip is out and stops it dead | ✅ done |
| 1020 | `ice-cream-bowl` | `ice-cream-bowl.tsx` | The three scoops melt until the bowl is full, it is slurped empty, and three fresh scoops plop in one by one | ✅ done |
| 1021 | `ice-cream-cone` | `ice-cream-cone.tsx` | The cone tosses its scoop into a somersault and catches it with a splat; drips run down the sides and a drop falls | ✅ done |
| 1058 | `lamp` | `lamp.tsx` | a pull chain drops out and is tugged: the shade glows solid and rays shoot out; a second tug turns it off | ✅ done |
| 1059 | `lamp-ceiling` | `lamp-ceiling.tsx` | the lamp is pushed up on its cord and lit, making room for a big moth that flits round under the solid bulb from side to side | ✅ done |
| 1060 | `lamp-desk` | `lamp-desk.tsx` | flickers on with a solid beam, in which a seedling sprouts and unfolds two leaves | ✅ done |
| 1061 | `lamp-floor` | `lamp-floor.tsx` | a solid cone of light drops to the floor and shows a cat sitting there, blinking and flicking its tail | ✅ done |
| 1062 | `lamp-wall-down` | `lamp-wall-down.tsx` | flickers on, the shade glows solid and a broad beam pours straight down (same timing as lamp-wall-up) | ✅ done |
| 1063 | `lamp-wall-up` | `lamp-wall-up.tsx` | flickers once, then the shade glows solid and a broad beam pours out of its wide end past the arm, and is drawn back up when switched off | ✅ done |
| 1130 | `lightbulb` | `lightbulb.tsx` | a current climbs the wire into the filament, the glass floods solid with light and rays burst out, flash again and fly off | ✅ done |
| 1131 | `lightbulb-off` | `lightbulb-off.tsx` | the slash pulls back, the bulb heals, lights up solid with rays, then the slash strikes and it is dark at once | ✅ done |
| 1132 | `lighthouse` | `lighthouse.tsx` | the lamp lights and its beam swings right, passes behind the tower, comes out left and turns to the front, where all the rays burst out | ✅ done |
| 1185 | `lollipop` | `lollipop.tsx` | The stick is pulled out, the candy unrolls into a strand of rope and is wound up again round and round, then the stick is jabbed back in | ✅ done |
| 1204 | `mango` | `mango.tsx` | It ripens solid from the stem, a knife scores it into a grid of cubes, and the cubes are eaten one by one down to the skin | ✅ done |
| 1231 | `martini` | `martini.tsx` | The glass fills, an olive drops in with a splash and bobs, then the glass is drunk dry | ✅ done |
| 1237 | `memory-stick` | `memory-stick.tsx` | a slot rises, the stick is pressed into it with a click and fills solid with data left to right, chips cut out, then empties | ✅ done |
| 1282 | `midi-port` | `midi-port.tsx` | the five pins thump in turn like keys while a quaver and a beamed pair hop in the middle, then all five strike a chord | ✅ done |
| 1284 | `milk` | `milk.tsx` | Milk is poured in through the neck up to the shoulders, then drunk in two gulps with air bubbles glugging up through it | ✅ done |
| 1285 | `milk-off` | `milk-off.tsx` | The slash pulls back and milk is poured in, but the slash cuts down, stops the pour dead and the milk drains away | ✅ done |
| 1289 | `mirror-rectangular` | `mirror-rectangular.tsx` | someone steps into the mirror, drops a hat on their head, winks at themselves and leaves | ✅ done |
| 1290 | `mirror-round` | `mirror-round.tsx` | a face with a bob pops up in the vanity mirror, smiles and winks with a sparkle, then ducks out | ✅ done |
| 1309 | `mop` | `mop.tsx` | a drop splats into a puddle, the mop swings over, scrubs and soaks it up, its strands filling solid, then drying out | ✅ done |
| 1310 | `mop-sparkles` | `mop-sparkles.tsx` | like mop, with the sparkles going out before the spill and flashing back one by one once it is clean | ✅ done |
| 1314 | `mound-shovel` | `mound-shovel.tsx` | the shovel digs into the mound twice, a sprout shoots up beside it, opens two leaves and ducks back under | ✅ done |
| 1360 | `nut` | `nut.tsx` | A crack zigzags up the shell, it bursts apart to show the solid kernel, then snaps shut | ✅ done |
| 1361 | `nut-off` | `nut-off.tsx` | The slash pulls back, the nut cracks open on its kernel, and the slash cuts down and claps it shut | ✅ done |
| 1371 | `origami` | `origami.tsx` | it springs open into a creased square sheet, folds in half solid, folds its corner, and becomes the crane with the head flicking out last | ✅ done |
| 1389 | `panda` | `panda.tsx` | it lifts its chin, a bamboo stalk with a leaf comes in from the side and it munches it down in three bites (enters from outside the frame) | ✅ done |
| 1419 | `paw-print` | `paw-print.tsx` | a paw is planted: the big pad presses down solid, three toes tap down after it, then the ink dries from the middle out | ✅ done |
| 1420 | `pc-case` | `pc-case.tsx` | the power button is pressed, the two drives load, and the PC wakes with a beep, a smile and a blink (the LED is one eye) | ✅ done |
| 1432 | `perfume-bottle` | `perfume-bottle.tsx` | the rubber bulb is squeezed twice and each time a fan of mist bursts out of the nozzle | ✅ done |
| 1459 | `pickaxe` | `pickaxe.tsx` | two swings at a boulder: the first cracks it, the second breaks it apart and a cut gem pops up out of it | ✅ done |
| 1462 | `piggy-bank` | `piggy-bank.tsx` | three coins drop into its back, the savings rise inside until it is full and beams, then they are spent | ✅ done |
| 1471 | `pizza` | `pizza.tsx` | The slice is lifted off the pizza and the cheese stretches into three strings that snap one after another before it settles home | ✅ done |
| 1482 | `plug` | `plug.tsx` | it backs off, a socket comes down, the prongs are pushed home, the body flickers and lights solid with a bolt cut out | ✅ done |
| 1483 | `plug-2` | `plug-2.tsx` | a charge fills the plug from the cord end, a spark climbs between the prongs and bursts into a crown of lightning at their tips | ✅ done |
| 1484 | `plug-zap` | `plug-zap.tsx` | the bolt is sucked into the plug, which turns solid and leans in, then fires it back out as a fat flashing bolt and is kicked back | ✅ done |
| 1486 | `pocket-knife` | `pocket-knife.tsx` | corkscrew and blade fold into the handle, then the blade snaps out with a flash and a glint and the corkscrew follows | ✅ done |
| 1490 | `popcorn` | `popcorn.tsx` | The heap drops into the bucket and three fluffy kernels burst high out over the rim, each rebuilding its part of the heap where it lands while the bucket kicks | ✅ done |
| 1491 | `popsicle` | `popsicle.tsx` | The solid ice melts down inside and runs out in two fat drips that fall and splat into a spreading puddle, which dries up | ✅ done |
| 1493 | `power` | `power.tsx` | Boots up: the upright is pushed into the ring, the ring spins like a loader, the upright springs back through the gap and the button lights up solid | ✅ done |
| 1494 | `power-off` | `power-off.tsx` | The slash pulls back, the key boots and lights up solid, then the slash strikes through and kills the light | ✅ done |
| 1496 | `printer` | `printer.tsx` | The finished sheet goes back in, the blank one is fed down through the printer and comes out at the front with a bold line of text, and the next blank sheet rises. | ✅ done |
| 1497 | `printer-3d` | `printer-3d.tsx` | The print head comes down on its beam and lays two solid layers across the bed, which set into the finished part | ✅ done |
| 1498 | `printer-check` | `printer-check.tsx` | Sheet is pulled in, the printer climbs up a page of text lines and the tick is flicked on when it is done | ✅ done |
| 1499 | `printer-x` | `printer-x.tsx` | Paper jam: the page buckles into a concertina under the printer, and the X lifts and slams down to cancel the job | ✅ done |
| 1507 | `rabbit` | `rabbit.tsx` | a top hat pops up around it, it ducks inside, the ears peek over the brim and it springs back out | ✅ done |
| 1517 | `rat` | `rat.tsx` | swallows a wedge of cheese whole, and the wedge shows in its belly while it smiles | ✅ done |
| 1518 | `ratio` | `ratio.tsx` | the portrait frame lights up as a phone with a play button and turns a quarter turn into the landscape frame | ✅ done |
| 1545 | `refrigerator` | `refrigerator.tsx` | the door swings open on its hinges to show cheese, an egg, a bottle and an apple, then slams shut | ✅ done |
| 1559 | `robot-arm` | `robot-arm.tsx` | a ball rolls in, the arm reaches down, clamps it, lifts it and flings it away over the top | ✅ done |
| 1560 | `robot-vacuum` | `robot-vacuum.tsx` | crumbs turn up in the corners; the robot turns its nose to one after another, gobbles each with a blink of its light, and swings back home | ✅ done |
| 1562 | `rocking-chair` | `rocking-chair.tsx` | a cat hops up on the seat and is rocked to and fro with its tail swinging, then hops off | ✅ done |
| 1589 | `salad` | `salad.tsx` | The bowl flicks up and tosses lettuce and tomato high in the air, the lettuce turns right over, and all of it drops back in with a thud | ✅ done |
| 1590 | `sandwich` | `sandwich.tsx` | The top slice is lifted off, a wavy lettuce leaf and a slice of ham are laid in, and the top is pressed shut | ✅ done |
| 1615 | `scissors` | `scissors.tsx` | A bite at the air, then the blades open wide, a solid sheet is fed in and they cut it into two halves that fall away | ✅ done |
| 1616 | `scissors-line-dashed` | `scissors-line-dashed.tsx` | Three snips along the dashed line, one dash fed in and swallowed per bite | ✅ done |
| 1621 | `screw` | `screw.tsx` | Driven into the wood up to its head with the thread winding round the shaft, held tight, then wound back out | ✅ done |
| 1622 | `screwdriver` | `screwdriver.tsx` | keeps its size: the shaft slides back into the handle to take a screw, then the spinning solid handle leans on it and the turning blade drives it into the wall | ✅ done |
| 1644 | `settings` | `settings.tsx` | A small solid pinion pops up in the corner, meshes with the gear and the two drive each other half a turn | ✅ done |
| 1645 | `settings-2` | `settings-2.tsx` | The sliders pass each other to the far ends, home in on the middle, light up solid in tune, and slide back | ✅ done |
| 1651 | `shelving-unit` | `shelving-unit.tsx` | the boxes go, both shelves are packed solid with six goods (jar, gift, ball, plant, carton, books), the unit dipping under each full shelf, then sold off | ✅ done |
| 1679 | `shower-head` | `shower-head.tsx` | the hanging drops stretch into streaks and the shower runs at full pressure, then the tap closes and the last drops hang still again | ✅ done |
| 1681 | `shrimp` | `shrimp.tsx` | a flame licks up under it and it cooks solid segment by segment, then cools | ✅ done |
| 1682 | `shrimp-off` | `shrimp-off.tsx` | the slash pulls back, the shrimp heals and starts to cook, and the slash strikes the fire out and cuts it | ✅ done |
| 1701 | `skull` | `skull.tsx` | goes solid, the sockets open wide with a glint and the jaw clacks open and shut in a cackle | ✅ done |
| 1710 | `snail` | `snail.tsx` | reels itself into the shell as the spiral winds, its head pops out of the top to check, and it unwinds back out | ✅ done |
| 1712 | `soap-dispenser-droplet` | `soap-dispenser-droplet.tsx` | two pumps fill the drop with soap, half and then to the brim, and it foams off into bubbles as it empties | ✅ done |
| 1713 | `sofa` | `sofa.tsx` | someone drops onto one seat, a friend drops onto the other and bounces the first one up; they sit side by side, then get up | ✅ done |
| 1715 | `soup` | `soup.tsx` | steam clears, a carrot then a mushroom plop into the bowl with splashes, the soup rises solid to the brim and fresh steam curls up | ✅ done |
| 1875 | `squirrel` | `squirrel.tsx` | holds an acorn under its chin, nibbles it from the top, swallows the rest and savours it with a happy eye | ✅ done |
| 1993 | `toilet` | `toilet.tsx` | the cistern fills, the lid opens, the water rushes down into the bowl, churns and splashes and drains away, the lid claps shut | ✅ done |
| 1997 | `toothbrush` | `toothbrush.tsx` | a tooth turns up, the brush scrubs it into a lather, and it comes out polished solid with a twinkle | ✅ done |
| 1998 | `toothbrush-sparkles` | `toothbrush-sparkles.tsx` | same scrubbing; bubbles foam up in place of the sparkles, then pop one by one and leave each sparkle twinkling | ✅ done |
| 2003 | `towel-rack` | `towel-rack.tsx` | the dry towel is whisked up, a soaking wet one drops down dark with water and dries from top to bottom | ✅ done |
| 2005 | `toy-brick` | `toy-brick.tsx` | two small bricks drop and click onto its studs one after the other, then are pulled off | ✅ done |
| 2035 | `turtle` | `turtle.tsx` | pulls its head in, the shell drops flat over its legs, the head peeks out and it stands up again | ✅ done |
| 2087 | `utensils` | `utensils.tsx` | a fat meatball is stuck on the fork, the knife swings over and chops it in two, the halves come apart and are eaten one by one | ✅ done |
| 2088 | `utensils-crossed` | `utensils-crossed.tsx` | Fork and knife draw back like swords and clash twice, sparks flying out of all four gaps | ✅ done |
| 2095 | `vegan` | `vegan.tsx` | The plant draws back into the ground, a drop of water falls, and it shoots up again and opens a solid leaf | ✅ done |
| 2123 | `washing-machine` | `washing-machine.tsx` | the drum speeds up, a T-shirt tumbles behind the door while the machine rattles and suds pop out, then it winds down | ✅ done |
| 2137 | `wheat` | `wheat.tsx` | A gust strips the ear, the solid grains stream off the tip of the stalk, and new grains sprout pair by pair and lighten to outline | ✅ done |
| 2138 | `wheat-off` | `wheat-off.tsx` | The slash pulls back, the whole ear ripens solid pair by pair, and the slash cuts the solid ear in two | ✅ done |
| 2153 | `wine` | `wine.tsx` | The last sip goes down, wine is poured in and fills the bowl solid, swirls up both sides of the glass and settles at its line | ✅ done |
| 2154 | `wine-off` | `wine-off.tsx` | The slash pulls back and wine is poured in, then the slash cuts through stream and glass, and the wine drains away | ✅ done |
| 2156 | `worm` | `worm.tsx` | an apple lands over it and the worm eats its way out in scalloped bites until only it is left | ✅ done |

Improved in this batch (their rows above are updated): `square-equal`, `circle-fading-play`, `rectangle-horizontal-play`, `image-play`, `arrow-up-z-a`, `arrows-from-axis-horizontal`, `arrows-from-axis-vertical`, `audio-waveform`, `award`, `axis-3d`, `azerbaijani-manat`, `backpack`, `badge`, `badge-cent`, `badge-check`, `badge-dollar-sign`, `badge-euro`, `badge-exclamation-point`, `badge-indian-rupee`, `badge-info`, `badge-japanese-yen`, `badge-minus`, `badge-percent`, `badge-plus`, `badge-pound-sterling`, `badge-question-mark`, `badge-russian-ruble`, `badge-swiss-franc`, `badge-turkish-lira`, `badge-x`, `baggage-claim`, `rewind`, `play-off`, `circle-play`, `square-play`, `eighth-note`, `eighth-notes`, `sixteenth-notes`, `text-align-start`, `text-align-justify-start`, `equal`, `equal-approximately`, `equal-approximately-not`, `carrot`, `roller-coaster`, `disc`, `disc-2`, `disc-3`, `rectangle-ellipsis`, `clipboard-clock`, `ad`, `airplay`, `alarm-clock-minus`, `alarm-clock-plus`, `align-center-horizontal`, `align-center-vertical`, `align-end-horizontal`, `align-end-vertical`, `align-horizontal-distribute-center`, `align-horizontal-distribute-end`, `align-horizontal-distribute-start`, `align-horizontal-justify-center`, `align-horizontal-justify-end`, `align-horizontal-justify-start`, `align-horizontal-space-around`, `align-horizontal-space-between`, `align-start-horizontal`, `align-start-vertical`, `align-vertical-distribute-center`, `align-vertical-distribute-end`, `align-vertical-distribute-start`, `align-vertical-justify-center`, `align-vertical-justify-end`, `align-vertical-justify-start`, `align-vertical-space-around`, `align-vertical-space-between`, `ambulance`, `ampersand`, `ampersands`, `antenna`, `app-window-mac-minus`, `app-window-mac-plus`, `app-window-mac-x`, `app-window-minus`, `app-window-plus`, `app-window-x`, `armenian-dram`, `arrow-big-down`, `arrow-big-down-dash`, `arrow-big-left`, `arrow-big-left-dash`, `arrow-big-right`, `arrow-big-right-dash`, `arrow-big-up`, `arrow-big-up-dash`, `arrow-down-0-1`, `arrow-down-1-0`, `arrow-down-a-z`, `arrow-down-up`, `arrow-down-z-a`, `arrow-left-right`, `arrow-right-left`, `arrow-up-0-1`, `arrow-up-1-0`, `arrow-up-a-z`, `arrow-up-down`, `user`, `user-check`, `user-exclamation-point`, `user-key`, `user-lock`, `user-pen`, `user-shield`, `user-round-key`, `user-round-pen`, `user-round-shield`, `tally-1`, `tally-2`, `tally-3`, `tally-4`, `tally-5`, `hash`, `circle-question-mark`, `circle-slash-2`, `circle-small`, `chart-bell-curve`, `chart-no-axes-gantt`, `chart-scatter`, `rectangle-horizontal`, `rectangle-horizontal-plus`, `rectangle-vertical`, `rectangle-vertical-arrow-down`, `torus`, `triangle`, `triangle-dashed`, `triangle-exclamation-point`, `trailer`, `train-front`, `truck`, `truck-electric`, `bus-front`, `car-front`, `car-taxi-front`, `caravan`, `carton`, `carton-off`, `helicopter`, `kayak`, `ellipse`, `octagon`, `octagon-exclamation-point`, `octagon-minus`, `octagon-pause`, `octagon-x`, `medal`, `trophy`, `clef-alto`, `clef-bass`, `clef-treble`, `disc-album`, `eject`, `skip-back`, `skip-forward`, `step-back`, `step-forward`, `video`, `video-off`, `sailboat`, `ship`, `ship-cargo`, `pi`, `quote`, `sigma`, `circle-equal`.

## Batch 38 — by family (wave 6) (1621 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 239 | `book-user` | `book-user.tsx` | A new page comes down and pushes the person out at the bottom, then the next contact comes up on it, head first with the shoulders just behind. | ✅ done |
| 243 | `bookmark-minus` | `bookmark-minus.tsx` | Drops back in solid ink, the minus cuts it in two and the halves fall out one after the other (bookmark base) | ✅ done |
| 251 | `bot-minus` | `bot-minus.tsx` | The robot cocks its head and blinks (shared bot base); the minus is pressed like a button and the antenna sinks into the head, its eyes look up for it, and it pops back out | ✅ done |
| 254 | `bot-x` | `bot-x.tsx` | The robot cocks its head and blinks (shared bot base); the X slams down, its eyes turn into crosses and its antenna is knocked crooked, then it reboots | ✅ done |
| 258 | `bowling` | `bowling.tsx` | Strike: the ball rolls back, bowls into the pin and sends it spinning away, sits alone and whole, then a new pin is set down | ✅ done |
| 260 | `box-dashed` | `box-dashed.tsx` | Three solid sides slam onto the dashed plan, left, right and lid, making a finished solid box, then it comes apart into the plan again | ✅ done |
| 267 | `brain` | `brain.tsx` | A thought hops lobe to lobe lighting each solid, then eureka: the whole brain lights up with its folds cut out and rays burst off it | ✅ done |
| 269 | `brain-cog` | `brain-cog.tsx` | Each notch of the cog lights the next lobe clockwise until the whole brain runs hot around the whirring cog and steam blows out of both ears | ✅ done |
| 271 | `brick-wall` | `brick-wall.tsx` | Solid bricks drop in one at a time, course by course from the ground up, until the wall is solid, then it turns back into the drawing from the top | ✅ done |
| 272 | `brick-wall-fire` | `brick-wall-fire.tsx` | The flame roars up solid and flickers while the bricks heat up solid outwards from it, then they cool from the far corners back | ✅ done |
| 273 | `brick-wall-shield` | `brick-wall-shield.tsx` | A cannonball flies at the wall, the shield leaps in front of it, takes the hit with a solid flash and the ball bounces off, then it returns to its post | ✅ done |
| 274 | `bridge` | `bridge.tsx` | The bridge is taken down to its two towers, then the cable is strung, the hangers drop, and the two halves of the deck meet in the middle. | ✅ done |
| 339 | `captions-off` | `captions-off.tsx` | The slash pulls out, the captions roll and new lines are typed in, and the slash cuts them off mid-word | ✅ done |
| 366 | `certificate` | `certificate.tsx` | The text moves up, a signature is scrawled, the seal is lifted and stamped down solid with light and its ribbon drops open | ✅ done |
| 434 | `cinema` | `cinema.tsx` | The curtains sweep shut across the screen and open again on the play button, which is solid now, and then its ink runs out through the tip. | ✅ done |
| 557 | `closed-caption` | `closed-caption.tsx` | Speech to text: the letters clear the screen, somebody talks (a sound wave dances across it), the wave dies down to a row of dots and what was said is typed out as two lines of words; then the letters are written back. | ✅ done |
| 585 | `coins` | `coins.tsx` | Solid gold: the front coin is given a spin and rubs the back one round the other way; as they roll both fill up with gold, their numbers stamped through it, and when they stop, upright again, they gleam: bling, bling. | ✅ done |
| 593 | `command` | `command.tsx` | A small gap races round the single line of the symbol and each loop it passes lights up solid. | ✅ done |
| 595 | `component` | `component.tsx` | The four diamonds draw apart, slide in and lock together into one big solid diamond, then come apart into four pieces again. | ✅ done |
| 600 | `contact` | `contact.tsx` | A new page comes down and pushes the person out at the bottom, then the next contact comes up on it, head first and shoulders just behind. | ✅ done |
| 601 | `contact-round` | `contact-round.tsx` | A new page comes down and pushes the person out at the bottom, then the next contact comes up on it, head first and shoulders just behind. | ✅ done |
| 623 | `creative-commons` | `creative-commons.tsx` | The terms of the licence, told by its own badges: use it, but credit the person (the BY figure hops into the ring), and share it alike (the SA arrow runs a full lap round); then it is signed CC again. | ✅ done |
| 631 | `crop` | `crop.tsx` | The two corner brackets slide apart round a solid area, then close in and trim it to the final square, which holds for a beat and clears. | ✅ done |
| 634 | `crown` | `crown.tsx` | The crown turns solid point by point from left to right, a glint flashes on either side of the top, and the ink sinks away. | ✅ done |
| 640 | `dam` | `dam.tsx` | The sluice opens: the reservoir sinks line by line while the river rushes off in waves that keep their round ends (no longer sliced at the right edge), a bolt flickers on, then it fills up again | ✅ done |
| 654 | `delete` | `delete.tsx` | Wrong code: three characters are typed, then the key goes down and stays down, solid, and they are wiped out one after another from the right; the last thing punched through it is the X, and it is let go. | ✅ done |
| 684 | `dome` | `dome.tsx` | The observatory at night: the dome slides open and the telescope runs out through the gap, a star lights up right in front of it and twinkles; then it draws back in and the dome shuts. | ✅ done |
| 693 | `download` | `download.tsx` | Downloaded: the arrow winds up and dives into the tray, the tray fills up with what it brought until it is solid, and a tick is drawn over it, done; then the tray empties and the next arrow comes down. | ✅ done |
| 694 | `drafting-compass` | `drafting-compass.tsx` | the compass plants its needle mid-frame and swings once round, drawing a perfect circle that is then wiped | ✅ done |
| 695 | `drama` | `drama.tsx` | the comedy mask roars with laughter while the tragedy mask bursts into a wail, tears spurting | ✅ done |
| 697 | `drone` | `drone.tsx` | the rotors go solid as the propellers whirl up, and the drone whips a full flat spin on the spot | ✅ done |
| 703 | `dumbbell` | `dumbbell.tsx` | it levels out over a little weightlifter who buckles under it and heaves it overhead twice | ✅ done |
| 710 | `eclipse` | `eclipse.tsx` | the moon slides over the sun to totality with a flickering corona, moves off and bites in again | ✅ done |
| 717 | `elevator` | `elevator.tsx` | the up arrow calls it, the doors open, a passenger rides up into view, the doors shut and the down arrow takes them away | ✅ done |
| 722 | `engine` | `engine.tsx` | the block goes solid and three pistons pump inside it, the cap hopping, the fan spinning, smoke puffing | ✅ done |
| 730 | `ev-charger` | `ev-charger.tsx` | power fills the charger in three gulps with the bolt in reverse, and each gulp sends a fat pulse along the cable | ✅ done |
| 734 | `eye` | `eye.tsx` | looks left, looks right, spots you: the pupil goes wide and shiny, then it blinks | ✅ done |
| 735 | `eye-closed` | `eye-closed.tsx` | The lashes fold into the lid as it lifts, then it sweeps down shut and the lashes snap out again. | ✅ done |
| 736 | `eye-dashed` | `eye-dashed.tsx` | the dashes wink out, leaving the pupil alone looking left and right for them, and they come back one by one | ✅ done |
| 737 | `eye-off` | `eye-off.tsx` | the slash pulls out, the eye heals, looks left and right, and is just about to see you when the slash strikes back | ✅ done |
| 750 | `fence` | `fence.tsx` | a brush paints the pickets solid one after another, then the wet paint slides off | ✅ done |
| 751 | `ferris-wheel` | `ferris-wheel.tsx` | cabins hang on every spoke and ride once right round, staying upright, then are gone | ✅ done |
| 811 | `fingerprint-pattern` | `fingerprint-pattern.tsx` | Touch ID: a scan line sweeps down the finger and leaves a padlock behind it, the shackle springs open, and the line sweeps back up to the print | ✅ done |
| 812 | `fire-extinguisher` | `fire-extinguisher.tsx` | The hose swings up and takes aim, the handle is squeezed, foam shoots out, and the hose drops back. | ✅ done |
| 818 | `flag` | `flag.tsx` | The flag is furled in to its pole and unfurls again solid, its free edge riding the waves, stands for a beat, and the ink blows off through the edge. | ✅ done |
| 819 | `flag-off` | `flag-off.tsx` | The slash pulls out and the flag closes up and turns solid, and then the slash strikes through it and it drops to an empty, cut outline. | ✅ done |
| 820 | `flag-triangle-left` | `flag-triangle-left.tsx` | The pennant is let down its pole and run up again to the top, turning solid on the way, stands for a beat, and the ink runs out through its tip. | ✅ done |
| 821 | `flag-triangle-right` | `flag-triangle-right.tsx` | The pennant is let down its pole and run up again to the top, turning solid on the way, stands for a beat, and the ink runs out through its tip. | ✅ done |
| 822 | `flame` | `flame.tsx` | Roars up solid and flickers (as brick-wall-fire); a fire spirit opens its eyes, looks both ways, blinks and grins, then it is a plain flame again | ✅ done |
| 823 | `flame-kindling` | `flame-kindling.tsx` | The campfire roars up solid (same roar) while a marshmallow on a stick is held to it until it is toasted right through | ✅ done |
| 831 | `focus` | `focus.tsx` | The brackets spread and the ring opens wide, then both close in at once, the ring down to a sharp solid point, and everything eases back. | ✅ done |
| 868 | `football` | `football.tsx` | The ball is struck and flies spinning into the top corner of the goal, the net bulges, and the ball is played back. | ✅ done |
| 869 | `football-helmet` | `football-helmet.tsx` | A football smacks into the face mask and gets stuck in the bars; the helmet shakes its head and it drops out | ✅ done |
| 872 | `form` | `form.tsx` | The form is filled in row by row, each field filling from left to right, then both are sent off together and the form is empty again. | ✅ done |
| 873 | `forward` | `forward.tsx` | The arrowhead backs up round the bend (as the corner arrows), a letter lands in front of it, and it shoots round and knocks the letter on to the next person | ✅ done |
| 874 | `frame` | `frame.tsx` | The right and bottom lines run up to the top left corner, then are dragged out to full size with the area between them solid, and the new frame clears. | ✅ done |
| 875 | `fuel` | `fuel.tsx` | The tank in the pump fills with fuel, then it is pumped out in three gulps that bulge along the hose while the level drops, and a last drop falls from the nozzle | ✅ done |
| 877 | `funnel` | `funnel.tsx` | A square, a triangle and a ball tumble in; the ball slips down the neck and out of the spout, the two that do not fit are tossed back out | ✅ done |
| 878 | `funnel-plus` | `funnel-plus.tsx` | Every push of the plus drops another ball into the funnel, one, two, three, and they run out of the spout (shared funnel base) | ✅ done |
| 879 | `funnel-x` | `funnel-x.tsx` | A square and a ball tumble in, the X slams down and everything is blown back out of the top (shared funnel base) | ✅ done |
| 880 | `galaxy` | `galaxy.tsx` | Big bang: the galaxy is sucked into its core, goes off in a flash and whirls back out with its stars twinkling | ✅ done |
| 886 | `gamepad` | `gamepad.tsx` | The d-pad turns into a muncher that eats the two buttons with a ghost on its tail, wraps round through the walls and stops where it was | ✅ done |
| 887 | `gamepad-2` | `gamepad-2.tsx` | A pixel alien marches across the pad, a cannon pops up between the grips and blows it to bits, and the controls come back | ✅ done |
| 888 | `gamepad-directional` | `gamepad-directional.tsx` | The cheat code: up up down down left right left right pressed solid, then all four keys light up and sparkle | ✅ done |
| 891 | `gauge` | `gauge.tsx` | Speed test: the needle drops to zero, then sweeps round filling the dial solid to flat out, the dial rattles and light bursts off it, then back to its reading | ✅ done |
| 893 | `gem` | `gem.tsx` | Light runs through the facets one after another, along the top and back through the lower ones, until the whole gem stands solid with white edges, and then goes out the same way. | ✅ done |
| 898 | `gift` | `gift.tsx` | The bow comes undone and the lid lifts off the box; then the lid is set down again, the ribbon runs up round it and the bow is tied, bold and tight. | ✅ done |
| 917 | `glasses` | `glasses.tsx` | Eyes open behind the lenses, read two lines, look up at the sun, and the lenses turn dark with a gleam running across, then clear | ✅ done |
| 927 | `goal` | `goal.tsx` | The flag is pulled up and planted hard in the middle of the target, solid, and the blow runs outward through the two rings. | ✅ done |
| 928 | `golf-ball` | `golf-ball.tsx` | Set down on a tee, smacked by the club off into the sky until it is a dot, then it comes down again straight at you | ✅ done |
| 930 | `graduation-cap` | `graduation-cap.tsx` | The cap is flung up and tumbles, uncovering a beaming face and confetti, then drops back over it, tassel swinging | ✅ done |
| 950 | `group` | `group.tsx` | The shapes come loose, a cursor drags a selection over them, they turn solid and the brackets snap them together | ✅ done |
| 967 | `handle-bottom-right` | `handle-bottom-right.tsx` | Pulls back to the text box the grip belongs to; the resize cursor drags it bigger and text fills the room | ✅ done |
| 975 | `hat-glasses` | `hat-glasses.tsx` | Hat tugged low, shades go black, eyes peer left and right in them, then he lifts his hat with a wink | ✅ done |
| 977 | `hd` | `hd.tsx` | Picture breaks into blocks, sharpens to 8-bit letters, then full HD sweeps across, bright and crisp | ✅ done |
| 1000 | `hiking-stick` | `hiking-stick.tsx` | Three strides; the mountain comes closer with each plant, the last one puts a flag on the summit | ✅ done |
| 1001 | `hockey-stick` | `hockey-stick.tsx` | Slap shot: puck drops, is smacked out of frame, the goal lamp flashes, the puck is dropped again | ✅ done |
| 1002 | `hole` | `hole.tsx` | Rabbit hole: ears come up and listen, the rabbit pops up, looks both ways, takes fright and dives | ✅ done |
| 1008 | `hourglass` | `hourglass.tsx` | Turned over full of sand, it streams through and piles up, then is turned over again | ✅ done |
| 1009 | `hourglass-cog` | `hourglass-cog.tsx` | Same as hourglass, with the geared cog cranking it over each time | ✅ done |
| 1022 | `ice-skate` | `ice-skate.tsx` | Thin ice: lands, the ice cracks, a frozen beat, falls through with a splash and shoots back out | ✅ done |
| 1035 | `import` | `import.tsx` | Matches download: arrow dives in, box fills solid, a tick is cut into it, empties, next arrow comes | ✅ done |
| 1036 | `inbox` | `inbox.tsx` | Two letters drop in, the third sticks out, the fourth rams it in and the tray is full, then emptied | ✅ done |
| 1039 | `info` | `info.tsx` | The i unfolds into three lines of text, holds them long enough to be seen, and folds back up. | ✅ done |
| 1040 | `inspection-panel` | `inspection-panel.tsx` | The four screws are spun out, the cover drops and a big cog is driving a small one behind it; the cover goes back up and the screws are pushed home | ✅ done |
| 1045 | `jacket` | `jacket.tsx` | The slider runs down the zip, the front falls open on the dark lining, and it is closed and zipped up again. | ✅ done |
| 1047 | `joystick` | `joystick.tsx` | Claw machine: the stick steers, the button is hit, and the claw drops, shuts round a teddy bear and lifts it out | ✅ done |
| 1048 | `kanban` | `kanban.tsx` | A card drops out of the first column, goes under the middle one and on to the last (as square-kanban), a tick pops up, a new card fills in | ✅ done |
| 1066 | `languages` | `languages.tsx` | The translator flicks through languages, each side answering the other: Chinese, Korean, Japanese against Latin, Cyrillic, Greek | ✅ done |
| 1070 | `laser` | `laser.tsx` | Cat and laser pointer: a cat follows the dot with its eyes, crouches, leaps with a paw out and just misses; the dot burns on in its place | ✅ done |
| 1071 | `lasso` | `lasso.tsx` | The loop is pulled in towards the knot and swept round again in one stroke, then turns into the running dashes of a selection before it joins up again. | ✅ done |
| 1072 | `lasso-select` | `lasso-select.tsx` | The loop is pulled in and swept round again to the pointer, which clicks, and the loop turns into the marching dashes of a selection. | ✅ done |
| 1094 | `lectern` | `lectern.tsx` | A nervous speaker peeks over the top, looks left and right, stands up tall and talks into the microphone, sound rolling out, then ducks | ✅ done |
| 1095 | `lens` | `lens.tsx` | The blades of the aperture turn in from the rim, close down to a small six-sided opening, hold, and turn back out until the glass is clear. | ✅ done |
| 1096 | `lens-concave` | `lens-concave.tsx` | Three rays light the lens up solid and come out bent apart, each lighting a star of its own (shared light) | ✅ done |
| 1097 | `lens-convex` | `lens-convex.tsx` | Burning glass: three rays light the lens up solid, come out bent together and a flame leaps up at the focus (shared light) | ✅ done |
| 1117 | `letter-spacing` | `letter-spacing.tsx` | The margins close in until the letter is squeezed thin, then it spreads out and pushes them far apart. | ✅ done |
| 1125 | `letters` | `letters.tsx` | A, B and C trade places around their triangle, then return to their order and turn bold one after another. | ✅ done |
| 1126 | `library` | `library.tsx` | One book is pulled up out of the row and opens in the air while its neighbour slumps into the gap; a page turns, and it is pushed back in and props the leaner up | ✅ done |
| 1127 | `library-big` | `library-big.tsx` | A finger runs along the spines lighting each one solid; the last book stands up, turns to show a star on its cover, then flops back against the row | ✅ done |
| 1128 | `life-buoy` | `life-buoy.tsx` | The ring makes a clean half turn while its four straps spread into broad solid bands, and they draw in to lines again as it comes to rest. | ✅ done |
| 1129 | `ligature` | `ligature.tsx` | The i hops off the f and takes the drop from its hook as its own dot, then hops back and they lock into one, bold for a beat | ✅ done |
| 1172 | `loader` | `loader.tsx` | A beat runs round the clock twice, plunging each spoke toward the middle fat and leaving it thin; the second lap fills them back in | ✅ done |
| 1173 | `loader-circle` | `loader-circle.tsx` | The tail chases the head until the ring is one fat drop whipping round, then it pays out into the thin ring again | ✅ done |
| 1174 | `loader-pinwheel` | `loader-pinwheel.tsx` | Blown on: two whole turns with every other blade filling solid one by one, emptying as it runs down | ✅ done |
| 1175 | `locate` | `locate.tsx` | The dial hunts both ways, swings home, its four marks jab in, and a solid map pin drops into the ring | ✅ done |
| 1176 | `locate-fixed` | `locate-fixed.tsx` | The target shrinks to a dot and dodges inside the ring while the dial hunts, then is locked in the middle and lights up solid | ✅ done |
| 1177 | `locate-off` | `locate-off.tsx` | The slash pulls back, the dial hunts, locks on and gets its pin, and the slash strikes through and wipes it out | ✅ done |
| 1184 | `logs` | `logs.tsx` | The log scrolls as new lines are typed at the bottom; one is an error, a solid bar with an x that rides up and out at the top | ✅ done |
| 1187 | `magnet` | `magnet.tsx` | The poles go solid, a spanner tumbles in from the corner and clangs across both poles, knocking the magnet back, then drops off | ✅ done |
| 1678 | `shovel` | `shovel.tsx` | Ground comes up, the shovel digs in twice and kicks up clods, and a mole pops its head out, blinks and ducks under again | ✅ done |
| 1923 | `sword` | `sword.tsx` | Fruit ninja: drawn back, an apple is tossed up and the blade runs through its core; the halves drop away on both sides | ✅ done |
| 1924 | `swords` | `swords.tsx` | En garde: raised upright, a clash with a spark, apart, then a harder clash with sparks on every side | ✅ done |
| 1995 | `tool-case` | `tool-case.tsx` | The bits duck into the case and it hands out a hammer, then a wrench, before the bits come back up | ✅ done |
| 1996 | `toolbox` | `toolbox.tsx` | Latches flick up click, click; a hammer, wrench and screwdriver rise with the lid riding on top; the lid claps shut and the latches snap down | ✅ done |
| 2049 | `unplug` | `unplug.tsx` | Plug and socket are pushed together and light up solid, then are yanked apart: sparks jump out both sides and the light dies | ✅ done |
| 2051 | `usb` | `usb.tsx` | The hub swells and sends a ball, a block and an arrowhead up their own branches; each end lights up big in its shape (packets in flight are small at 24px, the ends read well) | ✅ done |
| 2052 | `usb-c-port` | `usb-c-port.tsx` | A cable plugs in from below, bulges of power run up it and fill the port in thirds like a battery, then it flashes a bolt and unplugs | ✅ done |
| 2157 | `wrench` | `wrench.tsx` | A nut is set in the jaws, cranked round, regripped and cranked home, with a sparkle when tight | ✅ done |
| 2158 | `wrench-off` | `wrench-off.tsx` | Slash pulls back, the wrench cranks a nut like its sibling, the slash strikes and the nut is knocked flying | ✅ done |
| 2161 | `zap` | `zap.tsx` | The bolt is sucked up, strikes back down solid and a comic-book burst flashes round it twice before it cools to its outline | ✅ done |
| 2162 | `zap-off` | `zap-off.tsx` | Slash pulls back, the healed bolt charges solid and flashes its burst twice like its sibling, then the slash kills it | ✅ done |

Improved in this batch (their rows above are updated): `binary`, `binoculars`, `biohazard`, `blend`, `blender`, `blinds`, `bluetooth-searching`, `book`, `book-a`, `book-audio`, `book-bookmark`, `book-check`, `book-dashed`, `book-down`, `book-exclamation-point`, `book-headphones`, `book-heart`, `book-image`, `book-key`, `book-lock`, `book-minus`, `book-plus`, `book-search`, `book-text`, `book-type`, `book-up`, `book-up-2`, `book-x`, `bookmark`, `bookmark-check`, `bookmark-off`, `bookmark-plus`, `bookmark-x`, `boom-box`, `bot`, `bot-check`, `balcony`, `ban`, `bandage`, `bangladeshi-taka`, `banknote`, `banknote-arrow-down`, `banknote-arrow-up`, `banknote-check`, `banknote-x`, `barrel`, `baseline`, `basketball`, `battery`, `battery-exclamation-point`, `battery-full`, `battery-low`, `battery-medium`, `battery-plus`, `beach-ball`, `beaker`, `bed`, `bed-double`, `bed-single`, `beef`, `beef-off`, `beer`, `beer-off`, `belarusian-ruble`, `cable`, `ham`, `armenian-dram`.

## Batch 39 — by family (wave 7) (1739 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 428 | `chevrons-up` | `chevrons-up.tsx` | Runway lights: a third chevron joins and they light up in sequence, twice | ✅ done |
| 1229 | `mars` | `mars.tsx` | The arrow is drawn in, bold ink runs once round the ring from where the arrow leaves it, and the arrow shoots out to its corner. | ✅ done |
| 1230 | `mars-stroke` | `mars-stroke.tsx` | The arrow is drawn in, bold ink runs once round the ring from where the arrow leaves it, the arrow shoots out to its corner and the bar strikes across it. | ✅ done |
| 1235 | `megaphone` | `megaphone.tsx` | shouts twice: ink rushes through the horn and bursts out of the bell as sound waves, the second louder (waves leave the frame on purpose) | ✅ done |
| 1236 | `megaphone-off` | `megaphone-off.tsx` | the slash pulls out, it shouts like megaphone, and the slash strikes the second shout dead | ✅ done |
| 1238 | `menu` | `menu.tsx` | The top and bottom lines swing together into a bold X while the middle one draws in, hold a beat, and open back out into the menu. | ✅ done |
| 1239 | `merge` | `merge.tsx` | The arrow is wound down to where the branches meet, both branches fill up bold from the bottom together, and the arrow shoots up with the strength of both. | ✅ done |
| 1283 | `milestone` | `milestone.tsx` | progress fills the sign to its tip, a tick is stamped out, it jumps with little fireworks, then empties | ✅ done |
| 1312 | `mosque` | `mosque.tsx` | night climbs up it to a dark silhouette, door and window light up, a star comes out, then day breaks | ✅ done |
| 1326 | `mouth` | `mouth.tsx` | The lips part and open wide on a row of teeth three times, as in speaking, then close again. | ✅ done |
| 1327 | `mouth-off` | `mouth-off.tsx` | The slash pulls out and the mouth opens wide to speak, until the slash strikes and it is shut at once. | ✅ done |
| 1342 | `navigation` | `navigation.tsx` | the map zooms out, the arrow becomes a solid marker and drives a street route drawing the road behind it, then zooms back in | ✅ done |
| 1343 | `navigation-off` | `navigation-off.tsx` | sets off on the route like navigation; half way the slash strikes, the road is gone and the arrow is thrown back | ✅ done |
| 1344 | `navigation-vertical` | `navigation-vertical.tsx` | same drive as navigation on an up-across-up route | ✅ done |
| 1345 | `navigation-vertical-off` | `navigation-vertical-off.tsx` | Slash pulls out, the arrow shrinks to a solid marker and drives its route, the slash strikes it and it is thrown back | ✅ done |
| 1348 | `newspaper` | `newspaper.tsx` | Spins off into the distance and spins back as a solid EXTRA edition with a big "!", then the ordinary news rolls down over it | ✅ done |
| 1351 | `non-binary` | `non-binary.tsx` | A bold stroke runs once round the ring, up the stem and across the two strokes of the star, then everything settles to its normal weight. | ✅ done |
| 1368 | `opacity` | `opacity.tsx` | Halftone dots swell row by row until the square is 100% black, then thin out again | ✅ done |
| 1369 | `option` | `option.tsx` | A train takes the usual way down, the points are thrown, and the next train takes the other option straight on | ✅ done |
| 1370 | `orbit` | `orbit.tsx` | Little big bang: planets spiral into the sun, it swells and bursts, and they are flung out trailing their orbits | ✅ done |
| 1388 | `palette` | `palette.tsx` | Four fat dabs of paint are squeezed out, a brush drags them into one thick stroke, and the paint dries up | ✅ done |
| 1411 | `paper-bag` | `paper-bag.tsx` | Paper-bag puppet: opens its eyes, glances about, says two words with a big mouth, blinks and is a bag again | ✅ done |
| 1413 | `parasol` | `parasol.tsx` | The parasol folds down tight against its pole and is snapped open again, its ribs running down the canopy. | ✅ done |
| 1415 | `park` | `park.tsx` | The sun climbs and turns solid, a picnic hamper lands on the table, which gives, and is taken away again | ✅ done |
| 1416 | `parking-meter` | `parking-meter.tsx` | A coin drops in, the handle turns, the dial fills with time and ticks away slice by slice | ✅ done |
| 1417 | `party-popper` | `party-popper.tsx` | Confetti is sucked back into the cone, it squats and trembles, then BANG: streamers and extra confetti fly out | ✅ done |
| 1468 | `pin` | `pin.tsx` | Pulled out, a sheet of paper slips under it, and it is driven through the sheet; then the sheet whisks away | ✅ done |
| 1469 | `pin-off` | `pin-off.tsx` | the slash draws back, the pin is driven through a sheet of paper as in pin, then the slash strikes, cuts it and the sheet comes loose and drops away | ✅ done |
| 1487 | `podium` | `podium.tsx` | the 1 drops onto the tall block and turns it solid gold, then bronze, silver and the champion (arms up) step up behind their blocks | ✅ done |
| 1495 | `presentation` | `presentation.tsx` | three slides: a pie whose slice pops out, bars growing, a dark slide with the sales line shooting up | ✅ done |
| 1500 | `projector` | `projector.tsx` | lamp comes on, the rays open into a lit picture that counts 3, 2, 1 and shows a heart, then folds back into the lens | ✅ done |
| 1501 | `proportions` | `proportions.tsx` | one photo cropped square, opened to 4:3, then to full screen, each format uncovering more of the view | ✅ done |
| 1502 | `puzzle` | `puzzle.tsx` | Two big pieces fly in from opposite corners and lock on to it, then it clicks in solid with the last corners and the picture is complete (the loose slivers that flew about are gone) | ✅ done |
| 1504 | `qr-code` | `qr-code.tsx` | A laser line runs down the code and leaves the three corner squares solid behind it, then they open from their middle. | ✅ done |
| 1508 | `radar` | `radar.tsx` | the arm sweeps a dark scope open with a plane flying on it and a blinking echo, then a second sweep wipes it clean | ✅ done |
| 1509 | `radiation` | `radiation.tsx` | the core throbs three times filling the blades solid, gamma waves crackle out of the three gaps and carry the glow off | ✅ done |
| 1547 | `remove-formatting` | `remove-formatting.tsx` | the T goes bold, then highlighted; the x slams back and blasts the formatting away | ✅ done |
| 1552 | `replace` | `replace.tsx` | a new solid tile pops up in the slot, follows the arrow and knocks the old square out, taking its place | ✅ done |
| 1553 | `replace-all` | `replace-all.tsx` | same tile knocks all three old ones out, then fans out into three new ones | ✅ done |
| 1554 | `reply` | `reply.tsx` | a letter flies in and knocks the arrow round its bend; the arrow shoots back and returns it to sender | ✅ done |
| 1555 | `reply-all` | `reply-all.tsx` | as in reply, a letter knocks both arrowheads round the bend; they shoot back and the letter bursts into three copies that fan out to everyone | ✅ done |
| 1557 | `ribbon` | `ribbon.tsx` | Ink runs along the ribbon from one tail, round the loop and down the other tail, then runs off the same way. | ✅ done |
| 1558 | `road` | `road.tsx` | lane markings rush by as a car pulls in from below, holds its line, then races off to the horizon | ✅ done |
| 1584 | `rugby-ball` | `rugby-ball.tsx` | a conversion: H posts rise, the ball is kicked end over end over the bar and thrown back | ✅ done |
| 1591 | `satellite` | `satellite.tsx` | a ground signal hits it, the two solar panels light up in turn and the aerial beams the signal on twice | ✅ done |
| 1592 | `satellite-dish` | `satellite-dish.tsx` | waves are gathered into the feed and flood the dish in two steps, then it sends them out again | ✅ done |
| 1600 | `scale` | `scale.tsx` | One big apple tips the scale right over, its twin brings it back level | ✅ done |
| 1601 | `scale-3d` | `scale-3d.tsx` | Both handles and the depth line run in to the corner, then each axis is stretched out in turn: up, across and in depth. | ✅ done |
| 1602 | `scaling` | `scaling.tsx` | The square is made smaller by its corner and then pulled out to full size again in one long drag. | ✅ done |
| 1618 | `scratch-blocks` | `scratch-blocks.tsx` | the lower block is pulled off and clicked back on, then the script runs block by block | ✅ done |
| 1633 | `send` | `send.tsx` | the paper plane is thrown up and away, comes back with a trail, turns a loop and glides home | ✅ done |
| 1634 | `send-horizontal` | `send-horizontal.tsx` | same as send, flying straight ahead and gliding home level | ✅ done |
| 1646 | `shapes` | `shapes.tsx` | the triangle becomes the square's roof, a door opens and the circle rises as a shining sun; then all is put back | ✅ done |
| 1647 | `share` | `share.tsx` | The arrow is pressed deep into the box and shoots up out of it, bold and on a long shaft, whose tail follows it out. | ✅ done |
| 1648 | `share-2` | `share-2.tsx` | The first node fills solid and sends a thick pulse down both lines at once, and the other two fill solid as it reaches them; then all three open again. | ✅ done |
| 1650 | `shell` | `shell.tsx` | The shell is hoisted onto the back of a hermit crab with eyes on stalks, who scuttles along snapping his claw and ducks back in (was only a spiral filling to a black disc) | ✅ done |
| 1672 | `shirt` | `shirt.tsx` | a squeegee pulls down and leaves sailor stripes, up and it is a black tee with a star, down again and it is plain | ✅ done |
| 1680 | `shredder` | `shredder.tsx` | the page is pulled down into the slot while long ribbons pour out below, then the next page drops in (from above the frame on purpose) | ✅ done |
| 1686 | `shuttlecock` | `shuttlecock.tsx` | flicked up, it turns cork down and a racket taps it up twice, then bats it back | ✅ done |
| 1693 | `signature` | `signature.tsx` | wiped off the line, a pen writes it out again from the loop of the big letter to the tail and lifts off | ✅ done |
| 1694 | `signpost` | `signpost.tsx` | the board lights up solid with a white arrow left, no, right, then both ways at once | ✅ done |
| 1695 | `signpost-big` | `signpost-big.tsx` | Both arms draw back behind the post, then the left one shoots out, followed by the right one. | ✅ done |
| 1696 | `siren` | `siren.tsx` | the light goes round three times: ink sweeps across the dome and long rays fire off in turn | ✅ done |
| 1697 | `siren-off` | `siren-off.tsx` | the slash pulls out, the light goes round like siren, and the slash strikes it dead mid-turn | ✅ done |
| 1703 | `slice` | `slice.tsx` | the knife is drawn back, an apple is tossed up, and it slashes it in two halves that fly apart | ✅ done |
| 1704 | `sliders-horizontal` | `sliders-horizontal.tsx` | sound desk: three faders ride the beat with thick level bars behind them, all pushed to full, then back to the mix | ✅ done |
| 1705 | `sliders-vertical` | `sliders-vertical.tsx` | Transpose of sliders-horizontal: three faders ride the beat, are all pushed to the top with thick level bars, and slide back to the mix | ✅ done |
| 1714 | `solar-panel` | `solar-panel.tsx` | The sun lights up, its rays reach out, and the four cells of the panel fill up one after another, then run down again. | ✅ done |
| 1716 | `space` | `space.tsx` | A and B are typed too close; the space bar is hit, goes solid and throws them apart to its two ends, then they are deleted | ✅ done |
| 1721 | `speech` | `speech.tsx` | Sound waves leave the mouth twice, each one pushing the wave in front of it further out. | ✅ done |
| 1722 | `spell-check` | `spell-check.tsx` | The A topples upside down into a typo, gets a wavy line, turns itself upright and the tick is flicked in | ✅ done |
| 1723 | `spell-check-2` | `spell-check-2.tsx` | Same typo, wavy line and fix; a tick flicks in beside it, then the wavy line runs on again | ✅ done |
| 1726 | `split` | `split.tsx` | The two arrows run back down into a single one, which shoots up the stem and splits into two at the fork. | ✅ done |
| 1727 | `spool` | `spool.tsx` | Thread is wound on turn by turn, a needle is stuck through it for safe keeping, then pulled out and the thread runs off | ✅ done |
| 1728 | `sport-shoe` | `sport-shoe.tsx` | The shoe's heel comes down flat and pushes off again, twice, with the speed line shooting out behind it. | ✅ done |
| 1729 | `spotlight` | `spotlight.tsx` | Flickers on with a solid beam; a star leaps up into the light, twirls and drops out as the light goes off | ✅ done |
| 1876 | `stairs-arrow-down-left` | `stairs-arrow-down-left.tsx` | The arrow shoots off, a little figure hops down the steps, cheers at the bottom and is gone as the arrow returns | ✅ done |
| 1877 | `stairs-arrow-up-right` | `stairs-arrow-up-right.tsx` | The arrow shoots off, a little figure hops up the steps, cheers at the top and is gone as the arrow returns | ✅ done |
| 1878 | `stamp` | `stamp.tsx` | Raised, slammed down wet with ink, lifted off to show a printed tick, and set down over it again | ✅ done |
| 1886 | `steering-wheel` | `steering-wheel.tsx` | Beep beep: the hub horn is punched twice, sounding a ring between the spokes, then two hands grab the rim and swerve hard | ✅ done |
| 1898 | `stone` | `stone.tsx` | Geode: a rock hammer cracks it, chips fly, the near face opens solid and hollow with crystals twinkling inside | ✅ done |
| 1911 | `summary` | `summary.tsx` | The three text lines are sucked into the pipe, a drop swells with each and is pushed out through the arrow; the page refills | ✅ done |
| 1920 | `swatch-book` | `swatch-book.tsx` | The cards fold shut on their pin, fan out again, and the middle one is picked: colour floods it and it gets a tick | ✅ done |
| 1922 | `switch-camera` | `switch-camera.tsx` | Selfie: the camera swings half a turn along its arrows while the lens zooms in on a face that smiles and winks | ✅ done |
| 1934 | `table-tennis` | `table-tennis.tsx` | the rubber goes solid at once and a bigger/smaller white ball is tapped three times (before: ball, ripple and paddle rings piled up) | ✅ done |
| 1948 | `target` | `target.tsx` | An arrow streaks in and hits dead centre, the bull and the outer band turn solid, then it is pulled out | ✅ done |
| 1949 | `telescope` | `telescope.tsx` | It tilts up to search the sky while a flying saucer hovers behind its back and shoots off just before it looks round | ✅ done |
| 1950 | `tennis-ball` | `tennis-ball.tsx` | Net cord: the ball clips the tape, hangs in the air, lands on the tape again and tips back to you | ✅ done |
| 1951 | `tent` | `tent.tsx` | Night at camp: moon rises, the lamp makes the tent glow, goes out, and Zs float up | ✅ done |
| 1952 | `tent-tree` | `tent-tree.tsx` | Same night: the sun is eaten into a crescent, the lamp makes the tent glow, goes out, Zs float up (meter says timid, reads fine) | ✅ done |
| 1953 | `terminal` | `terminal.tsx` | The cursor blinks, types a big "hi" letter by letter, blinks, backspaces over it and waits | ✅ done |
| 1971 | `theater` | `theater.tsx` | Curtains sweep shut and part on a star that leaps with a twirl; the front row jumps up; the star drops through the trapdoor | ✅ done |
| 1977 | `tic-tac-toe` | `tic-tac-toe.tsx` | the board is wiped, X, O and X are played stroke by stroke, a line is struck through the winning pair, then the last O gets its go | ✅ done |
| 1987 | `timeline` | `timeline.tsx` | a marker runs down the dotted line drawing it solid, each event jumps out in solid ink with its headline, then the past fades from the top | ✅ done |
| 1988 | `timer` | `timer.tsx` | the button is pressed, the hand sweeps round filling the dial, it rings solid with a white hand and sound arcs, and a second turn wipes it clean | ✅ done |
| 1989 | `timer-off` | `timer-off.tsx` | the slash pulls out, the button is pressed and the dial fills as in timer, and the slash strikes the time dead | ✅ done |
| 1990 | `timer-reset` | `timer-reset.tsx` | the dial fills as in timer, then the arrow winds up and races once round the ring, wiping the time back to zero (leaves the frame by .5u on purpose) | ✅ done |
| 1991 | `toggle-left` | `toggle-left.tsx` | The knob flicks across to the right and the track fills solid behind it, switched on; it holds, then the knob slides home and the track empties. | ✅ done |
| 1992 | `toggle-right` | `toggle-right.tsx` | The knob slides across to the left, then flicks back to the right and the track fills solid behind it, switched on; it holds, then clears. | ✅ done |
| 1994 | `tombstone` | `tombstone.tsx` | night climbs the stone, a white ghost rises out of the ground, looks about, says boo and sinks back, day breaks | ✅ done |
| 2004 | `tower-control` | `tower-control.tsx` | a plane taxis up and waits, the mast calls twice with the cabin lighting up, and it takes off and climbs away (leaves the frame on purpose) | ✅ done |
| 2007 | `traffic-cone` | `traffic-cone.tsx` | football training: the cone turns solid with white bands and a ball is dribbled all the way round it, behind it too, and played on (leaves the frame on purpose) | ✅ done |
| 2014 | `transgender` | `transgender.tsx` | Bold ink runs from the foot of the cross up the stem and once round the ring, the two arrows shoot out as it passes them, and the bars strike through. | ✅ done |
| 2015 | `trash` | `trash.tsx` | the lid flips up, a ball of paper is lobbed in, the lid slams on a bin now solid full, then it is emptied (leaves the frame on purpose) | ✅ done |
| 2016 | `trash-leaf` | `trash-leaf.tsx` | the lid flips up for an apple core, slams, and the leaf is fed: ink rises from its stem to the tip, white vein and all | ✅ done |
| 2017 | `trash-off` | `trash-off.tsx` | story kept; the paper ball now has the shape and creases of the one in trash.tsx | ✅ done |
| 2032 | `tube-lotion` | `tube-lotion.tsx` | The tube is squeezed at the waist twice, and each time the lotion inside is pushed up and sinks back. | ✅ done |
| 2034 | `turntable` | `turntable.tsx` | an LP is put on the platter, the arm swings over, the vinyl spins with light on it, the deck thumps and notes jump out | ✅ done |
| 2047 | `ungroup` | `ungroup.tsx` | mirror of group: the shapes fuse solid in a selection frame, a cursor clicks, the frame bursts and they part, one towed by the cursor | ✅ done |
| 2050 | `upload` | `upload.tsx` | mirror of download: the tray loads solid, the arrow shoots off with it (leaves the frame on purpose), a tick, the next arrow rises | ✅ done |
| 2089 | `utility-pole` | `utility-pole.tsx` | two little houses pop up, current runs in along the arm and down the pole, and their lights flicker on one after the other | ✅ done |
| 2092 | `vault` | `vault.tsx` | The wheel winds back and spins half a turn, and the four bolts shoot out into the corners of the door before easing back. | ✅ done |
| 2096 | `venetian-mask` | `venetian-mask.tsx` | turns to black silk with two eyes that look about and blink, while a fan of peacock feathers opens over it | ✅ done |
| 2097 | `venus` | `venus.tsx` | Bold ink runs from the foot of the cross up the stem and once round the ring, and the bar of the cross strikes through. | ✅ done |
| 2098 | `venus-and-mars` | `venus-and-mars.tsx` | Bold ink runs from the foot of the cross up the stem and once round the ring, the arrow shoots out as it passes, and the bar of the cross strikes through. | ✅ done |
| 2099 | `vibrate` | `vibrate.tsx` | a call comes in: the screen lights up with the caller, it rattles twice throwing out its waves, and is swiped up | ✅ done |
| 2100 | `vibrate-off` | `vibrate-off.tsx` | the slash pulls out, the call comes in as in vibrate, and the slash strikes it dead in the second ring | ✅ done |
| 2104 | `view` | `view.tsx` | The eye shuts to a line and the frame closes in on it, then the eye opens wide with a big solid iris and the frame springs open with it. | ✅ done |

Improved in this batch (their rows above are updated): `bot-off`, `bot-plus`, `box`, `boxes`, `boxing-glove`, `braces`, `brackets`, `brain-off`, `briefcase-business`, `briefcase-conveyor-belt`, `briefcase-medical`, `briefcase-plus`, `broom`, `broom-sparkles`, `brush-cleaning`, `bubbles`, `bug`, `bug-off`, `bug-play`, `building`, `bus`, `cable-car`, `calendar-check`, `calendar-off`, `book-user`, `bookmark-minus`, `birdhouse`, `chess-knight`, `chess-pawn`, `chess-queen`, `chess-rook`, `chevron-down`, `chevron-first`, `chevron-last`, `chevron-left`, `chevron-right`, `chevron-up`, `chevrons-down`, `chevrons-down-up`, `chevrons-from-axis-dashed-horizontal`, `chevrons-from-axis-dashed-vertical`, `chevrons-from-axis-horizontal`, `chevrons-from-axis-vertical`, `chevrons-left`, `chevrons-left-right`, `chevrons-right`, `chevrons-right-left`, `chevrons-to-axis-dashed-horizontal`, `chevrons-to-axis-dashed-vertical`, `chevrons-to-axis-horizontal`, `chevrons-to-axis-vertical`, `chevrons-up-down`, `circle-arrow-down`, `circle-arrow-down-left-exit`, `circle-arrow-down-right-exit`, `circle-arrow-left`, `circle-arrow-right`, `circle-arrow-up`, `circle-arrow-up-left-exit`, `circle-arrow-up-right-exit`, `circle-check`, `circle-check-big`, `circle-chevron-down`, `circle-chevron-left`, `circle-chevron-right`, `circle-chevron-up`, `circle-chevrons-down`, `circle-chevrons-left`, `circle-chevrons-right`, `circle-chevrons-up`, `calendar-search`, `calendar-x`, `camera`, `camera-off`, `can-soda`, `cap`, `carets-from-axis-dashed-horizontal`, `carets-from-axis-dashed-vertical`, `carets-from-axis-horizontal`, `carets-from-axis-vertical`, `cassette-tape`, `cat`, `cctv`, `cctv-off`, `chart-bar`, `chart-bar-big`, `chart-bar-decreasing`, `chart-bar-increasing`, `chart-bar-stacked`, `chart-candlestick`, `chart-column-big`, `chart-column-stacked`, `chart-line`, `chart-network`, `chart-no-axes-column`, `chart-no-axes-column-decreasing`, `chart-no-axes-column-increasing`, `chart-pie`, `check`, `check-check`, `check-line`, `chess-bishop`, `bug-stop`, `bug-x`.

## Batch 40 — by family (wave 8) (1871 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 280 | `bring-to-front` | `bring-to-front.tsx` | The middle card turns solid behind the other two, is pulled out from between them and slapped down on top, knocking them apart | ✅ done |
| 335 | `cannabis` | `cannabis.tsx` | Solid leaf shuts its fingers behind the middle one, then fans them out like a hand of cards and lightens | ✅ done |
| 336 | `cannabis-off` | `cannabis-off.tsx` | Slash pulls out, the healed leaf shuts and fans out solid, the slash strikes across it and it drains to its cut-up self | ✅ done |
| 345 | `card-sim` | `card-sim.tsx` | Connected: the chip is pressed flat and signal bars climb up out of it one after the other, the card lights up at full signal, and the bars go down into the chip again. | ✅ done |
| 579 | `clover` | `clover.tsx` | Leaves grow back solid one, two, three; a sparkle glints in the empty corner and the lucky fourth bursts out | ✅ done |
| 592 | `combine` | `combine.tsx` | The two sheets shoot into the square one after the other, filling it by half each time, the arrow fires the lot across and it lands as one solid block | ✅ done |
| 607 | `copy-check` | `copy-check.tsx` | Merged on the original, the tick flicks out, ink spreads from it, and the copy is pulled off already approved | ✅ done |
| 608 | `copy-minus` | `copy-minus.tsx` | Merged on the original, the minus strikes across and the other sheet is gone: only one is laid back; the original then comes out from behind | ✅ done |
| 609 | `copy-plus` | `copy-plus.tsx` | Merged on the original, the plus is pressed and two copies come out at once: three sheets for a moment | ✅ done |
| 610 | `copy-slash` | `copy-slash.tsx` | Merged on the original, the slash cuts the sheet corner to corner, one half drops off and is put back, then the copy is pulled off whole | ✅ done |
| 611 | `copy-x` | `copy-x.tsx` | The X is slammed onto the sheet, which is crumpled into a ball and thrown away; a fresh copy is pulled off the original | ✅ done |
| 612 | `copyleft` | `copyleft.tsx` | The C swings round to face right as the ring turns solid (copyright), then kicks round to the left and the black opens up | ✅ done |
| 624 | `credit-card` | `credit-card.tsx` | Paid: the card hops up and dives into the slot of a card machine, the receipt is printed out of it in three jerks and torn off, and the card comes back. | ✅ done |
| 625 | `credit-card-check` | `credit-card-check.tsx` | Tap to pay: the card lifts and is tapped on the reader, the tick flicks out, and the card turns solid from the tick outwards: approved. | ✅ done |
| 626 | `credit-card-minus` | `credit-card-minus.tsx` | A slot opens and the card slides down into it, leaving the minus alone for an instant, then the card comes back up. | ✅ done |
| 627 | `credit-card-plus` | `credit-card-plus.tsx` | A slot opens and a new solid card comes up out of it and stops exactly in place; the plus goes bold, and the ink is drawn into it. | ✅ done |
| 628 | `credit-card-reader` | `credit-card-reader.tsx` | Chip and pay: the card is pulled back and pushed into the reader until it is swallowed, the reader blinks solid twice as it reads it, and hands the card back. | ✅ done |
| 629 | `credit-card-x` | `credit-card-x.tsx` | The card goes half way into the slot and stops, the X is struck in two bold strokes, and the card is sent straight back out. | ✅ done |
| 638 | `currency` | `currency.tsx` | blank sign floods into a solid coin that tries on $, € and ¥, its four rays flashing at each strike, then opens up blank again | ✅ done |
| 641 | `database` | `database.tsx` | Data is written: a 1 drops in through the open top and the lower disk turns solid, a 0 drops in and the upper disk turns solid; the full drum is read out again and drains. | ✅ done |
| 642 | `database-arrow-down` | `database-arrow-down.tsx` | Saved: the arrow dives out of its corner, falls back in through the open top, each disk turns solid as it passes, and it comes out at the bottom again with the data behind it. | ✅ done |
| 643 | `database-arrow-up` | `database-arrow-up.tsx` | Sent up: the arrow shoots into the drum from below, the disks turn solid one above the other, and it bursts out of the open top taking the data with it; the next one rises into the corner. | ✅ done |
| 644 | `database-backup` | `database-backup.tsx` | Undo: the upper disk is knocked loose, tips over the side and is lost; the arrow winds time back a full turn and the disk flies back the way it fell and sits down on the stack. | ✅ done |
| 645 | `database-check` | `database-check.tsx` | Verified: the tick draws its long arm back and flicks it out, and the disks light up solid from the bottom to the top. | ✅ done |
| 646 | `database-cog` | `database-cog.tsx` | Driven: the cog turns and cranks the drum round, and the blocks of data written on both disks run past on its face. | ✅ done |
| 647 | `database-minus` | `database-minus.tsx` | Knock-out blocks: the minus winds up and strikes the lower disk clean out of the stack, the upper one drops into its place with a thud, and the stack is built up again. | ✅ done |
| 648 | `database-plus` | `database-plus.tsx` | One more disk: the stack sinks to a single disk, then a new solid one drops on top with a thud as the plus is pressed in, and settles into the stack. | ✅ done |
| 649 | `database-search` | `database-search.tsx` | the lens glass goes solid and picks out a 0, a 1, a 0 as white digits (before: thin digits tangled with the lens ring and drum lines) | ✅ done |
| 678 | `dna` | `dna.tsx` | The double helix turns about its own axis through one twist, strands and rungs screwing their way up, and stops as it was. | ✅ done |
| 679 | `dna-off` | `dna-off.tsx` | The slash pulls out and the whole double helix turns, until the slash strikes through it and leaves it cut in two. | ✅ done |
| 683 | `dollar-sign` | `dollar-sign.tsx` | The S is written again in one bold sweep and the bar strikes down through it, and then the ink settles to its normal weight. | ✅ done |
| 721 | `emirati-dirham` | `emirati-dirham.tsx` | cast in gold: a wavy solid level fills the letter with the bars cut through it, gleams at the corner and drains | ✅ done |
| 729 | `euro` | `euro.tsx` | Europe's circle of eight solid stars bursts out of the sign, parades round it and is gathered back in | ✅ done |
| 733 | `external-link` | `external-link.tsx` | the arrow winds back into the page, shoots out of the corner and bursts open into a solid new window whose text loads, then becomes the arrow again | ✅ done |
| 738 | `face-angry` | `face-angry.tsx` | anger climbs from the chin until the head is solid; it shakes, grits its teeth and steam blasts from both ears twice | ✅ done |
| 739 | `face-expressionless` | `face-expressionless.tsx` | The eyes open wide and look to one side and then the other, then the lids drop and the eyes and mouth go flat in three bold strokes. | ✅ done |
| 740 | `face-grinning` | `face-grinning.tsx` | cracks up: eyes squeezed shut, solid wide mouth going ha ha ha ha, tears of joy springing off both cheeks | ✅ done |
| 741 | `face-neutral` | `face-neutral.tsx` | not impressed: eyelids drop to half mast, it looks one way and the other, one brow climbs and the mouth screws up | ✅ done |
| 742 | `face-slightly-frowning` | `face-slightly-frowning.tsx` | lip trembles, then it bawls with streams down both cheeks and a pool at the chin, waah waah waah | ✅ done |
| 743 | `face-slightly-smiling` | `face-slightly-smiling.tsx` | love at first sight: blinks, eyes become two beating solid hearts and the smile drops open | ✅ done |
| 744 | `face-slightly-smiling-plus` | `face-slightly-smiling-plus.tsx` | each press on the plus gives another reaction: gasp, wink with tongue out, laugh, back to the smile | ✅ done |
| 767 | `file-code-corner` | `file-code-corner.tsx` | as file-code: the brackets draw apart and slam together into a solid diamond, sparks fly across the page, then it opens back into code | ✅ done |
| 768 | `file-cog` | `file-cog.tsx` | the cog rolls into the middle of the page, the page closes up behind it, it turns solid and runs round in three hard clicks, then rolls back to its corner | ✅ done |
| 769 | `file-database` | `file-database.tsx` | little pages drop out of the file into the drum, one, two, and each turns a disk solid; then the drum drains | ✅ done |
| 770 | `file-diff` | `file-diff.tsx` | the upright is ripped out of the plus and stabbed down through the bar below: plus over minus becomes minus over plus, in bold, then it leaps back | ✅ done |
| 771 | `file-digit` | `file-digit.tsx` | The two digits roll over like a counter, 0 to 1 and 1 to 0, hold, and roll on back to 0 and 1. | ✅ done |
| 772 | `file-down` | `file-down.tsx` | the arrow plunges like a pump handle, twice, and each stroke fills the page higher with solid ink (arrow white under it), then it drains | ✅ done |
| 773 | `file-exclamation-point` | `file-exclamation-point.tsx` | the exclamation mark shouts twice, swelling fat and black with rays off both sides, the second time louder | ✅ done |
| 774 | `file-headphone` | `file-headphone.tsx` | as headphones: left cup thumps and a quaver pops onto the page, right cup thumps and a beamed pair takes over, both thump and the notes hop | ✅ done |
| 775 | `file-heart` | `file-heart.tsx` | The heart is pressed like a button, springs up filled solid, beats once more and clears from its middle. | ✅ done |
| 776 | `file-image` | `file-image.tsx` | the picture breaks into pixels, small then huge blocks, and loads back in finer and then sharp in solid ink, which clears | ✅ done |
| 777 | `file-input` | `file-input.tsx` | the arrow backs out through the gap, charges in, swings round on its point and becomes a big bold tick, then an arrow again | ✅ done |
| 778 | `file-key` | `file-key.tsx` | two heavy bolts shoot across the page, the key is wound back and turned hard over and throws them back into the wall | ✅ done |
| 779 | `file-lock` | `file-lock.tsx` | the shackle opens, a slatted steel shutter rattles down over the page in three pulls and the padlock snaps shut on it, solid; then it flies up again | ✅ done |
| 780 | `file-minus` | `file-minus.tsx` | "-1": the minus makes room, a bold 1 pops up beside it, the minus stabs it and it drops off the foot of the page | ✅ done |
| 781 | `file-minus-corner` | `file-minus-corner.tsx` | as file-minus: the minus comes in from the corner, makes "-1", knocks the 1 off the page and goes back | ✅ done |
| 826 | `flask-conical` | `flask-conical.tsx` | Eureka: the liquid turns dark, fizzes, boils up the cone and pops out of the mouth as a big puff of smoke; the rest drains and clears | ✅ done |
| 827 | `flask-conical-off` | `flask-conical-off.tsx` | The healed flask fizzes and boils up toward the neck; just before it blows the slash strikes and it all goes out | ✅ done |
| 828 | `flask-round` | `flask-round.tsx` | Love potion: the bulb fills with dark brew, a heart lights up in it and beats twice, and a little heart floats out of the neck | ✅ done |
| 829 | `flower` | `flower.tsx` | Loves me, loves me not: petals are plucked and drop, the bare middle swells into a heart, petals burst back | ✅ done |
| 830 | `flower-2` | `flower-2.tsx` | A striped bee buzzes up, settles on the bloom, which gives under it, drinks and leaves the petals solid | ✅ done |
| 894 | `georgian-lari` | `georgian-lari.tsx` | arch closes into the window of a note counter, two keys click and the count jumps 1, 2, then a solid 5 | ✅ done |
| 895 | `germ` | `germ.tsx` | Ink floods the germ from its nucleus, two mean eyes open, it grins and shakes with laughter while its hairs wriggle, then plays innocent | ✅ done |
| 896 | `germ-off` | `germ-off.tsx` | The same mean germ laughs until the slash strikes through it: its eyes turn to crosses and the ink drains | ✅ done |
| 1023 | `id-card` | `id-card.tsx` | The photo drops out and the details are wiped, then a new person comes up into the photo and the two lines are written in beside them. | ✅ done |
| 1037 | `indian-rupee` | `indian-rupee.tsx` | The sign is written again in one bold sweep, its two bars strike across it from left to right, and then the ink settles to its normal weight. | ✅ done |
| 1044 | `iv-bag` | `iv-bag.tsx` | A fresh bag, dark and full, empties into the line in three glugs: an air bubble rises, the level drops, a gulp runs along the tube; then it is refilled | ✅ done |
| 1046 | `japanese-yen` | `japanese-yen.tsx` | written afresh by a fat ink brush, strokes landing thick and drying to a fine line | ✅ done |
| 1050 | `kazakh-tenge` | `kazakh-tenge.tsx` | The stem is drawn again in one bold stroke, the two bars follow from opposite sides, and then the ink settles to its normal weight. | ✅ done |
| 1092 | `leaf` | `leaf.tsx` | A caterpillar humps along the top edge eating round bites out of the solid leaf, then the leaf grows back | ✅ done |
| 1093 | `leafy-green` | `leafy-green.tsx` | A kitchen knife chops the solid lettuce leaf into four slices, which close up again (overflow is the story) | ✅ done |
| 1140 | `link` | `link.tsx` | The two halves draw apart and slam together round a thick pin into one closed link, with sparks at the joints, then ease back. | ✅ done |
| 1141 | `link-broken` | `link-broken.tsx` | The two halves close round a thick pin, the link is pulled tight and snaps, and the cracks flash on all four sides. | ✅ done |
| 1142 | `link-horizontal` | `link-horizontal.tsx` | The two halves slam together round a thick pin into one closed link, with sparks at the joints, then ease back. | ✅ done |
| 1143 | `link-horizontal-broken` | `link-horizontal-broken.tsx` | the links clunk together, the page loads across like a progress bar, turns up a solid 404 and cracks in two | ✅ done |
| 1315 | `mountain` | `mountain.tsx` | A trail climbs a hairpin to the summit and a flag is planted on the peak (flag stands above the frame on purpose) | ✅ done |
| 1316 | `mountain-snow` | `mountain-snow.tsx` | Avalanche: the solid snow cap breaks loose, slides down and bursts into a cloud at the foot; a fresh snow line is drawn | ✅ done |
| 1449 | `phone` | `phone.tsx` | the handset lands on the cradle of an old dial telephone, rings twice hopping on the hook, and is picked up | ✅ done |
| 1450 | `phone-call` | `phone-call.tsx` | rings twice throwing its waves out, is answered (solid) and a voice moves in a speech bubble | ✅ done |
| 1451 | `phone-forwarded` | `phone-forwarded.tsx` | two handsets: the first rings with the call, the arrow fires it across and the other one goes solid and rings | ✅ done |
| 1452 | `phone-incoming` | `phone-incoming.tsx` | the arrow dives into the handset, it rings with the caller's picture up, and is answered (solid) | ✅ done |
| 1453 | `phone-log` | `phone-log.tsx` | two calls: the list moves down and a new line is written for as long as the handset is solid, short call then long one | ✅ done |
| 1454 | `phone-missed` | `phone-missed.tsx` | it rings three times, a badge counts 1, 2, 3 missed calls, then the cross slams down | ✅ done |
| 1455 | `phone-off` | `phone-off.tsx` | the slash pulls out, the handset is live and somebody shouts (!) down the line until the slash cuts it dead | ✅ done |
| 1456 | `phone-outgoing` | `phone-outgoing.tsx` | a keypad comes up, four keys are pressed, the handset goes solid and the arrow shoots off | ✅ done |
| 1466 | `pill` | `pill.tsx` | One half fills with colour, the capsule pops open, six beads burst out of the gap, jump back in and it snaps shut | ✅ done |
| 1476 | `plant-pot` | `plant-pot.tsx` | A watering can tips over a small shoot, the soil fills dark and the plant shoots up | ✅ done |
| 1564 | `rose` | `rose.tsx` | Painting the roses red: a brush sweeps down the bloom leaving solid paint and white petal lines, a drip falls (small overflow of the brush) | ✅ done |
| 1684 | `shrub` | `shrub.tsx` | Topiary: shears snip across and leave a long-eared rabbit, then fresh growth swallows it (shears poke slightly out of the frame) | ✅ done |
| 1731 | `sprout` | `sprout.tsx` | Two tugs, then it pops out of the ground with a carrot on the end, crumbs flying, and is planted back (overflow is the story) | ✅ done |
| 1746 | `square-arrow-right` | `square-arrow-right.tsx` | Direction sign lights up solid and white arrows stream through it the way it points | ✅ done |
| 1747 | `square-arrow-right-enter` | `square-arrow-right-enter.tsx` | Come in: the arrow is drawn out, darts in through the opening, the doors slide shut and the box lights up solid around a white arrow | ✅ done |
| 1748 | `square-arrow-right-exit` | `square-arrow-right-exit.tsx` | Breaking out: the opening slides shut on the arrow, it crouches and smashes out past the wall, bits fly and the box is knocked back | ✅ done |
| 1749 | `square-arrow-up` | `square-arrow-up.tsx` | Direction sign lights up solid and white arrows stream through it the way it points | ✅ done |
| 1750 | `square-arrow-up-enter` | `square-arrow-up-enter.tsx` | Come in: the arrow is drawn out, darts in through the opening, the doors slide shut and the box lights up solid around a white arrow | ✅ done |
| 1751 | `square-arrow-up-exit` | `square-arrow-up-exit.tsx` | Breaking out: the opening slides shut on the arrow, it crouches and smashes out past the wall, bits fly and the box is knocked back | ✅ done |
| 1752 | `square-arrow-up-left` | `square-arrow-up-left.tsx` | Direction sign lights up solid and white arrows stream through it the way it points | ✅ done |
| 1753 | `square-arrow-up-left-enter` | `square-arrow-up-left-enter.tsx` | Come in: the arrow is drawn out, darts in through the opening, the doors slide shut and the box lights up solid around a white arrow | ✅ done |
| 1754 | `square-arrow-up-left-exit` | `square-arrow-up-left-exit.tsx` | Breaking out: the opening slides shut on the arrow, it crouches and smashes out past the wall, bits fly and the box is knocked back | ✅ done |
| 1755 | `square-arrow-up-right` | `square-arrow-up-right.tsx` | Direction sign lights up solid and white arrows stream through it the way it points | ✅ done |
| 1756 | `square-arrow-up-right-enter` | `square-arrow-up-right-enter.tsx` | Come in: the arrow is drawn out, darts in through the opening, the doors slide shut and the box lights up solid around a white arrow | ✅ done |
| 1757 | `square-arrow-up-right-exit` | `square-arrow-up-right-exit.tsx` | Breaking out: the opening slides shut on the arrow, it crouches and smashes out past the wall, bits fly and the box is knocked back | ✅ done |
| 1785 | `square-dashed-top-solid` | `square-dashed-top-solid.tsx` | Snake: the solid line runs round the box swallowing the dashes until the outline is whole, then its tail follows and lets them out again | ✅ done |
| 1787 | `square-dashed-x-corner` | `square-dashed-x-corner.tsx` | The dashes stretch until they join into one whole box, then the X strikes across its corner and the outline breaks back into dashes. | ✅ done |
| 1788 | `square-dimensions` | `square-dimensions.tsx` | Callipers: the brackets close to a tiny square, shoot out into the walls and the reading comes up, 18 (its real width), then they draw back in | ✅ done |
| 1829 | `square-padding` | `square-padding.tsx` | Solid content grows until it pushes all four padding bars against the walls, then the bars drive back to their marks and press the content in. | ✅ done |
| 1830 | `square-padding-bottom` | `square-padding-bottom.tsx` | Solid content grows down until it pushes the bottom padding bar against the wall, then the bar drives back to its mark and presses the content in. | ✅ done |
| 1831 | `square-padding-horizontal` | `square-padding-horizontal.tsx` | Solid content grows until it pushes the left and right padding bars against the walls, then the bars drive back to their marks and press the content in. | ✅ done |
| 1832 | `square-padding-left` | `square-padding-left.tsx` | Solid content grows to the left until it pushes the padding bar against the wall, then the bar drives back to its mark and presses the content in. | ✅ done |
| 1833 | `square-padding-right` | `square-padding-right.tsx` | Solid content grows to the right until it pushes the padding bar against the wall, then the bar drives back to its mark and presses the content in. | ✅ done |
| 1834 | `square-padding-top` | `square-padding-top.tsx` | Solid content grows up until it pushes the top padding bar against the wall, then the bar drives back to its mark and presses the content in. | ✅ done |
| 1835 | `square-padding-vertical` | `square-padding-vertical.tsx` | Solid content grows until it pushes the top and bottom padding bars against the walls, then the bars drive back to their marks and press the content in. | ✅ done |
| 1846 | `square-round-corner` | `square-round-corner.tsx` | A handle pushes the curve out to a sharp corner, then is pulled back in, swelling into a ball the corner bends round until it is fully round | ✅ done |
| 1851 | `square-square` | `square-square.tsx` | Boxes in boxes: the little box turns solid and grows into the big one, which opens from the middle with another little box coming up inside | ✅ done |
| 1852 | `square-stack` | `square-stack.tsx` | Paste, paste: the pile is undone to one square, it turns solid and leaps to the second and third places, leaving outlines behind | ✅ done |
| 2018 | `tree-deciduous` | `tree-deciduous.tsx` | A year: full crown, leaves drop to the ground, bare branches, buds burst back into leaf | ✅ done |
| 2019 | `tree-palm` | `tree-palm.tsx` | How palms travel: a coconut swells up under the fronds, comes loose and drops half into the sand with a thump that jolts the tree, and out of it a little new palm sprouts, before the sand takes it back | ✅ done |
| 2020 | `tree-pine` | `tree-pine.tsx` | The bottom tier folds in until the tree is small, with two tiers, and then it shoots up to its full height as the bottom tier spreads out under it. | ✅ done |
| 2021 | `trees` | `trees.tsx` | Night falls on the wood; a pair of eyes opens in each tree, they glance at each other, blink and shut | ✅ done |
| 2108 | `volleyball` | `volleyball.tsx` | the ball is set up high, a little player leaps, smashes it over the net, it slams into the floor and bounces back to you | ✅ done |
| 2114 | `vote` | `vote.tsx` | the ballot drops through the slot, three bars race up out of it and the winner gets a star, then a blank ballot comes up and is ticked | ✅ done |
| 2118 | `wallpaper` | `wallpaper.tsx` | a roll of paper is rolled down the screen and pastes hearts over the picture, then rolls back up | ✅ done |
| 2124 | `watch` | `watch.tsx` | the hands run round, the display comes on black with a white heart that beats three times and buzzes, then back to the time | ✅ done |
| 2130 | `waypoints` | `waypoints.tsx` | the route breaks into dots and a navigation arrow drives it leg by leg, turning each waypoint solid and drawing the line behind it | ✅ done |
| 2131 | `webcam` | `webcam.tsx` | The lens opens wide and turns solid, a white record light in the middle of it blinks twice, and the lens closes again. | ✅ done |
| 2132 | `webcam-off` | `webcam-off.tsx` | The slash pulls back and the lens opens solid with a white record light; then the slash strikes through it and it goes out at once. | ✅ done |
| 2133 | `webhook` | `webhook.tsx` | the first node lights up and its call races along the hooks, lighting up the next and the next, until it is back | ✅ done |
| 2134 | `webhook-off` | `webhook-off.tsx` | the slash pulls out, the call runs as on webhook and the slash strikes before it reaches the third node | ✅ done |
| 2135 | `weight` | `weight.tsx` | The weight is loaded in three steps and drops a little under each one until it is solid, then the ink sinks out and it rises back. | ✅ done |
| 2136 | `weight-tilde` | `weight-tilde.tsx` | The weight fills up solid from the bottom while its tilde runs through it in white like a wave, then the ink sinks away. | ✅ done |
| 2139 | `whistle` | `whistle.tsx` | breath fills it solid, the white pea whirls round and two blasts shoot out of the slot, then it empties | ✅ done |
| 2140 | `whole-word` | `whole-word.tsx` | The bracket closes up under the first letter, moves to the second, and then opens out under the whole word. | ✅ done |

Improved in this batch (their rows above are updated): `circle-dashed`, `circle-dollar-sign`, `circle-dot-dashed`, `circle-ellipsis`, `circle-euro`, `circle-fading-arrow-up`, `circle-fading-check`, `circle-fading-plus`, `circle-gauge`, `circle-minus`, `circle-off`, `circle-pile`, `circle-plus`, `circle-pound-sterling`, `circle-speed-lines`, `circle-star`, `circle-user`, `circle-user-round`, `clock`, `clock-arrow-down`, `clock-arrow-left`, `clock-arrow-right`, `clock-arrow-up`, `clock-check`, `clock-exclamation-point`, `clock-fading`, `clock-plus`, `cloud-check`, `cloud-off`, `trash-off`, `castle`, `chart-column`, `chart-column-increasing`, `chart-column-decreasing`, `gallery-horizontal`, `gallery-horizontal-end`, `gallery-thumbnails`, `gallery-vertical`, `gallery-vertical-end`, `git-commit-horizontal`, `git-commit-vertical`, `git-merge`, `globe`, `globe-check`, `globe-clock`, `globe-code`, `globe-plus`, `globe-x`, `hand`, `hand-coins`, `hand-heart`, `hand-helping`, `rows-2`, `rows-3`, `rows-4`, `cloud-download`, `cloud-snow`, `cloud-sync`, `cloud-upload`, `club`, `code`, `code-xml`, `cog`, `columns-2`, `columns-3`, `columns-3-cog`, `columns-4`, `compass`, `computer`, `concierge-bell`, `container`, `contrast`, `cooking-pot`, `copy`, `door-stairwell`, `file`, `chart-no-axes-column`, `chart-no-axes-column-increasing`, `chart-no-axes-column-decreasing`, `clock-1`, `clock-2`, `clock-3`, `clock-4`, `clock-5`, `clock-6`, `clock-7`, `clock-8`, `clock-9`, `clock-10`, `clock-11`, `clock-12`, `square-arrow-down`, `square-arrow-down-enter`, `square-arrow-down-exit`, `square-arrow-down-left`, `square-arrow-down-left-enter`, `square-arrow-down-left-exit`, `square-arrow-down-right`, `square-arrow-down-right-enter`, `square-arrow-down-right-exit`, `square-arrow-left`, `square-arrow-left-enter`, `square-arrow-left-exit`.

## Batch 41 — by family (wave 9) (2006 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 313 | `calendar-cog` | `calendar-cog.tsx` | The cog clicks round notch by notch and the date rolls 1, 2, 3 with it, then the page is turned up over the rings | ✅ done |
| 314 | `calendar-days` | `calendar-days.tsx` | Each day is marked off as a fat dot until the month is full, then the page is turned with all of them to a new month | ✅ done |
| 315 | `calendar-fold` | `calendar-fold.tsx` | The corner is picked up and the page peels back to its header, showing a solid next page with a white star, then flops down | ✅ done |
| 316 | `calendar-heart` | `calendar-heart.tsx` | The page is turned, the solid heart beats twice and each beat spreads ink over the page, then it flows back into the heart | ✅ done |
| 317 | `calendar-minus` | `calendar-minus.tsx` | The page is turned to one with two plans on it and the minus knocks them off one after the other | ✅ done |
| 318 | `calendar-minus-2` | `calendar-minus-2.tsx` | Page turned and inked, the minus is cut in white, runs from side to side and pushes the two ink halves off the page | ✅ done |
| 320 | `calendar-plus` | `calendar-plus.tsx` | The plus is pressed twice, each press shoots a plan across the page, then the booked page is turned to a free one | ✅ done |
| 321 | `calendar-plus-2` | `calendar-plus-2.tsx` | Page turned, the plus is pressed and grows until it fills the page with ink around a white plus, then the ink runs out | ✅ done |
| 326 | `calendar-x-2` | `calendar-x-2.tsx` | Page turned and inked, each flicked stroke of the X slashes the whole page corner to corner, and the cuts open until it is gone | ✅ done |
| 327 | `calendars` | `calendars.tsx` | The front calendar drops back onto the other, the single one turns its page, then a second one is dealt out, inks and clears | ✅ done |
| 782 | `file-music` | `file-music.tsx` | the quaver's flag swings up into a beam, a second note drops off its end, heads solid, and the pair hops to the beat three times | ✅ done |
| 783 | `file-output` | `file-output.tsx` | the arrow is folded into a paper plane, pulled back and thrown out through the gap in the wall; the next arrow comes up (intentional overflow) | ✅ done |
| 784 | `file-pen` | `file-pen.tsx` | The pen writes one bold line across the page, swinging over from the wrist, and goes back to its corner as the line runs off. | ✅ done |
| 785 | `file-pen-line` | `file-pen-line.tsx` | the pen writes a signature starting from the short line, steps aside to show it, and the ink runs back to the stub | ✅ done |
| 786 | `file-play` | `file-play.tsx` | The play button is pressed and turns solid, a progress bar runs across the foot of the page to its end, and then both clear. | ✅ done |
| 787 | `file-plus` | `file-plus.tsx` | "+1": the plus makes room, a bold 1 pops up, and with a push it counts up to 2 (counterpart of file-minus) | ✅ done |
| 788 | `file-plus-corner` | `file-plus-corner.tsx` | as file-plus: the plus comes in from the corner, +1, +2, and goes back | ✅ done |
| 789 | `file-question-mark` | `file-question-mark.tsx` | The hook of the question mark reels down into its dot and springs back out larger in one sweep before it settles. | ✅ done |
| 790 | `file-scan` | `file-scan.tsx` | the scanner beam runs down the whole page and burns a solid little copy into the brackets, which snap shut; the beam runs back and wipes it | ✅ done |
| 791 | `file-search` | `file-search.tsx` | The magnifying glass sweeps over the page, top left, across and down to the bottom, and back in the middle it lights up solid. | ✅ done |
| 792 | `file-search-corner` | `file-search-corner.tsx` | The magnifying glass leaves its corner, sweeps over the page from top to bottom while the page closes up behind it, and back in its place it lights up solid. | ✅ done |
| 793 | `file-signal` | `file-signal.tsx` | the waves die away, the dot drops and is the first bar, the others shoot up to full bars; then it is on the air again | ✅ done |
| 794 | `file-sliders` | `file-sliders.tsx` | the dimmer: the top knob drags darkness over the page (controls white), the bottom knob drags it out again | ✅ done |
| 795 | `file-spreadsheet` | `file-spreadsheet.tsx` | autosum: the selection is dragged over the four cells in a solid block, which snaps into a big bold sigma | ✅ done |
| 796 | `file-stack` | `file-stack.tsx` | the solid front page gathers the stack into one page, then is dealt back out, leaving a page at each step | ✅ done |
| 797 | `file-symlink` | `file-symlink.tsx` | a solid little file pops up at the arrow's point; the arrow taps it and it opens to fill the page, arrow white on it | ✅ done |
| 798 | `file-terminal` | `file-terminal.tsx` | three keys are typed at the prompt, enter, and the machine answers OK in big letters; the prompt comes back | ✅ done |
| 799 | `file-text` | `file-text.tsx` | the text is scrolled with a flick, a solid picture comes by and is looked at, another flick brings the next page of text | ✅ done |
| 800 | `file-text-sparkles` | `file-text-sparkles.tsx` | the sparkle swallows the text line by line, shines huge in the middle of the page, goes back and the text is written afresh | ✅ done |
| 801 | `file-type` | `file-type.tsx` | the T tries on typefaces: fat slab serif, handwriting, hollow outline | ✅ done |
| 802 | `file-type-corner` | `file-type-corner.tsx` | as file-type, in its corner | ✅ done |
| 803 | `file-up` | `file-up.tsx` | The arrow crouches and pushes up, and ink rises behind it from the foot of the page to the top until it is full, then goes out through the top. | ✅ done |
| 804 | `file-user` | `file-user.tsx` | The person drops out of the foot of the page, then comes back up onto it, head first with the shoulders just behind. | ✅ done |
| 805 | `file-video-camera` | `file-video-camera.tsx` | the camera goes solid and film runs up out of it over the page, frame after frame, then is wound back in | ✅ done |
| 806 | `file-volume` | `file-volume.tsx` | With each of two beats the speaker thumps solid and pushes two waves out across the page, then it is turned down again. | ✅ done |
| 807 | `file-x` | `file-x.tsx` | the X is slammed on, the page buckles and is screwed up into a paper ball, squeezed, then smoothed out again | ✅ done |
| 808 | `file-x-corner` | `file-x-corner.tsx` | as file-x, the X lunges out of its corner and the page is screwed up beside it | ✅ done |
| 809 | `files` | `files.tsx` | the mouse pointer clicks the front page, then the back one, each turns solid (selected); it glides off and they are dropped (intentional overflow) | ✅ done |
| 850 | `folder-network` | `folder-network.tsx` | Two packets race in along the cable, meet in the node, go up the line and fill the whole folder, then it all runs back out | ✅ done |
| 851 | `folder-open` | `folder-open.tsx` | A page comes up out of the open folder, stays long enough to be seen, and slides back in behind the front. | ✅ done |
| 852 | `folder-open-dot` | `folder-open-dot.tsx` | The dot presses in and ink spreads from it over the whole front of the folder, leaving the dot white, then draws back into it. | ✅ done |
| 853 | `folder-output` | `folder-output.tsx` | The arrow draws back into the folder and the wall drops shut behind it; the wall lifts and the arrow shoots out through the gap with a long shaft behind it, then eases home. | ✅ done |
| 854 | `folder-pen` | `folder-pen.tsx` | The pen is lifted onto the folder, writes a bold name across its front in one stroke and goes back to its corner, and the name runs out after it. | ✅ done |
| 855 | `folder-plus` | `folder-plus.tsx` | New folder: the plus is pressed in and a solid new folder springs up from behind the first, then slips back | ✅ done |
| 856 | `folder-plus-corner` | `folder-plus-corner.tsx` | The plus lights up as a round button and a page drops into the folder with a thud, twice | ✅ done |
| 857 | `folder-root` | `folder-root.tsx` | The root dot swells solid and a bold line runs from it down to the base and out both ways round the whole folder until the ends meet at the top, then it runs out. | ✅ done |
| 858 | `folder-search` | `folder-search.tsx` | The lens grows and searches inside the closed folder, finds a star only seen through the glass, and the find pops up | ✅ done |
| 859 | `folder-search-2` | `folder-search-2.tsx` | Rummaging: the folder opens, the lens hops out and dives in, pages are flung out left and right, the folder claps shut | ✅ done |
| 860 | `folder-symlink` | `folder-symlink.tsx` | The arrow draws back along its bend and shoots forward to its target, a small solid folder that lights up at its tip, and then the target goes out. | ✅ done |
| 861 | `folder-sync` | `folder-sync.tsx` | The arrows whirl a full turn; the old page is lifted out and away and a new solid one drops in with a thud | ✅ done |
| 862 | `folder-tree` | `folder-tree.tsx` | same story, regrows sooner and is 100ms shorter (before: about 400ms of nearly empty frame) | ✅ done |
| 863 | `folder-up` | `folder-up.tsx` | The arrow crouches and pushes up, and the folder fills solid behind it from the bottom to the top. | ✅ done |
| 864 | `folder-user` | `folder-user.tsx` | The shoulders draw in and sweep out again, the person turns solid, and from them the ink spreads over the whole folder as theirs, then runs back. | ✅ done |
| 865 | `folder-users` | `folder-users.tsx` | The second person steps behind the first and out again to join them, the first turns solid, and from the pair the ink spreads over the folder, then runs back. | ✅ done |
| 866 | `folder-x` | `folder-x.tsx` | A page tries to slip in, the X slams down bold, the folder jolts and the page is spat back out, tumbling away | ✅ done |
| 867 | `folders` | `folders.tsx` | Copying files: the two folders move apart and pages fly in an arc out of the one and into the other | ✅ done |
| 911 | `git-pull-request-arrow` | `git-pull-request-arrow.tsx` | the arrow is reeled back round the corner to its commit, then shoots across the gap, strikes the base commit, knocks it back and lights it up | ✅ done |
| 912 | `git-pull-request-closed` | `git-pull-request-closed.tsx` | the X is wiped, the request line shoots almost to the base commit, then the X strikes twice, cuts it and throws it back to its stump | ✅ done |
| 913 | `git-pull-request-create` | `git-pull-request-create.tsx` | the line winds back, the plus is pressed into a solid commit with a white plus, whose line shoots across and lights up the base commit | ✅ done |
| 914 | `git-pull-request-create-arrow` | `git-pull-request-create-arrow.tsx` | same as create, with the arrow head riding the line and striking the base commit | ✅ done |
| 915 | `git-pull-request-draft` | `git-pull-request-draft.tsx` | Still a draft, sent over bit by bit: the dots climb out of the commit, go round the corner and drop into the base branch's commit one after the other, and each one fills it up a little more, until it is full; the last two dots stay where they are, since the draft is not a request yet, and the commit runs empty again. | ✅ done |
| 932 | `graph-hub` | `graph-hub.tsx` | The three lines are reeled up into the hub, which turns solid, then shoot down one after another, and each node lights up as its line plugs in. | ✅ done |
| 933 | `graph-path` | `graph-path.tsx` | a ball hops in high arcs from node to node, each gives under the landing and stays lit until the path is walked | ✅ done |
| 934 | `graph-ring` | `graph-ring.tsx` | chain reaction: the top node knocks the next one round the ring, that one knocks the last up into the top's place | ✅ done |
| 935 | `graph-star` | `graph-star.tsx` | the five nodes are reeled in along their spokes, the hub swells up solid and bursts, throwing them back out | ✅ done |
| 1015 | `house-plug` | `house-plug.tsx` | night; the plug shows white, the current fills it from the cord and the attic light flickers on; day | ✅ done |
| 1016 | `house-plus` | `house-plus.tsx` | night; the plus clicks round and a chimney pops out of the roof, clicks again and the attic lights up and smoke puffs out; day | ✅ done |
| 1017 | `house-plus-center` | `house-plus-center.tsx` | night; the panes light up one by one round the plus, which is the window's glazing bars; day | ✅ done |
| 1018 | `house-wifi` | `house-wifi.tsx` | night; the router sends out dot, wave, big wave in white, and the attic light goes on; day | ✅ done |
| 1019 | `houses` | `houses.tsx` | night over both houses, the two attic lamps wink at each other across the gap, twice; day | ✅ done |
| 1065 | `landmark` | `landmark.tsx` | floodlit: night comes down over the temple and the columns are lit white one after another from the floor up; day | ✅ done |
| 1160 | `list-music` | `list-music.tsx` | The note hops on the beat with a solid head, and each beat the next row down turns into a running sound wave | ✅ done |
| 1161 | `list-ordered` | `list-ordered.tsx` | The rows draw aside, 1 and 2 change places, that is wrong so they change back, and each row fires out again | ✅ done |
| 1162 | `list-plus` | `list-plus.tsx` | The plus swallows the middle row and the list closes up, then it whirls and shoots a fresh row out that pushes the others apart | ✅ done |
| 1163 | `list-restart` | `list-restart.tsx` | The round arrow races a turn backwards, the list is rewound bottom up and plays again from the top | ✅ done |
| 1164 | `list-sort-ascending` | `list-sort-ascending.tsx` | The rows are shuffled with the longest on top, then it sinks place by place past the shorter ones and lands at the bottom | ✅ done |
| 1165 | `list-sort-descending` | `list-sort-descending.tsx` | Mirror of ascending: the longest climbs place by place from the bottom and knocks against the top | ✅ done |
| 1166 | `list-start` | `list-start.tsx` | The last row slides into the pipe, travels up it as a fat lump while the others drop a place, and is spat out through the arrowhead on top | ✅ done |
| 1167 | `list-todo` | `list-todo.tsx` | The box is pressed, fills and gets a white tick; its row is struck off, then the next task is written beside an empty box | ✅ done |
| 1168 | `list-tree` | `list-tree.tsx` | The root is pressed and the tree folds up into it, then trunk, branches and rows grow out again | ✅ done |
| 1169 | `list-video` | `list-video.tsx` | Play turns into pause and the top line becomes a progress bar with a knob running along it, then play comes back | ✅ done |
| 1170 | `list-x` | `list-x.tsx` | The X opens and shuts like scissors and snips the middle row away in three cuts, then a fresh row slides in | ✅ done |
| 1171 | `list-x-corner` | `list-x-corner.tsx` | The X slams the last row off the list, the two above drop a place and a fresh one shoots in at the top | ✅ done |
| 1215 | `map-pin-plus` | `map-pin-plus.tsx` | One more place: the pin is plucked up and the upright of the plus goes up with it, leaving a minus on the map; they hang there, then drop at the same moment, the pin sticks by its tip, the plus is whole, and the hit sends the ink shooting up the pin until it is solid. | ✅ done |
| 1216 | `map-pin-plus-inside` | `map-pin-plus-inside.tsx` | Add it to the map: the pin is plucked up and the upright of its plus falls over, a minus for as long as it hangs there; it drops and sticks by its tip, the hit sends the ink shooting up it until it is solid, and the upright swings up again: a big white plus. | ✅ done |
| 1217 | `map-pin-search` | `map-pin-search.tsx` | So what is there? The pin is plucked up, hangs, drops and sticks by its tip, and the hit sends the ink shooting up it until it is solid; the magnifying glass swings up into its head for a closer look, and in the round window it is somebody's house, with the light on; then it goes back to its corner and the ink runs out. The hole in the ink rides with the lens: a halo around it at first, only the glass once it sits in the head. | ✅ done |
| 1218 | `map-pin-x` | `map-pin-x.tsx` | Not here: the pin is plucked up while the X is wiped away; it drops, sticks by its tip and the hit sends the ink shooting up it until it is solid; no sooner is it black than the spot is crossed out, one stroke, two strokes, and the pin takes a knock from each of them. | ✅ done |
| 1219 | `map-pin-x-inside` | `map-pin-x-inside.tsx` | Wrong address: the pin is plucked up while the X inside is wiped away; it drops, sticks by its tip and the hit sends the ink shooting up it until it is solid; no sooner is it black than it is crossed out in white, one stroke, two strokes, and it takes a knock from each of them. | ✅ done |
| 1220 | `map-pinned` | `map-pinned.tsx` | The pin is plucked up, drops and sticks by its tip, pressing the map flat, and ink shoots up it until it is solid, then runs out. | ✅ done |
| 1221 | `map-plus` | `map-plus.tsx` | The map is folded shut along its creases, then snapped open again, and the plus springs out with the last panel. | ✅ done |
| 1251 | `message-circle-reply` | `message-circle-reply.tsx` | three dots hop while an answer is typed, then they snap into the arrow, which fires back with speed lines and knocks the bubble | ✅ done |
| 1252 | `message-circle-text` | `message-circle-text.tsx` | the text is selected line by line in solid ink, deleted, and typed again behind a running cursor | ✅ done |
| 1253 | `message-circle-x` | `message-circle-x.tsx` | the X stabs and the bubble bursts like a balloon; the X dives to the tail and a new bubble pops up with it | ✅ done |
| 1254 | `message-square` | `message-square.tsx` | says hi: pops up and spells out "Hi!", the exclamation mark landing with a thud | ✅ done |
| 1255 | `message-square-check` | `message-square-check.tsx` | sent, delivered, read: a second tick joins the first and the bubble floods solid with both in white | ✅ done |
| 1256 | `message-square-code` | `message-square-code.tsx` | A slash is struck between the brackets and drives them apart, making the full sign for code, then runs out as they close again. | ✅ done |
| 1257 | `message-square-dashed` | `message-square-dashed.tsx` | a draft is typed, the outline seals all round and turns solid ink (sent), then it breaks into a new draft | ✅ done |
| 1258 | `message-square-diff` | `message-square-diff.tsx` | plus and minus step into the margin of a real diff; the minus swallows its line, the plus writes the new one | ✅ done |
| 1259 | `message-square-dot` | `message-square-dot.tsx` | the dot swells into a solid unread badge counting 1, 2, 3, each one knocking the bubble | ✅ done |
| 1260 | `message-square-exclamation-point` | `message-square-exclamation-point.tsx` | shouts: the bubble bursts into a spiky comic balloon, then again louder in solid ink | ✅ done |
| 1261 | `message-square-heart` | `message-square-heart.tsx` | The heart is pressed like a button, springs up filled solid, beats once more and clears from its middle. | ✅ done |
| 1262 | `message-square-lock` | `message-square-lock.tsx` | the lock opens and the text can be read; it snaps shut solid and the words are secret dots | ✅ done |
| 1263 | `message-square-more` | `message-square-more.tsx` | The three dots hop one after another while the message is typed, three lines of text are written out, and they run back into the dots. | ✅ done |
| 1264 | `message-square-off` | `message-square-off.tsx` | the slash pulls out, the bubble starts to say "Hi", the slash strikes and shuts it up | ✅ done |
| 1265 | `message-square-plus` | `message-square-plus.tsx` | The plus is pressed in, the bubble moves up to make room, and a second bubble springs up beside it, then ducks away again. | ✅ done |
| 1266 | `message-square-quote` | `message-square-quote.tsx` | the marks turn over and open the quotation, words are written, a second pair closes it | ✅ done |
| 1267 | `message-square-reply` | `message-square-reply.tsx` | the other side's bubble pops up from the right with a question, then yours pops back with the arrow shot at it | ✅ done |
| 1268 | `message-square-share` | `message-square-share.tsx` | the arrow folds into a paper plane that takes off through the open corner; a new arrow shoots out | ✅ done |
| 1269 | `message-square-text` | `message-square-text.tsx` | the message comes in line by line and gets a heart reaction stuck on its corner that beats twice | ✅ done |
| 1270 | `message-square-x` | `message-square-x.tsx` | a pointer clicks the X, the bubble is sucked into it with click sparks, and a new one pops up | ✅ done |
| 1271 | `messages-circle` | `messages-circle.tsx` | The second bubble ducks away while the first one writes two lines of text, then pops back up in front with the reply. | ✅ done |
| 1272 | `messages-square` | `messages-square.tsx` | the first bubble asks "?" and the second jumps in front with a solid "!" | ✅ done |
| 1300 | `monitor-pc` | `monitor-pc.tsx` | switched on: the power button is pressed, the drives chatter, the screen opens up black and says HI in white letters | ✅ done |
| 1301 | `monitor-play` | `monitor-play.tsx` | The play button is pressed and turns solid, light runs across the screen from left to right like the bar of a video, then leaves at the right. | ✅ done |
| 1302 | `monitor-smartphone` | `monitor-smartphone.tsx` | a black picture with a white heart is swiped out of the monitor into the phone, which buzzes twice with it | ✅ done |
| 1303 | `monitor-speaker` | `monitor-speaker.tsx` | the woofer thumps on the beat, the tweeter ticks between, the equaliser bars jump on the screen in time | ✅ done |
| 1304 | `monitor-stop` | `monitor-stop.tsx` | The square winds back and spins up in the middle of the screen, halts at once, solid and square, and then opens again. | ✅ done |
| 1305 | `monitor-up` | `monitor-up.tsx` | The arrow crouches and pushes up, and light rises behind it until the whole screen is lit, then goes out through the top. | ✅ done |
| 1306 | `monitor-x` | `monitor-x.tsx` | The X is drawn back and struck across the screen in two big strokes that knock the monitor down a little, then eases back to its size. | ✅ done |
| 1347 | `network` | `network.tsx` | the server lights up, packets stream down the wire, both screens fill up block by block and show a play sign | ✅ done |
| 1574 | `route` | `route.tsx` | a car seen from above drives the whole road from start to destination, which turns into a parking sign | ✅ done |
| 1575 | `route-arrow-right` | `route-arrow-right.tsx` | the arrow is wound back along the whole route to the start, then races through both bends to the end, unrolling the road | ✅ done |
| 1576 | `route-off` | `route-off.tsx` | the slash pulls out, route's car sets off, the slash strikes right in front of it, it brakes and is stuck, trip off | ✅ done |
| 1577 | `router` | `router.tsx` | Data fills the box from left to right, then leaves through the aerial as the two waves spread out one after the other. | ✅ done |
| 1614 | `school` | `school.tsx` | the clock becomes the bell and rings with sound waves, a pupil bursts out of the door, jumps for joy twice and runs back in | ✅ done |
| 1619 | `screen-share` | `screen-share.tsx` | the arrow is drawn back like on a bow, a chart runs up to its tail, and it shoots the line out through the open corner | ✅ done |
| 1620 | `screen-share-off` | `screen-share-off.tsx` | one x stroke pulls out, the other is the arrow and does screen-share's chart; the second stroke strikes, the chart is gone, 1px blow | ✅ done |
| 1899 | `store` | `store.tsx` | The shutter comes down over the door and runs up again as the awning is let down in stripes, which are then wound up. | ✅ done |
| 2036 | `tv` | `tv.tsx` | bad reception: a face torn into jumping strips while the aerial is turned; it comes upright, the face snaps together, smiles and winks | ✅ done |
| 2037 | `tv-minimal` | `tv-minimal.tsx` | channel hopping: a line opens into a black picture, fish, heart, star, then it collapses into a line and a dot | ✅ done |
| 2038 | `tv-minimal-play` | `tv-minimal-play.tsx` | play fills and kicks, a car tears across the screen with a police car flashing behind it, the button is back and drains | ✅ done |
| 2048 | `university` | `university.tsx` | the clock and door become a graduate, the mortarboard is tossed over the roof, tumbles and lands back on the head | ✅ done |
| 2121 | `warehouse` | `warehouse.tsx` | the shutter rolls up, a truck looks out, flashes its headlights twice, the shutter comes down with a clunk | ✅ done |
| 2122 | `warehouse-waves` | `warehouse-waves.tsx` | The waves roll and the water rises solid until the walls and the door of the warehouse stand in it, and then it sinks away again. | ✅ done |
| 2155 | `workflow` | `workflow.tsx` | the first step is ticked off, the job runs down the line, pushes into the second step and it gets its tick too | ✅ done |

Improved in this batch (their rows above are updated): `hand-truck`, `handbag`, `hands-folded`, `handshake`, `heart-crack`, `heart-handshake`, `heart-minus`, `heart-off`, `heart-plus`, `heart-pulse`, `heart-x`, `hospital`, `house`, `house-arrow-left`, `house-arrow-right`, `house-cog`, `image`, `keyboard`, `keyboard-off`, `laptop`, `laptop-minimal`, `laptop-minimal-check`, `layer-arrow-down`, `layer-arrow-up`, `layers`, `layers-2`, `layers-arrow-down`, `layers-arrow-up`, `layout-arrow-down`, `layout-arrow-right`, `layout-freeform`, `layout-grid`, `letter-a`, `letter-b`, `letter-c`, `letter-d`, `letter-e`, `letter-f`, `letter-g`, `letter-h`, `letter-i`, `letter-k`, `letter-l`, `letter-m`, `letter-o`, `letter-p`, `letter-r`, `letter-t`, `letter-u`, `letter-v`, `letter-w`, `letter-x`, `letter-y`, `line-height`, `line-squiggle`, `list-check`, `list-end`.

## Batch 42 — by family (wave 10) (2177 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 413 | `chevrons-down-up-offset` | `chevrons-down-up-offset.tsx` | fold away in two columns: each chevron backs off, two text lines unroll in front of it, both drive on and press them flat | ✅ done |
| 420 | `chevrons-left-right-ellipsis` | `chevrons-left-right-ellipsis.tsx` | the chevrons squeeze the dots until they stand on end, spring apart and each dot unrolls into a line of text | ✅ done |
| 423 | `chevrons-right-left-offset` | `chevrons-right-left-offset.tsx` | fold away in two rows: each chevron backs off, two text lines run out, both drive on and squeeze them away | ✅ done |
| 650 | `database-x` | `database-x.tsx` | Deleted: the drum fills solid with data, the X lifts off and slams back, and the jolt knocks a 1 and a 0 out of the open top; the drum is empty. | ✅ done |
| 651 | `database-zap` | `database-zap.tsx` | Supercharged: the bolt shoots up out of its corner and strikes down big and solid through the open top; the drum flashes solid with light bursting round its rim, flickers, stays lit and runs down. | ✅ done |
| 656 | `diagram-flow-horizontal` | `diagram-flow-horizontal.tsx` | sorting office: the first box fires balls to the top, the bottom, then both; each box goes solid as its ball lands | ✅ done |
| 657 | `diagram-flow-vertical` | `diagram-flow-vertical.tsx` | water: the top tank fills, drains through swelling pipes, and both lower tanks fill to the brim and are let out | ✅ done |
| 658 | `diagram-sankey` | `diagram-sankey.tsx` | solid streams pour in from the left, split, join and run dry to the right | ✅ done |
| 663 | `diamond-plus` | `diamond-plus.tsx` | same topple as diamond-*; the plus hops and lands in the middle of the square, which fills up solid round it (white plus), then the ink runs back as it is heaved onto its next point | ✅ done |
| 664 | `dice-1` | `dice-1.tsx` | shared roll (four quarter rolls with changing faces, hangs on its last corner, drops on its number); number one: the pip turns into a crown | ✅ done |
| 665 | `dice-2` | `dice-2.tsx` | shared roll; the two pips become a pair of eyes over a smile and one winks | ✅ done |
| 666 | `dice-3` | `dice-3.tsx` | shared roll; the pips gather into the finger holes of a solid bowling ball that rolls once round | ✅ done |
| 667 | `dice-4` | `dice-4.tsx` | shared roll; the pips open into a lucky four-leaf clover with a stem | ✅ done |
| 668 | `dice-5` | `dice-5.tsx` | shared roll; the pips rush together and burst out as a solid five-pointed star | ✅ done |
| 669 | `dice-6` | `dice-6.tsx` | shared roll; jackpot: the die goes black and its white lights chase round, then all six flash | ✅ done |
| 670 | `dices` | `dices.tsx` | both dice tumble together in opposite directions, the back one a beat behind and really hidden by the front one, then light up solid twice with white pips | ✅ done |
| 988 | `heart` | `heart.tsx` | love rises to the brim, the heart beats lub-dub, and hearts open one inside the other (white, solid, white) until the outline is back | ✅ done |
| 1024 | `id-card-lanyard` | `id-card-lanyard.tsx` | The strap is pulled out of its slot and the photo drops out, then a new holder comes up solid into the badge and the strap clips back in. | ✅ done |
| 1144 | `link-horizontal-off` | `link-horizontal-off.tsx` | The slash pulls out and the halves close into one link, then the slash strikes through and knocks them apart. | ✅ done |
| 1145 | `link-interlocked` | `link-interlocked.tsx` | linking rings trick: two whole separate rings, clinked together, then one passes through the other with a twinkle | ✅ done |
| 1146 | `link-off` | `link-off.tsx` | The slash pulls out and the halves close into one link, then the slash strikes through and knocks them apart. | ✅ done |
| 1232 | `maximize` | `maximize.tsx` | a little video in the middle blows up to a solid full screen with its play sign, knocking the corners out to the edges | ✅ done |
| 1233 | `maximize-2` | `maximize-2.tsx` | the arrows catch a small tile, then stretch it corner to corner into a solid screen with the arrows white on it | ✅ done |
| 1278 | `mic-vocal` | `mic-vocal.tsx` | A note, then a pair, fly into the head and fill it to the top; the voice bursts out in waves on both sides and runs through the handle and out along the cable as a fat pulse | ✅ done |
| 1279 | `microchip` | `microchip.tsx` | Fat data pulses run through it row by row, left to right, back, and across again, lighting each line; then the chip floods solid and every pin fires | ✅ done |
| 1280 | `microscope` | `microscope.tsx` | The lens racks down, the round view opens over everything and a cell divides in two, then four; the view closes back to the slide | ✅ done |
| 1281 | `microwave` | `microwave.tsx` | A muffin: the light comes on behind the door, which fills up as you lean in to look; the dough rises over the rim of its paper case and puffs up big and round while the bar at the side counts down to nothing; ding ding, the oven jumps for joy, and the light goes out. | ✅ done |
| 1286 | `minimize` | `minimize.tsx` | a full-screen video is squeezed by the corners to a little tile, which drops between them to the bottom and is put away | ✅ done |
| 1287 | `minimize-2` | `minimize-2.tsx` | a full-screen tile is rammed from both corners and crushed between the arrow tips to a crumb | ✅ done |
| 1328 | `move` | `move.tsx` | The four arrowheads pull in and lock into a tight diamond, which is dragged up into the corner, and on the way back they shoot out again. | ✅ done |
| 1329 | `move-3d` | `move-3d.tsx` | All three axes are reeled in to the corner where they meet, then shoot out again one after another, up, across and in depth. | ✅ done |
| 1330 | `move-diagonal` | `move-diagonal.tsx` | The two arrowheads close in on each other and turn solid, then shoot apart to opposite corners, stretching the line between them. | ✅ done |
| 1331 | `move-diagonal-2` | `move-diagonal-2.tsx` | The two arrowheads close in on each other and turn solid, then shoot apart to opposite corners, stretching the line between them. | ✅ done |
| 1332 | `move-down` | `move-down.tsx` | The arrowhead is pulled all the way back to its tail, loading up solid, then shoots down with the shaft stretching out behind it. | ✅ done |
| 1333 | `move-down-left` | `move-down-left.tsx` | The arrowhead is pulled all the way back to its tail, loading up solid, then shoots to the lower left corner with the shaft stretching out behind it. | ✅ done |
| 1334 | `move-down-right` | `move-down-right.tsx` | The arrowhead is pulled all the way back to its tail, loading up solid, then shoots to the lower right corner with the shaft stretching out behind it. | ✅ done |
| 1335 | `move-horizontal` | `move-horizontal.tsx` | The two arrowheads close in on each other and turn solid, then shoot apart to both sides, stretching the line between them. | ✅ done |
| 1336 | `move-left` | `move-left.tsx` | The arrowhead is pulled all the way back to its tail, loading up solid, then shoots to the left with the shaft stretching out behind it. | ✅ done |
| 1337 | `move-right` | `move-right.tsx` | The arrowhead is pulled all the way back to its tail, loading up solid, then shoots to the right with the shaft stretching out behind it. | ✅ done |
| 1338 | `move-up` | `move-up.tsx` | The arrowhead is pulled all the way back to its tail, loading up solid, then shoots up with the shaft stretching out behind it. | ✅ done |
| 1339 | `move-up-left` | `move-up-left.tsx` | The arrowhead is pulled all the way back to its tail, loading up solid, then shoots to the upper left corner with the shaft stretching out behind it. | ✅ done |
| 1340 | `move-up-right` | `move-up-right.tsx` | The arrowhead is pulled all the way back to its tail, loading up solid, then shoots to the upper right corner with the shaft stretching out behind it. | ✅ done |
| 1341 | `move-vertical` | `move-vertical.tsx` | The two arrowheads close in on each other and turn solid, then shoot apart up and down, stretching the line between them. | ✅ done |
| 1346 | `nepali-rupee` | `nepali-rupee.tsx` | The sign is written again in one bold sweep, its tail sweeps round and the bar is drawn across the top, and then the ink settles to its normal weight. | ✅ done |
| 1350 | `nigerian-naira` | `nigerian-naira.tsx` | The N is written again in one bold sweep, its two bars strike through it from left to right, and then the ink settles to its normal weight. | ✅ done |
| 1352 | `notebook` | `notebook.tsx` | The elastic band is pulled out like a bowstring and let go, and slaps back onto the cover, thick for a moment. | ✅ done |
| 1353 | `notebook-dot` | `notebook-dot.tsx` | New notes piling up: the dot swells into a solid badge and counts 1, 2, 3, the notebook dipping under each one, then it is a dot again. | ✅ done |
| 1354 | `notebook-pen` | `notebook-pen.tsx` | Doodling: the pen draws a star on the cover in one line, it turns solid as the line closes, and the ink fades as the pen goes home (the pen covers part of the star while drawing). | ✅ done |
| 1355 | `notebook-tabs` | `notebook-tabs.tsx` | Leafing through the index: the four tabs are pulled out solid one after another, each with its own subject on the cover: a house, a note, a heart, a star. | ✅ done |
| 1356 | `notebook-text` | `notebook-text.tsx` | The page is wiped and a text cursor waits at the top, then three bold lines are written one after another and settle to their normal weight. | ✅ done |
| 1357 | `notepad-text` | `notepad-text.tsx` | Next page: the top sheet is ripped off along the rings from its corner and drops away with its text; the clean page under it is written on again. | ✅ done |
| 1358 | `notepad-text-dashed` | `notepad-text-dashed.tsx` | Signed off: the dashes run together until the page is whole, the lines are cleared and one big tick is flicked across it; then it is a draft again. | ✅ done |
| 1412 | `paperclip` | `paperclip.tsx` | The wire is unwound down to its inner loop and bent back into a paperclip, bold, in two firm pulls. | ✅ done |
| 1424 | `pen-tool` | `pen-tool.tsx` | The pen sets an anchor point, swings across drawing a curve with its nib, and sets the second anchor before returning to its place. | ✅ done |
| 1425 | `pencil` | `pencil.tsx` | The pencil is picked up and writes a bold line of handwriting from left to right, tipping upright as it goes, then swings home as the line runs out. | ✅ done |
| 1426 | `pencil-line` | `pencil-line.tsx` | Flipped over, its rubber end scrubs the line away; twirled back to its point it rules the line again | ✅ done |
| 1427 | `pencil-off` | `pencil-off.tsx` | The slash pulls out and the pencil starts to write a bold line, but half way the slash strikes back, the line is gone and the pencil drops to its place. | ✅ done |
| 1428 | `pencil-ruler` | `pencil-ruler.tsx` | The ruler is whole and blank; the pencil hops down its edge striking in the marks one to four, then lies back across it | ✅ done |
| 1429 | `pencil-sparkles` | `pencil-sparkles.tsx` | Sparkles go out, the pencil draws a big star in one line, it lights up solid, bursts, and the pieces fly off as the sparkles | ✅ done |
| 1430 | `pentagon` | `pentagon.tsx` | A line shoots from corner to corner and closes the hidden five-pointed star, which lights up solid, swells and twirls away | ✅ done |
| 1448 | `philippine-peso` | `philippine-peso.tsx` | The P is written again in one bold sweep, up the stem and round the bowl, and the two bars strike across it one after the other. | ✅ done |
| 1467 | `pill-bottle` | `pill-bottle.tsx` | The lid flips open, a capsule and a tablet leap out, turn over in the air and dive back in, and the lid claps shut | ✅ done |
| 1470 | `pipette` | `pipette.tsx` | The bulb is squeezed and let go, ink is sucked up the glass, a second squeeze sends it down and one fat drop swells at the tip and falls | ✅ done |
| 1479 | `playing-card` | `playing-card.tsx` | king of diamonds: the diamond turns solid and becomes the jewel of a bearded king who rises under it, winks and ducks out | ✅ done |
| 1480 | `playing-cards` | `playing-cards.tsx` | boomerang throw: the front card spins off right round behind the ace of spades that sat up to watch, and slaps down in its place | ✅ done |
| 1481 | `playing-cards-fan` | `playing-cards-fan.tsx` | cards square up into one, turn solid and sweep open into a five-card fan, then snap shut into the three | ✅ done |
| 1492 | `pound-sterling` | `pound-sterling.tsx` | The sign is written again in one bold sweep, along the base, up the stem and round the hook, and the bar strikes across it. | ✅ done |
| 1516 | `rainbow` | `rainbow.tsx` | A pot of gold pops up at the foot of the rainbow, swallows it band by band, three coins leap out, and it fires the rainbow back up | ✅ done |
| 1551 | `repeat-off` | `repeat-off.tsx` | slash pulls out and the track heals, the two arrows chase each other as in repeat, half way the slash strikes and stops them dead, knocking the track a pixel | ✅ done |
| 1565 | `rotate-3d` | `rotate-3d.tsx` | The arrow draws back, then races once round the flat orbit while the upright ring turns with it about its own axis. | ✅ done |
| 1566 | `rotate-ccw` | `rotate-ccw.tsx` | The arrow winds back and gathers its tail in, then whirls once round anticlockwise, drawing the ring behind it until it is whole again. | ✅ done |
| 1567 | `rotate-ccw-clock` | `rotate-ccw-clock.tsx` | night rises in the dial, day and night turn back with the arrow while the hands fly backwards, white in the dark | ✅ done |
| 1568 | `rotate-ccw-key` | `rotate-ccw-key.tsx` | a solid round lock closes behind the key, is turned a quarter and a click, then all round, and springs open from the middle | ✅ done |
| 1569 | `rotate-ccw-square` | `rotate-ccw-square.tsx` | a mountain photo comes up in the frame, is tipped onto its side, and the arrow turns it upright | ✅ done |
| 1570 | `rotate-cw` | `rotate-cw.tsx` | The arrow winds back and gathers its tail in, then whirls once round clockwise, drawing the ring behind it until it is whole again. | ✅ done |
| 1571 | `rotate-cw-clock` | `rotate-cw-clock.tsx` | mirror of rotate-ccw-clock: day and night and the hands race forwards | ✅ done |
| 1572 | `rotate-cw-fading-clock` | `rotate-cw-fading-clock.tsx` | as rotate-cw-clock, and the gaps in the trail close during the wind-up and crumble open again after the lap | ✅ done |
| 1573 | `rotate-cw-square` | `rotate-cw-square.tsx` | somebody pops up in the frame, is tipped onto their side, and the arrow turns them upright | ✅ done |
| 1587 | `russian-ruble` | `russian-ruble.tsx` | The letter is written again in one bold sweep, up the stem, round the bowl and across, and the short bar strikes across the stem. | ✅ done |
| 1593 | `saudi-riyal` | `saudi-riyal.tsx` | The two tall strokes are written again in bold, one after the other, and the slanted bars slash across them. | ✅ done |
| 1594 | `save` | `save.tsx` | A 1, a 0 and a 1 drop into the floppy, each filling it by a third until it is solid; it thuds, then the ink runs out | ✅ done |
| 1595 | `save-all` | `save-all.tsx` | Two bits fill the front floppy, it is slipped to the back, the empty one takes its place and is filled too | ✅ done |
| 1596 | `save-check` | `save-check.tsx` | The bits fill the floppy, then the tick flicks out and the disk takes the knock | ✅ done |
| 1597 | `save-off` | `save-off.tsx` | The healed floppy is two thirds full when the slash strikes: the ink goes out and the last 1 bounces off | ✅ done |
| 1598 | `save-pen` | `save-pen.tsx` | While the bits fill the floppy the pen signs the label with a scrawl, lifts off so it can be seen and goes back | ✅ done |
| 1599 | `save-plus` | `save-plus.tsx` | Two bits fill two thirds, then the plus is pushed like a button and calls one more in that tops it up | ✅ done |
| 1635 | `send-to-back` | `send-to-back.tsx` | The middle card turns solid, is slapped on top, pulled off the pile and pushed back in underneath, knocking the others apart | ✅ done |
| 1638 | `server` | `server.tsx` | Handling a request: the top rack runs solid, passes it down a link to the lower one, and the white lights blink back and forth on both while they work; then it runs out again. | ✅ done |
| 1639 | `server-cog` | `server-cog.tsx` | Cranked up: the turning cog drives the power along the top rack one way and the bottom rack the other way; they run solid with lights blinking, and the next turn runs it out. | ✅ done |
| 1640 | `server-crash` | `server-crash.tsx` | The racks run solid with lights blinking faster while the bolt is drawn up; it strikes, they go dead and are knocked askew with smoke rising, then are set straight. | ✅ done |
| 1641 | `server-nas` | `server-nas.tsx` | Hot swap: the middle drive is pulled up out of the box, a thick new one drops in with a thud, and the box runs solid from it outwards with white drives and a blinking light. | ✅ done |
| 1642 | `server-off` | `server-off.tsx` | Power cut: the slash pulls back, the racks heal and run solid with lights blinking; the slash strikes, everything goes dead and the power drains away. | ✅ done |
| 1643 | `server-plus` | `server-plus.tsx` | One more server: the top rack is lifted off and a new solid one drops in with a thud as the plus is pressed in, wakes the one below, and their lights blink at each other. | ✅ done |
| 1649 | `sheet` | `sheet.tsx` | a cell is picked, the selection is dragged over all six, and they drop and shoot up again as three rising bars: a chart under its title | ✅ done |
| 1683 | `shrink` | `shrink.tsx` | The four arrows back out to the corners around a solid square, then drive in together and press it down to nothing. | ✅ done |
| 1692 | `signal-zero` | `signal-zero.tsx` | A dot hops up in every place where a bar should be, none of them grows, and they go out again until the first dot is alone. | ✅ done |
| 1706 | `smartphone` | `smartphone.tsx` | The home mark is swiped up the screen as a handle, uncovering four app tiles, then slides back down over them. | ✅ done |
| 1707 | `smartphone-charging` | `smartphone-charging.tsx` | the charge rises like water, turning the bolt white, the full phone hops with a flash of the bolt, then runs down | ✅ done |
| 1708 | `smartphone-nfc` | `smartphone-nfc.tsx` | the waves draw in, a card reader comes up, the lit phone taps it, big tick, and the waves go out again | ✅ done |
| 1709 | `smartphone-user-round` | `smartphone-user-round.tsx` | The person drops out of view and comes back up in front of the phone, and a tick is drawn on its screen. | ✅ done |
| 1711 | `snowflake` | `snowflake.tsx` | Melts: the branches shrink and it runs together into one fat drop, which freezes back into a flake in a flash | ✅ done |
| 1717 | `spade` | `spade.tsx` | the ace of spades: ink as in club, then an ace is slapped down, a black card with a white spade, and the big solid spade; the ink drains | ✅ done |
| 1720 | `speaker` | `speaker.tsx` | Boom, tss, boom-boom, tss: the woofer punches out solid and blows a wave out of each side, the tweeter ticks between | ✅ done |
| 1730 | `spray-can` | `spray-can.tsx` | Two hard shakes, the cap is pressed and it sprays a solid heart that drips, which bursts back into specks of spray | ✅ done |
| 1889 | `stethoscope` | `stethoscope.tsx` | The chest piece finds a heart that beats twice; each beat runs as a thump down the tube, round the bend and up both arms to the ears | ✅ done |
| 1912 | `sun` | `sun.tsx` | The rays draw into the disc, which swells up solid, then they shoot out again one after another round the clock and the disc opens. | ✅ done |
| 1913 | `sun-dim` | `sun-dim.tsx` | The sun is a dimmer knob: turned once round, each dot its notch passes lights up into a long ray, then it is turned back down | ✅ done |
| 1914 | `sun-medium` | `sun-medium.tsx` | The rays draw into the disc, which swells up solid, then the light comes up in two steps, the four straight rays first and the four between them after, and the disc opens. | ✅ done |
| 1915 | `sun-moon` | `sun-moon.tsx` | Total eclipse: the moon fills in dark and slides over the sun, craters and all, the corona flares, and it slides off again | ✅ done |
| 1916 | `sun-snow` | `sun-snow.tsx` | Summer and winter take turns: the frost melts into a whole sun, ice shoots out into a whole snowflake, then half each | ✅ done |
| 1917 | `sunrise` | `sunrise.tsx` | The sun ducks under the horizon and comes up huge, a rooster steps up in front of it and crows, the sun climbs away and the next one rises | ✅ done |
| 1918 | `sunset` | `sunset.tsx` | The arrow pushes the sun under the horizon, a crescent moon rises with a twinkling star, then sets and the sun is back | ✅ done |
| 1921 | `swiss-franc` | `swiss-franc.tsx` | gold bars slam down one, two, and the third, stamped with the franc, drops on top and gleams | ✅ done |
| 1925 | `syringe` | `syringe.tsx` | A shot: the plunger is pulled right back and the barrel fills with ink; a good hard push, the rod in one piece all the way, and the lot squirts out of the needle in a jet | ✅ done |
| 1926 | `table` | `table.tsx` | bubble sort: rows become solid bars, the long one sinks past the short and the middling one and thuds down at the bottom | ✅ done |
| 1927 | `table-2` | `table-2.tsx` | The column head lights up, then the row head, and both run into the table and meet in the one cell they share, which stays lit as the selected one before it clears. | ✅ done |
| 1928 | `table-cells-merge` | `table-cells-merge.tsx` | the divider closes, two cells are picked and clap together into one wide solid cell that swells and goes out | ✅ done |
| 1929 | `table-cells-split` | `table-cells-split.tsx` | the middle cell is lit, the divider is hauled up out of it like a blade, chops down and the halves jump apart | ✅ done |
| 1930 | `table-columns-split` | `table-columns-split.tsx` | scissors snip down the dashed line between the halves, eating the dashes, which come back as the cut | ✅ done |
| 1931 | `table-of-contents` | `table-of-contents.tsx` | a bar picks the first chapter, then the second, is pressed and opens into the page itself, which folds back into its line | ✅ done |
| 1932 | `table-properties` | `table-properties.tsx` | the names clear away to a drawing board: three values are clicked in turn and the ring gets bigger, becomes a heart, is filled in | ✅ done |
| 1933 | `table-rows-split` | `table-rows-split.tsx` | same as table-columns-split, the scissors cut across between the rows | ✅ done |
| 1935 | `tablet` | `tablet.tsx` | a stylus draws a star in one go, which fills up, leaps and is wiped away | ✅ done |
| 1936 | `tablet-smartphone` | `tablet-smartphone.tsx` | play is pressed on the phone and the film is thrown onto the tablet, where it plays with a running bar | ✅ done |
| 1937 | `tablets` | `tablets.tsx` | one in the morning, one at night: the first tablet becomes a sun, the second a moon with a star | ✅ done |
| 1954 | `test-tube` | `test-tube.tsx` | Elephant toothpaste: dark fizzing liquid shoots up, a head of foam swells out of the mouth and runs down both sides | ✅ done |
| 1955 | `test-tube-diagonal` | `test-tube-diagonal.tsx` | A stopper is pushed in, the liquid fizzes and builds up behind it and the stopper is shot off with a spray | ✅ done |
| 1956 | `test-tubes` | `test-tubes.tsx` | The left tube's dark liquid arches over in three gulps into the right one, one level dropping while the other climbs | ✅ done |
| 1972 | `thermometer` | `thermometer.tsx` | Fever: the mercury climbs in three surges, the top bulges and throws off heat, then it all drops back into the bulb | ✅ done |
| 1973 | `thermometer-snowflake` | `thermometer-snowflake.tsx` | Thaws while the mercury climbs, then the ice shoots back out and the shivering thermometer falls a third at a time | ✅ done |
| 1974 | `thermometer-sun` | `thermometer-sun.tsx` | The solid sun beats in three pulses and each one drives the mercury up another third, then it cools off | ✅ done |
| 1999 | `tornado` | `tornado.tsx` | A little house is sucked up off the ground, whirls round the funnel in front and behind, and is flung out at the top | ✅ done |
| 2022 | `trending-down` | `trending-down.tsx` | Bold ink runs along the line, thickens the arrow as it reaches it and drives it into the bottom corner. | ✅ done |
| 2023 | `trending-up` | `trending-up.tsx` | Bold ink runs along the line, thickens the arrow as it reaches it and drives it into the top corner. | ✅ done |
| 2024 | `trending-up-down` | `trending-up-down.tsx` | Bold ink runs along the line to the fork and drives one arrow into the top corner and the other into the bottom one. | ✅ done |
| 2033 | `turkish-lira` | `turkish-lira.tsx` | its curve runs on into a full moon, eclipsed to a crescent, and the two bars burst out as the star | ✅ done |
| 2041 | `umbrella` | `umbrella.tsx` | The umbrella folds down tight against its shaft and is snapped open again, its ribs running down the canopy. | ✅ done |
| 2042 | `umbrella-off` | `umbrella-off.tsx` | The slash pulls back and the umbrella folds down and is snapped open, then the slash strikes through it and breaks it. | ✅ done |
| 2044 | `undo` | `undo.tsx` | a scribble is written while the arrow is drawn back, then the arrow leaps back and the scribble is swallowed, last stroke first | ✅ done |
| 2045 | `undo-2` | `undo-2.tsx` | the arrow is hauled back round its bend, the line spills out at the tail as a scribble, then it shoots back and reels it in | ✅ done |
| 2046 | `undo-dot` | `undo-dot.tsx` | the dot bursts into an ink blot while the arrow is drawn back, then the arrow leaps back and the ink runs together into the dot | ✅ done |
| 2105 | `virus` | `virus.tsx` | Its spots swell and split, five, then seven, as the spikes wind round; packed full, it bursts and four baby viruses shoot to the corners | ✅ done |
| 2106 | `virus-off` | `virus-off.tsx` | The healed virus multiplies the same way, and just before it bursts the slash strikes and wipes it out | ✅ done |
| 2107 | `voicemail` | `voicemail.tsx` | the reels turn out to be a cassette, which snaps in around them and records, both hubs turning | ✅ done |
| 2109 | `volume` | `volume.tsx` | A single small sound wave comes out of the speaker and dies away close to it, twice. | ✅ done |
| 2110 | `volume-1` | `volume-1.tsx` | A new sound wave comes out of the speaker and takes the place of the last one, which travels on and dies away, twice. | ✅ done |
| 2111 | `volume-2` | `volume-2.tsx` | A new sound wave comes out of the speaker and pushes the whole train of waves one place further out, twice. | ✅ done |
| 2112 | `volume-off` | `volume-off.tsx` | The slash pulls back and the speaker plays one beat, then the slash strikes across it and cuts the sound off. | ✅ done |
| 2113 | `volume-x` | `volume-x.tsx` | The cross lifts off and a wave comes out of the speaker, then the two strokes of the cross are struck through it. | ✅ done |
| 2115 | `wallet` | `wallet.tsx` | payday: three solid banknotes drop in with a thump each and stick out, then the wallet hops up and swallows them | ✅ done |
| 2116 | `wallet-cards` | `wallet-cards.tsx` | tap to pay: a solid card is pushed up out of the pocket, sends its contactless waves twice and slides back | ✅ done |
| 2117 | `wallet-minimal` | `wallet-minimal.tsx` | A solid bank card slides up out of the wallet, stands there for a beat, and drops back in with a thump that presses the clasp shut. | ✅ done |
| 2119 | `wand` | `wand.tsx` | The rays are drawn in as the wand swings back, it whips down, and a solid star bursts at the tip and throws the rays out all round. | ✅ done |
| 2120 | `wand-sparkles` | `wand-sparkles.tsx` | The sparkles are drawn into the tip of the wand as it swings back, the tip turns solid, and one flick sends them out to their places as big solid stars that settle to thin lines. | ✅ done |
| 2125 | `waves-arrow-down` | `waves-arrow-down.tsx` | The arrow dives head first into the water with a big splash, and the next one lines up | ✅ done |
| 2126 | `waves-arrow-up` | `waves-arrow-up.tsx` | The arrow drops into the sea, a sailing boat comes up and the tide lifts it to the top, then the arrow shoots back out | ✅ done |
| 2127 | `waves-horizontal` | `waves-horizontal.tsx` | A big whale surfaces between the rolling waves, blows a double spout and dives | ✅ done |
| 2128 | `waves-ladder` | `waves-ladder.tsx` | Out of the pool: a swimmer comes up between the rails, climbs one step, then another, stands there a moment, and drops back in with a splash on both sides. | ✅ done |
| 2129 | `waves-vertical` | `waves-vertical.tsx` | A hot bowl is put down under the waves and they become the steam curling off it, then it is taken away | ✅ done |
| 2141 | `wifi` | `wifi.tsx` | The three waves are drawn into the dot, which pushes them out again thick, one after another, up to full strength. | ✅ done |
| 2142 | `wifi-cog` | `wifi-cog.tsx` | the cog winds back and reels the waves in, then three hard clicks each pump a wave out | ✅ done |
| 2143 | `wifi-high` | `wifi-high.tsx` | The two waves are drawn into the dot, which pushes them out again thick, while the third one only shows as dots where it is missing and goes out again. | ✅ done |
| 2144 | `wifi-lock` | `wifi-lock.tsx` | locked solid and no waves; the shackle springs open, the waves burst out, and it snaps shut | ✅ done |
| 2145 | `wifi-low` | `wifi-low.tsx` | The wave is drawn into the dot, which pushes it out again thick, while the two waves beyond it only show as dots where they are missing and go out again. | ✅ done |
| 2146 | `wifi-off` | `wifi-off.tsx` | slash back, waves heal, the fan bursts out, the slash strikes through it and the ink drains from the cut | ✅ done |
| 2147 | `wifi-pen` | `wifi-pen.tsx` | the solid pen swings like a pair of compasses and draws the waves one after another | ✅ done |
| 2148 | `wifi-sync` | `wifi-sync.tsx` | the arrows whirl round as in cloud-sync while wave after wave streams outward | ✅ done |
| 2149 | `wifi-zero` | `wifi-zero.tsx` | The dot swells and sends out a dotted wave that steps out ring by ring and is gone, and the dot swells once more, alone. | ✅ done |
| 2150 | `wind` | `wind.tsx` | A gust comes in with a leaf tumbling on the front of it and whirls it round the curl into the eddy, the other gusts follow | ✅ done |
| 2151 | `wind-arrow-down` | `wind-arrow-down.tsx` | The wind dies gust by gust and a kite stalls, noses over and flutters down to the ground | ✅ done |
| 2152 | `wind-arrow-up` | `wind-arrow-up.tsx` | The gusts stream in and a kite lying on the ground swoops up to the top of the sky | ✅ done |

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
| 319 | `calendar-dot` | `calendar-dot.tsx` | a page is turned up over the rings, and as it lands the corner badge floods solid like an unread notification, then clears | ✅ done |
| 334 | `camcorder` | `camcorder.tsx` | a cassette pops up out of the slot in the top, hangs and slides back in, and the moment it is home the record light comes on, blinks off and on again while it films | ✅ done |
| 335 | `camcorder-off` | `camcorder-off.tsx` | the slash pulls back and the camcorder heals; a cassette pops up and slides in and the record light blinks on, off and on, then the slash strikes back and the light dies at once | ✅ done |
| 351 | `car-plug` | `car-plug.tsx` | the plug is pulled down out of the car and shoved home with a click, charge fills the car from the bottom in three gulps, holds, and drains away | ✅ done |
| 353 | `car-zap` | `car-zap.tsx` | the bolt is drawn up out of the car and strikes back down, the car jolts down a rigid pixel, and charge fills it round the bolt in three gulps, holds, then drains away | ✅ done |
| 523 | `circle-small-off` | `circle-small-off.tsx` | the slash pulls back and the little circle heals and lights up solid like a breakpoint; the slash strikes back through it and the light goes out along the cut | ✅ done |
| 530 | `circles-small` | `circles-small.tsx` | the pair winds back and swings half a turn round each other, the ring behind sweeping out in front, and they land in each other's places | ✅ done |
| 570 | `clock-x` | `clock-x.tsx` | the X rewinds off the corner, the hands race through a night, and as they land the X is slashed back in with two strokes that knock the clock | ✅ done |
| 717 | `duck` | `duck.tsx` | The duck's bill snaps open twice, its front lifting a little with each quack. | ✅ done |
| 727 | `egg-crack` | `egg-crack.tsx` | two knocks from inside run a zigzag crack across the egg, then a chick stands up wearing the cut-off top of the shell, blinks, and ducks back in as the cap comes down | ✅ done |
| 974 | `hammer-ball-peen` | `hammer-ball-peen.tsx` | The hammer knocks a dent out of a strip of sheet metal in two blows, with sparks at each one. | ✅ done |
| 1032 | `house-crack-ground` | `house-crack-ground.tsx` | The house stands straight on level ground, a crack shoots down through the earth, and the house tips into the hollow with a thud. | ✅ done |

## Batch 46 — a professional default for every icon, and the last 19 of Lucide 1.96.0 (2212 / 2212)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 328 | `calendar-rss` | `calendar-rss.tsx` | The feed waves are drawn into the dot and sent out again across the calendar, one after the other. | ✅ done |
| 469 | `circle-dollar-sign-off` | `circle-dollar-sign-off.tsx` | The slash pulls out, the coin closes up and its dollar sign is written again in bold, and then the slash strikes through and leaves only thin, cut lines. | ✅ done |
| 851 | `folder-box` | `folder-box.tsx` | The box is lifted with its seams drawn in, and as it is set down with a thud the seams shoot out from its front corner to the edges. | ✅ done |
| 1046 | `image-exclamation-point` | `image-exclamation-point.tsx` | The picture sinks out of its frame and the exclamation mark comes out of the corner and stands large in the middle, and then it goes back and the picture comes up again. | ✅ done |
| 1090 | `laptop-minimal-off` | `laptop-minimal-off.tsx` | The slash pulls back and the screen lights up solid; then the slash strikes through it and the light goes out from the cut to the corners. | ✅ done |
| 1091 | `laptop-minimal-x` | `laptop-minimal-x.tsx` | The laptop is shut and opened again, and an X is struck across its screen in two strokes. | ✅ done |
| 1116 | `leather` | `leather.tsx` | The hide is rolled up from the bottom and rolled out flat again, solid, and after a beat the ink sinks out of it. | ✅ done |
| 1117 | `leather-off` | `leather-off.tsx` | The slash pulls out and the hide closes up and turns solid, and then the slash strikes through it and it drops to an empty, cut outline. | ✅ done |
| 1437 | `parallelogram` | `parallelogram.tsx` | The shape stands up straight into a rectangle, holds, and is sheared back over with its sides parallel all the way. | ✅ done |
| 1654 | `search-plus` | `search-plus.tsx` | The plus turns in three clicks, and with each click another line is written into the glass; they hold for a beat and run out again. | ✅ done |
| 1679 | `shield-arrow-right-enter` | `shield-arrow-right-enter.tsx` | The arrow draws back and shoots in through the gap to the middle of the shield, the gap closes behind it, then opens again as the arrow eases back. | ✅ done |
| 1958 | `table-dictionary` | `table-dictionary.tsx` | A marker runs down the column of keys row by row, stops on the last one and shoots across to the value beside it, so the whole entry is lit before it clears. | ✅ done |
| 1967 | `tag-cog` | `tag-cog.tsx` | The cog winds back and turns in three hard clicks, each one driving the colour further across the tag until it is solid, and then the colour clears. | ✅ done |
| 2059 | `trowel` | `trowel.tsx` | The trowel digs in, a load slides onto the blade from the tip until it is solid, and with one thrust the load is thrown off again. | ✅ done |
| 2085 | `user-clock` | `user-clock.tsx` | The person's outline breaks up into dashes, and as the clock's hands sweep once round it is drawn in again, from the shoulders up and round the head | ✅ done |
| 2094 | `user-question-mark` | `user-question-mark.tsx` | The person drops out of view and the question mark takes their place at full size, then it goes back to its corner and the person comes up again | ✅ done |
| 2106 | `user-round-question-mark` | `user-round-question-mark.tsx` | The person drops out of view and the question mark takes their place at full size, then it goes back to its corner and the person comes up again | ✅ done |
| 2141 | `volcano` | `volcano.tsx` | The plumes are drawn down into the crater, three thick jets shoot out of it, and solid lava pours down over the top of the mountain and runs off. | ✅ done |
| 2155 | `wardrobe` | `wardrobe.tsx` | The two doors open wide on a shirt and a dress hanging inside, stand open for a beat and close again. | ✅ done |

Where the old story was a joke or only fitted one use, it now lives on as the icon's Playful variant in `src/icons/playful/`.
Icons that animated the CSS `d` property were rewritten too, because Safari ignores it.

Improved in this batch (their rows above are updated): `ad`, `badge`, `badge-minus`, `badge-plus`, `badge-question-mark`, `baggage-claim`, `balcony`, `ban`, `battery`, `battery-full`, `battery-low`, `battery-medium`, `bed-double`, `big-wave`, `blinds`, `book`, `book-heart`, `book-lock`, `book-open`, `book-search`, `book-user`, `box`, `brackets`, `bridge`, `briefcase-conveyor-belt`, `calendar-search`, `cctv`, `cctv-off`, `chart-column-big`, `chart-column-stacked`, `chart-line`, `chart-no-axes-gantt`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `cinema`, `circle-dashed`, `circle-dollar-sign`, `circle-dot-dashed`, `circle-euro`, `circle-person-arms-spread`, `circle-pound-sterling`, `circle-question-mark`, `circle-small`, `circle-speed-lines`, `circle-user`, `circle-user-round`, `cog`, `command`, `component`, `contact`, `contact-round`, `credit-card-minus`, `credit-card-plus`, `credit-card-x`, `crop`, `crown`, `dna`, `dna-off`, `dollar-sign`, `duck`, `eject`, `eye-closed`, `face-expressionless`, `file`, `file-clock`, `file-digit`, `file-heart`, `file-pen`, `file-play`, `file-question-mark`, `file-search`, `file-search-corner`, `file-up`, `file-user`, `file-volume`, `fire-extinguisher`, `flag`, `flag-off`, `flag-triangle-left`, `flag-triangle-right`, `focus`, `folder-clock`, `folder-key`, `folder-open`, `folder-open-dot`, `folder-output`, `folder-pen`, `folder-root`, `folder-symlink`, `folder-up`, `folder-user`, `folder-users`, `football`, `form`, `frame`, `gem`, `gift`, `globe`, `globe-x`, `goal`, `graph-hub`, `grid-3x3`, `grid-3x3-off`, `hammer-ball-peen`, `hand`, `hand-coins`, `hand-fist`, `hand-truck`, `handbag`, `hash`, `heading-1`, `heading-2`, `heading-3`, `heading-4`, `heading-5`, `heading-6`, `hexagon`, `house-crack-ground`, `id-card`, `id-card-lanyard`, `indian-rupee`, `info`, `jacket`, `kazakh-tenge`, `lasso`, `lasso-select`, `layout-arrow-down`, `layout-arrow-right`, `layout-grid`, `lens`, `letter-a`, `letter-b`, `letter-c`, `letter-d`, `letter-e`, `letter-f`, `letter-g`, `letter-h`, `letter-i`, `letter-j`, `letter-k`, `letter-l`, `letter-m`, `letter-n`, `letter-o`, `letter-p`, `letter-q`, `letter-r`, `letter-s`, `letter-spacing`, `letter-t`, `letter-u`, `letter-v`, `letter-w`, `letter-x`, `letter-y`, `letter-z`, `letters`, `life-buoy`, `line-height`, `link`, `link-broken`, `link-horizontal`, `link-horizontal-off`, `link-off`, `list-check`, `list-end`, `lock-keyhole`, `mail`, `mail-question-mark`, `mail-search`, `map`, `map-minus`, `map-pinned`, `map-plus`, `mars`, `mars-stroke`, `menu`, `merge`, `message-circle-code`, `message-circle-heart`, `message-circle-more`, `message-circle-plus`, `message-square-code`, `message-square-heart`, `message-square-more`, `message-square-plus`, `messages-circle`, `monitor`, `monitor-activity`, `monitor-check`, `monitor-cloud`, `monitor-cog`, `monitor-dot`, `monitor-off`, `monitor-pause`, `monitor-play`, `monitor-stop`, `monitor-up`, `monitor-x`, `mouse`, `mouse-off`, `mouse-pointer`, `mouth`, `mouth-off`, `move`, `move-3d`, `move-diagonal`, `move-diagonal-2`, `move-down`, `move-down-left`, `move-down-right`, `move-horizontal`, `move-left`, `move-right`, `move-up`, `move-up-left`, `move-up-right`, `move-vertical`, `nepali-rupee`, `nigerian-naira`, `non-binary`, `notebook`, `notebook-text`, `package`, `package-2`, `package-arrow-bend-up-left`, `package-check`, `package-minus`, `package-open`, `package-plus`, `package-question-mark`, `package-search`, `package-x`, `panel-bottom`, `panel-bottom-close`, `panel-bottom-dashed`, `panel-bottom-open`, `panel-left`, `panel-left-close`, `panel-left-dashed`, `panel-left-open`, `panel-left-right-dashed`, `panel-right`, `panel-right-close`, `panel-right-dashed`, `panel-right-open`, `panel-top`, `panel-top-bottom-dashed`, `panel-top-close`, `panel-top-dashed`, `panel-top-open`, `panels-left-bottom`, `panels-right-bottom`, `panels-top-left`, `paperclip`, `parasol`, `pen-tool`, `pencil`, `pencil-off`, `person`, `person-cycling`, `person-running`, `person-sitting`, `person-walking`, `person-walking-cane`, `person-walking-stick`, `person-wheelchair`, `persons-holding-hands`, `philippine-peso`, `pilcrow`, `pointer`, `pointer-off`, `pound-sterling`, `printer`, `qr-code`, `question-mark`, `rectangle-horizontal`, `rectangle-vertical`, `refresh-ccw`, `refresh-cw`, `refresh-cw-off`, `ribbon`, `rotate-3d`, `rotate-ccw`, `rotate-cw`, `router`, `ruler-dimension-line`, `russian-ruble`, `saudi-riyal`, `scale-3d`, `scaling`, `scan`, `scan-barcode`, `scan-box`, `scan-heart`, `scan-line`, `scan-qr-code`, `scan-search`, `scan-square`, `scan-text`, `search`, `search-code`, `search-exclamation-point`, `search-slash`, `section`, `share`, `share-2`, `shield`, `shield-question-mark`, `shield-user`, `shopping-bag`, `shopping-basket`, `shopping-cart`, `shrink`, `signal-high`, `signal-low`, `signal-medium`, `signal-zero`, `signpost-big`, `slash`, `smartphone`, `smartphone-user-round`, `solar-panel`, `speech`, `split`, `sport-shoe`, `square`, `square-dashed-x-corner`, `square-dot`, `square-function`, `square-letter-p`, `square-letter-p-off`, `square-padding`, `square-padding-bottom`, `square-padding-horizontal`, `square-padding-left`, `square-padding-right`, `square-padding-top`, `square-padding-vertical`, `square-user`, `square-user-round`, `star`, `sticky-note`, `sticky-note-check`, `sticky-note-minus`, `sticky-note-off`, `sticky-note-plus`, `sticky-note-x`, `store`, `sun`, `sun-medium`, `table-2`, `tag`, `text-search`, `thumbs-down`, `thumbs-up`, `toggle-left`, `toggle-right`, `torus`, `transgender`, `tree-pine`, `trending-down`, `trending-up`, `trending-up-down`, `triangle`, `triangle-dashed`, `triangle-exclamation-point`, `tube-lotion`, `umbrella`, `umbrella-off`, `user`, `user-check`, `user-cog`, `user-exclamation-point`, `user-key`, `user-lock`, `user-round`, `user-round-arrow-left`, `user-round-check`, `user-round-clock`, `user-round-cog`, `user-round-exclamation-point`, `user-round-key`, `user-round-x`, `user-x`, `users`, `users-round`, `vault`, `venus`, `venus-and-mars`, `view`, `volume`, `volume-1`, `volume-2`, `volume-off`, `volume-x`, `wallet-minimal`, `wand`, `wand-sparkles`, `warehouse-waves`, `webcam`, `webcam-off`, `weight`, `weight-tilde`, `whole-word`, `wifi`, `wifi-high`, `wifi-low`, `wifi-zero`, `zoom-in`, `zoom-out`.

## Conventions for an animated icon file

- Animations must mean something: things that flow (air, smoke, water) travel in their real direction,
  things that ring shake, symbols get "applied" (drawn / grown / spun in) after the base object reacts.

- File name = lucide icon name (kebab-case); exports a named `<PascalName>Icon` and a default export.
- Zero dependencies besides React: the keyframes live in a `<style>` inside the SVG, scoped by a `la-<name>` class.
- Props: `size`, `animate` (force-play, used by the website cards), plus any SVG props.
- Plays once on hover (entry animation), respects `prefers-reduced-motion`.
- At rest the icon must look identical to the original Lucide icon.
