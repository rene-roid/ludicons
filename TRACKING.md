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
- [x] Deploy first version: https://ludicons.vercel.app (per-icon pages, sitemap and share image from `plugins/seo.mjs`)
- [ ] "Install" flow (copy/download the single file, or a shadcn-style registry)
- [ ] Per-icon detail view with replay button

## Batch 1 — first 5 icons (5 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 1 | `a-arrow-down` | `a-arrow-down.tsx` | the downward stroke of the arrow shrinks the A toward its baseline | ✅ done |
| 2 | `a-arrow-up` | `a-arrow-up.tsx` | the upward stroke of the arrow enlarges the A from its baseline | ✅ done |
| 3 | `a-large-small` | `a-large-small.tsx` | the larger A shrinks while the smaller A grows, then both return to their original sizes | ✅ done |
| 4 | `activity` | `activity.tsx` | a short gap sweeps left to right along the pulse | ✅ done |
| 5 | `ad` | `ad.tsx` | the letters roll upward one at a time inside the fixed advertising frame | ✅ done |

> `accessibility` is a lucide alias of `person-standing`, so it isn't in the canonical list; the batch follows the
> canonical alphabetical order instead.

## Batch 2 — next 10 icons (15 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 6 | `air-vent` | `air-vent.tsx` | air leaves the vent, flows down and curls out; vent hums; second puff follows | ✅ done |
| 7 | `airplay` | `airplay.tsx` | the device crouches and fires its stream up into the screen, which catches it with a pulse; it drops back and squashes | ✅ done |
| 8 | `alarm-clock` | `alarm-clock.tsx` | rings: clock rattles, bells get hammered, hands spin a full turn | ✅ done |
| 9 | `alarm-clock-check` | `alarm-clock-check.tsx` | the alarm rattles, then the check pulls back and ticks into place | ✅ done |
| 10 | `alarm-clock-minus` | `alarm-clock-minus.tsx` | the alarm rattles, then the minus contracts and springs back | ✅ done |
| 11 | `alarm-clock-off` | `alarm-clock-off.tsx` | the slash retracts and strikes through again as the ringing stops | ✅ done |
| 12 | `alarm-clock-plus` | `alarm-clock-plus.tsx` | the alarm rattles, then the plus twists and rebounds | ✅ done |
| 13 | `alarm-smoke` | `alarm-smoke.tsx` | smoke rises from below into the detector, then its light flashes | ✅ done |
| 14 | `align-center-horizontal` | `align-center-horizontal.tsx` | buoys: boxes are pushed off the line and ease back | ✅ done |
| 15 | `align-center-vertical` | `align-center-vertical.tsx` | buoys, sideways | ✅ done |

## Batch 3 — next 5 icons (20 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 16 | `align-end-horizontal` | `align-end-horizontal.tsx` | one box pulls away and snaps back against the guide, nudging the other box | ✅ done |
| 17 | `align-end-vertical` | `align-end-vertical.tsx` | one box pulls away and snaps back against the guide, nudging the other box | ✅ done |
| 18 | `align-horizontal-distribute-center` | `align-horizontal-distribute-center.tsx` | springs: each box hangs between its two sticks, which stretch and compress as it is pushed once and eases back (opposite phase) | ✅ done |
| 19 | `align-horizontal-distribute-end` | `align-horizontal-distribute-end.tsx` | elevators: one box rides its rail up and back, then the other rides down | ✅ done |
| 20 | `align-horizontal-distribute-start` | `align-horizontal-distribute-start.tsx` | wave: boxes undulate along their rails, the second following the first | ✅ done |

## Batch 4 — up to `apple` (53 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 21 | `align-horizontal-justify-center` | `align-horizontal-justify-center.tsx` | seesaw: one box rises as the other sinks, tilting over the centre line | ✅ done |
| 22 | `align-horizontal-justify-end` | `align-horizontal-justify-end.tsx` | Newton's cradle: the left box knocks the right one into the wall, which shudders | ✅ done |
| 23 | `align-horizontal-justify-start` | `align-horizontal-justify-start.tsx` | Newton's cradle toward the left wall | ✅ done |
| 24 | `align-horizontal-space-around` | `align-horizontal-space-around.tsx` | ping-pong: the box bounces between the rails, each rail jolts on the hit | ✅ done |
| 25 | `align-horizontal-space-between` | `align-horizontal-space-between.tsx` | the boxes draw together, then slide apart against the guides | ✅ done |
| 26 | `align-start-horizontal` | `align-start-horizontal.tsx` | one box pulls away and snaps back against the guide, nudging the other box | ✅ done |
| 27 | `align-start-vertical` | `align-start-vertical.tsx` | one box pulls away and snaps back against the guide, nudging the other box | ✅ done |
| 28 | `align-vertical-distribute-center` | `align-vertical-distribute-center.tsx` | springs: each box hangs between two springs to the walls and oscillates; one compresses while the other stretches | ✅ done |
| 29 | `align-vertical-distribute-end` | `align-vertical-distribute-end.tsx` | elevators: one box rides its rail and back, then the other | ✅ done |
| 30 | `align-vertical-distribute-start` | `align-vertical-distribute-start.tsx` | wave: boxes undulate along their rails, the second following the first | ✅ done |
| 31 | `align-vertical-justify-center` | `align-vertical-justify-center.tsx` | seesaw over the centre line | ✅ done |
| 32 | `align-vertical-justify-end` | `align-vertical-justify-end.tsx` | Newton's cradle down into the floor | ✅ done |
| 33 | `align-vertical-justify-start` | `align-vertical-justify-start.tsx` | Newton's cradle up into the ceiling | ✅ done |
| 34 | `align-vertical-space-around` | `align-vertical-space-around.tsx` | ping-pong between the rails | ✅ done |
| 35 | `align-vertical-space-between` | `align-vertical-space-between.tsx` | the boxes draw together, then slide apart against the guides | ✅ done |
| 36 | `ambulance` | `ambulance.tsx` | the front and rear wheels ride over a bump in sequence, rocking the body as the cross flashes | ✅ done |
| 37 | `ampersand` | `ampersand.tsx` | the stroke unwinds and writes itself back, followed by the crossbar | ✅ done |
| 38 | `ampersands` | `ampersands.tsx` | the two strokes unwind and rewrite in sequence | ✅ done |
| 39 | `amphora` | `amphora.tsx` | squeezed from both sides; the lid pops straight up and tumbles, two puffs of air escape from the mouth, the lid drops back on | ✅ done |
| 40 | `anchor` | `anchor.tsx` | hangs from its ring and sways like it is on a chain | ✅ done |
| 41 | `angle` | `angle.tsx` | the upright folds toward the baseline and swings back, sweeping the arc with it | ✅ done |
| 42 | `antenna` | `antenna.tsx` | a signal travels across the aerial, turning each rod briefly about the boom | ✅ done |
| 43 | `anvil` | `anvil.tsx` | in use: a hammer appears, strikes the face twice with sparks flying, the anvil dips and rings, the base thuds | ✅ done |
| 44 | `aperture` | `aperture.tsx` | a photo is taken: the iris opens a touch, snaps shut with a swirl as the camera kicks back and the flash glints, then springs back open | ✅ done |
| 45 | `app-window` | `app-window.tsx` | the window minimises toward the bottom and reopens as the toolbar dividers draw back in | ✅ done |
| 46 | `app-window-mac` | `app-window-mac.tsx` | the three window controls pulse in sequence | ✅ done |
| 47 | `app-window-mac-minus` | `app-window-mac-minus.tsx` | the minus contracts and the window minimises toward it, then springs back | ✅ done |
| 48 | `app-window-mac-plus` | `app-window-mac-plus.tsx` | the plus twists and springs open, then the window expands | ✅ done |
| 49 | `app-window-mac-x` | `app-window-mac-x.tsx` | the two strokes of the X retract and redraw in sequence, then the window shakes | ✅ done |
| 50 | `app-window-minus` | `app-window-minus.tsx` | the minus contracts and the window minimises toward it, then springs back | ✅ done |
| 51 | `app-window-plus` | `app-window-plus.tsx` | the plus twists and springs open, then the window expands | ✅ done |
| 52 | `app-window-x` | `app-window-x.tsx` | the two strokes of the X retract and redraw in sequence, then the window shakes | ✅ done |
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
| 59 | `armenian-dram` | `armenian-dram.tsx` | the pen rewinds the sign and writes it again, bars struck through, then it pops like a coin landing on the counter | ✅ done |
| 60 | `arrow-big-down` | `arrow-big-down.tsx` | the arrow compresses along its shaft, pushes down and settles back | ✅ done |
| 61 | `arrow-big-down-dash` | `arrow-big-down-dash.tsx` | squashes against its dash, launches down while the dash kicks back and twangs | ✅ done |
| 62 | `arrow-big-left` | `arrow-big-left.tsx` | the arrow compresses along its shaft, pushes left and settles back | ✅ done |
| 63 | `arrow-big-left-dash` | `arrow-big-left-dash.tsx` | squashes against its dash, launches left while the dash kicks back and twangs | ✅ done |
| 64 | `arrow-big-right` | `arrow-big-right.tsx` | the arrow compresses along its shaft, pushes right and settles back | ✅ done |
| 65 | `arrow-big-right-dash` | `arrow-big-right-dash.tsx` | squashes against its dash, launches right while the dash kicks back and twangs | ✅ done |
| 66 | `arrow-big-up` | `arrow-big-up.tsx` | the arrow compresses along its shaft, pushes up and settles back | ✅ done |
| 67 | `arrow-big-up-dash` | `arrow-big-up-dash.tsx` | squashes against its dash, launches up while the dash kicks back and twangs | ✅ done |
| 68 | `arrow-down` | `arrow-down.tsx` | thwack: drawn back like a bow, flies down and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 69 | `arrow-down-0-1` | `arrow-down-0-1.tsx` | the arrow pulses down and the labels follow in sequence without changing places | ✅ done |
| 70 | `arrow-down-1-0` | `arrow-down-1-0.tsx` | the arrow pulses down and the labels follow in sequence without changing places | ✅ done |
| 71 | `arrow-down-a-z` | `arrow-down-a-z.tsx` | the arrow pulses down and the labels follow in sequence without changing places | ✅ done |
| 72 | `arrow-down-from-line` | `arrow-down-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 73 | `arrow-down-left` | `arrow-down-left.tsx` | thwack: drawn back like a bow, flies the bottom-left and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |

## Batch 6 — up to `arrow-up-down` (93 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 74 | `arrow-down-narrow-wide` | `arrow-down-narrow-wide.tsx` | tape measures: each bar is tugged and snaps back into its left end, the arrow jolts with each snap, then the bars are pulled out again top to bottom and ease into length | ✅ done |
| 75 | `arrow-down-right` | `arrow-down-right.tsx` | thwack: drawn back like a bow, flies the bottom-right and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 76 | `arrow-down-to-dot` | `arrow-down-to-dot.tsx` | spring plunger: the arrow coils up, shoots down and pokes the dot, which squashes flat and rings out ripples; the arrow recoils | ✅ done |
| 77 | `arrow-down-to-line` | `arrow-down-to-line.tsx` | trampoline: the arrow hops, drops onto the line, which sags into a V and flings it back; a smaller second landing | ✅ done |
| 78 | `arrow-down-up` | `arrow-down-up.tsx` | each arrow retracts along its shaft and shoots forward in turn | ✅ done |
| 79 | `arrow-down-wide-narrow` | `arrow-down-wide-narrow.tsx` | tape measures: the bars snap back into their left end, then are pulled out again top to bottom and ease into length | ✅ done |
| 80 | `arrow-down-z-a` | `arrow-down-z-a.tsx` | the arrow pulses down and the labels follow in sequence without changing places | ✅ done |
| 81 | `arrow-left` | `arrow-left.tsx` | thwack: drawn back like a bow, flies left and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 82 | `arrow-left-from-line` | `arrow-left-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 83 | `arrow-left-right` | `arrow-left-right.tsx` | each arrow retracts along its shaft and shoots forward in turn | ✅ done |
| 84 | `arrow-left-to-line` | `arrow-left-to-line.tsx` | trampoline: the arrow drops onto the wall, which bows into a V and flings it back; a smaller second landing | ✅ done |
| 85 | `arrow-right` | `arrow-right.tsx` | thwack: drawn back like a bow, flies right and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 86 | `arrow-right-from-line` | `arrow-right-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 87 | `arrow-right-left` | `arrow-right-left.tsx` | each arrow retracts along its shaft and shoots forward in turn | ✅ done |
| 88 | `arrow-right-to-line` | `arrow-right-to-line.tsx` | trampoline: the arrow drops onto the wall, which bows into a V and flings it back; a smaller second landing | ✅ done |
| 89 | `arrow-up` | `arrow-up.tsx` | thwack: drawn back like a bow, flies up and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 90 | `arrow-up-0-1` | `arrow-up-0-1.tsx` | the arrow pulses up and the labels follow in sequence without changing places | ✅ done |
| 91 | `arrow-up-1-0` | `arrow-up-1-0.tsx` | the arrow pulses up and the labels follow in sequence without changing places | ✅ done |
| 92 | `arrow-up-a-z` | `arrow-up-a-z.tsx` | the arrow pulses up and the labels follow in sequence without changing places | ✅ done |
| 93 | `arrow-up-down` | `arrow-up-down.tsx` | each arrow retracts along its shaft and shoots forward in turn | ✅ done |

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
| 101 | `arrow-up-z-a` | `arrow-up-z-a.tsx` | the arrow pulses up and the labels follow in sequence without changing places | ✅ done |
| 102 | `arrows-from-axis-dashed-horizontal` | `arrows-from-axis-dashed-horizontal.tsx` | lit fuse: the dashes burn down from both ends toward the centre while the arrows tremble, it blows, the arrows are blasted into the edges, squash and rebound, the fuse grows back | ✅ done |
| 103 | `arrows-from-axis-dashed-vertical` | `arrows-from-axis-dashed-vertical.tsx` | lit fuse: the dashes burn down from both ends toward the centre while the arrows tremble, it blows, the arrows are blasted into the edges, squash and rebound, the fuse grows back | ✅ done |
| 104 | `arrows-from-axis-horizontal` | `arrows-from-axis-horizontal.tsx` | like magnet poles: the arrows are forced in toward the axis, trembling, until it zaps and flings them apart; they stretch, slam into the edges and rebound | ✅ done |
| 105 | `arrows-from-axis-vertical` | `arrows-from-axis-vertical.tsx` | like magnet poles: the arrows are forced in toward the axis, trembling, until it zaps and flings them apart; they stretch, slam into the edges and rebound | ✅ done |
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
| 119 | `audio-waveform` | `audio-waveform.tsx` | a word travels down the line: a ripple runs left to right, each hump in turn ducks flat and springs back out past its height (arc and run stand-ins driven by shared custom properties, so the joints never part) | ✅ done |
| 120 | `avocado` | `avocado.tsx` | corked: squeezed, the pit squirts up and jams in the neck, the fruit is shaken hard to free it, the pit drops back into its hollow with a plop and the fruit jiggles | ✅ done |
| 121 | `award` | `award.tsx` | presented: the ribbon tails roll up under the medal as it crouches, the medal puffs up proudly, the tails drop and unroll like a banner, bounce and flutter, and a glint sweeps across the medal | ✅ done |
| 122 | `axe` | `axe.tsx` | lumberjack: heaved back slowly over the shoulder, it hacks down and bites into an unseen log, three wood chips fly off the blade and the handle judders | ✅ done |
| 123 | `axis-3d` | `axis-3d.tsx` | jack-in-the-box: the z-axis ticks are a spring pushed down into the corner, straining while the frame braces, then let go: they sproing out past their places, the frame kicks back, and they bob to rest | ✅ done |
| 124 | `azerbaijani-manat` | `azerbaijani-manat.tsx` | hand bell: the arch swings from the top of its handle while the stem-clapper hangs nearly plumb inside, so the walls knock it right then left, each with a sound curl | ✅ done |
| 125 | `baby` | `baby.tsx` | bounced on a knee: crouches, bounces up twice squashing on each landing, squeezes its eyes shut and grins wide, then rocks side to side giggling | ✅ done |
| 126 | `backpack` | `backpack.tsx` | grabbed by the loop: the heavy pack stretches as it is hoisted, dangles and swings with the front pocket sloshing a beat behind, set down with a thump and two curls of dust | ✅ done |
| 127 | `bacon` | `bacon.tsx` | the strip sizzles and buckles in the pan, springs up at an angle and lands with a final spit of grease | ✅ done |
| 128 | `badge` | `badge.tsx` | a seal stamped into wax: lifted toward you with a twist, slammed down flat, impact lines burst from the corners and it eases back to its size | ✅ done |
| 129 | `badge-cent` | `badge-cent.tsx` | the badge stamps down, then the raised currency symbol presses into the seal | ✅ done |
| 130 | `badge-check` | `badge-check.tsx` | seal stamp; the check is wiped off as the badge is lifted and, once the seal has landed, it is ticked back on from its short stroke and pops | ✅ done |
| 131 | `badge-dollar-sign` | `badge-dollar-sign.tsx` | the badge stamps down, then the raised currency symbol presses into the seal | ✅ done |
| 132 | `badge-euro` | `badge-euro.tsx` | the badge stamps down, then the raised currency symbol presses into the seal | ✅ done |
| 133 | `badge-exclamation-point` | `badge-exclamation-point.tsx` | seal stamp; the slam sets the exclamation mark off like an alarm: it rattles side to side on its dot, hard at first and dying away | ✅ done |

## Batch 9 — up to `bangladeshi-taka` (152 / 2177; `balcony` dropped for now, needs human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 134 | `badge-indian-rupee` | `badge-indian-rupee.tsx` | the badge stamps down, then the raised currency symbol presses into the seal | ✅ done |
| 135 | `badge-info` | `badge-info.tsx` | seal stamp; the "i" crouches while the badge is lifted and holds through the slam, then pops its dot up high with a stretch, catches it on the stem with a squash, and gives a smaller second hop | ✅ done |
| 136 | `badge-japanese-yen` | `badge-japanese-yen.tsx` | the badge stamps down, then the raised currency symbol presses into the seal | ✅ done |
| 137 | `badge-minus` | `badge-minus.tsx` | seal stamp; less: the minus is pulled taut while lifted, the slam squeezes it to a short stub (centred dash), it holds a beat, then snaps back out past its length and settles | ✅ done |
| 138 | `badge-percent` | `badge-percent.tsx` | seal stamp; the percent is put together: its two dots are sucked away as the badge is lifted and, once the seal has landed, pop back in one after the other, each swelling past its size and settling; the slash never moves | ✅ done |
| 139 | `badge-plus` | `badge-plus.tsx` | the seal lands and the arms of the plus contract, then spring outward | ✅ done |
| 140 | `badge-pound-sterling` | `badge-pound-sterling.tsx` | the badge stamps down, then the raised currency symbol presses into the seal | ✅ done |
| 141 | `badge-question-mark` | `badge-question-mark.tsx` | seal stamp; "huh?": the hook perks up tall while lifted, is squashed by the slam, then tilts its head slowly far over to one side and holds it there, pondering, before it snaps back upright | ✅ done |
| 142 | `badge-russian-ruble` | `badge-russian-ruble.tsx` | the badge stamps down, then the raised currency symbol presses into the seal | ✅ done |
| 143 | `badge-swiss-franc` | `badge-swiss-franc.tsx` | the badge stamps down, then the raised currency symbol presses into the seal | ✅ done |
| 144 | `badge-turkish-lira` | `badge-turkish-lira.tsx` | the badge stamps down, then the raised currency symbol presses into the seal | ✅ done |
| 145 | `badge-x` | `badge-x.tsx` | seal stamp; "no!": the X stays on, rears back with a twist as the badge is lifted, is slammed flat with it, and once the badge has set it shakes its head hard side to side (±2.4px), dying away | ✅ done |
| 146 | `baggage-claim` | `baggage-claim.tsx` | loading the trolley: the case is hoisted onto one corner, hangs a beat, and is dropped flat with a thud; it squashes, the frame sinks onto the squashed wheels and the impact rolls the trolley forward before it rocks back | ✅ done |
| 147 | `ball-wave` | `ball-wave.tsx` | beach ball: pushed under the water (a wave-shaped mask hides what is submerged) and held, let go so it shoots up spinning and splashes to both sides, drops back with a squash and bobs on the swell | ✅ done |
| 148 | `balloon` | `balloon.tsx` | pop!: over-inflated, it strains and trembles past its size, then bursts in a ring of burst lines while the string jumps, and a new one is blown back up from the knot in two breaths and settles | ✅ done |
| 149 | `ban` | `ban.tsx` | the sign lifts, tilts and stamps down with four impact marks | ✅ done |
| 150 | `banana` | `banana.tsx` | the fruit pops out of its peel, then grows back into place | ✅ done |
| 151 | `bandage` | `bandage.tsx` | putting on a plaster: peeled up by its right end and lifted off the skin toward you, lined up at a tilt, then lowered: the left end sticks first, the right end is smoothed down with a slap, and a thumb presses it down once | ✅ done |
| 152 | `bangladeshi-taka` | `bangladeshi-taka.tsx` | written by hand, like armenian-dram: the bar is rubbed out, the pen rewinds the sign halfway up its stem, writes it again down and round into the curl, strikes the bar across, then the sign pops like a coin landing | ✅ done |

## Batch 10 — up to `beaker` (169 / 2177; `banknote`, `banknote-check`, `banknote-x` dropped for now, need human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 153 | `banknote-arrow-down` | `banknote-arrow-down.tsx` | a second bill settles behind the stack as the arrow presses down | ✅ done |
| 154 | `banknote-arrow-up` | `banknote-arrow-up.tsx` | a second bill slides up from behind the stack as the arrow lifts | ✅ done |
| 155 | `barcode` | `barcode.tsx` | scanned at the checkout: a thin laser line flicks on above the stripes, sweeps quickly down past them and back up to the middle, then zips shut to a point; the stripes give one sharp jolt together as the code is read (beep) | ✅ done |
| 156 | `barrel` | `barrel.tsx` | heavy barrel: heaved slowly up onto its right rim, it teeters there, then is let go, crashes back down past upright onto its other rim and lands flat with a thud that squashes it while the loose hoops jump | ✅ done |
| 157 | `baseball` | `baseball.tsx` | playing catch: wound back and lobbed off up and to the right, it shrinks into the distance, is fired back along the same arc spinning hard on its seams and smacks into your mitt with a burst of impact lines, recoils and settles | ✅ done |
| 158 | `baseline` | `baseline.tsx` | snap to the baseline: the letter is pulled up off its line and dangles, tilting hard, while the line strains up toward it; then it is yanked back down feet first like a magnet and rides the line down as it gives, squashed flat, before both spring back | ✅ done |
| 159 | `basketball` | `basketball.tsx` | dribbled: scooped up into the hand, slapped down so it squashes flat on the floor, springs back up stretched and is slapped down again, softer, the seams rolling with each bounce, before it settles round | ✅ done |
| 160 | `bath` | `bath.tsx` | running a bath: the tap coughs and splutters, then pours one steady stream into the tub (it runs out from the top when the tap shuts off); the tub settles under the weight of the water, and big bubbles foam up over the rim, swell and pop | ✅ done |
| 161 | `battery` | `battery.tsx` | dead battery: shaken hard to squeeze out the last of its charge, a bar sputters on for a blink and dies, and the battery faints: it keels over and drops with a thud, lies there a beat, then picks itself up | ✅ done |
| 162 | `battery-charging` | `battery-charging.tsx` | discharge, then charge: the bolt drains out from the top down as the battery sinks, tired; it is plugged in (the terminal sparks) and the bolt refills from the bottom up in three pumps, the battery perking up with each, and the last one makes it jump | ✅ done |
| 163 | `battery-exclamation-point` | `battery-exclamation-point.tsx` | the battery rattles and the exclamation mark leaps through the gap, jolting the battery as it lands | ✅ done |
| 164 | `battery-full` | `battery-full.tsx` | full to the brim: the bars crouch, then two waves of charge surge through them left to right, each bar stretching up against the walls; with no room left the terminal sparks and the battery hops for joy | ✅ done |
| 165 | `battery-low` | `battery-low.tsx` | low battery warning: the last bar drains to a stub and blinks off, on, off, on, the battery flinching with each beep; then it crawls slowly back up to its level with no bounce left, and the battery sags with relief | ✅ done |
| 166 | `battery-medium` | `battery-medium.tsx` | half charged and straining: the bars heave and a third bar pushes up into the empty slot, gets halfway and sinks back; a harder heave gets it almost to the top, it shakes and drops again, and the battery sighs | ✅ done |
| 167 | `battery-plus` | `battery-plus.tsx` | power added: the plus drains away like spent charge, the terminal sparks, and it charges back up stroke by stroke, the upright rising from the bottom and the crossbar from the left, each shooting past full; the battery jumps as the plus completes | ✅ done |
| 168 | `beach-ball` | `beach-ball.tsx` | slapped: smacked from the top-left, the light ball dents flat along the blow and is shoved a little, its band is sent spinning half a turn in one decelerating sweep, and the soft vinyl jiggles back and forth before it settles round | ✅ done |
| 169 | `beaker` | `beaker.tsx` | swirled: held by the rim, the beaker swings out one way and back like a pendulum, and the liquid lags behind, sloshing up the opposite wall at each turn before it levels out | ✅ done |

## Batch 11 — up to `between-horizontal-start` (182 / 2177; `bed`, `bed-double`, `bed-single`, `belarusian-ruble`, `bell-electric`, `bell-minus`, `bell-ring` dropped for now, need human input; `balcony` and the `banknote` trio still wait)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 170 | `bean` | `bean.tsx` | jumping bean: something inside kicks it, so it jerks one way, then the other, crouches and springs clear of the ground (up past the top edge), tumbling a full turn in the air, lands with a squash and rocks to rest | ✅ done |
| 171 | `bean-off` | `bean-off.tsx` | no beans: the slash pulls back and the cuts heal; the jumping bean jerks one way, then the other, crouches and springs up, but the slash slices back down and slams it to the ground, cut again: the whole sign is held squashed under the blow, shivering, before it lets go | ✅ done |
| 172 | `beef` | `beef.tsx` | on the grill: the steak is lifted and tipped up by one end, then slapped down flat; it lands floppy and jiggles like raw meat, the bone wobbling a beat behind, while two wisps of steam draw up off the hot grill on either side and drift away | ✅ done |
| 173 | `beef-off` | `beef-off.tsx` | no meat: the slash pulls back and the cuts in the steak heal; it is hoisted high and tipped up to be slapped onto the grill, but the slash slices back down and slams it flat, cut again: the whole sign is held squashed under the blow, shivering, before it lets go. No sizzle, no steam | ✅ done |
| 174 | `beer` | `beer.tsx` | cheers: the mug is drawn far back and swung forward into a clink (impact lines shoot off the glass); the foam head carries on with the jolt, surges off the glass and slops back down with a squash while the mug rocks to rest | ✅ done |
| 175 | `beer-off` | `beer-off.tsx` | no alcohol: the slash pulls back and the cuts in the mug heal; it is swung far back for a toast, but the slash slices back down as it swings forward and stops it dead, cut again: the whole sign is held squashed under the blow, shivering, before it lets go. No clink, no foam | ✅ done |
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
| 183 | `balcony` | `balcony.tsx` | sun glint: two bold shine streaks creep onto the arched glass, ease back, then whip across the panes (clipped to the glass) | ✅ done |
| 184 | `banknote` | `banknote.tsx` | freshly minted: the medallion is lifted up off the note as the press rises, then struck back down hard; the note jolts, and the two ink dots pop on one after the other | ✅ done |
| 185 | `banknote-check` | `banknote-check.tsx` | minted like banknote, then passed as genuine: the check pulls its long stroke back to the short leg and flicks it out with a pop | ✅ done |
| 186 | `banknote-x` | `banknote-x.tsx` | the X is snatched off as the press lifts, the note is minted, then the X is stamped back on as a counterfeit and the note shudders "no" | ✅ done |
| 187 | `bed` | `bed.tsx` | making the bed, side view: the mattress is hauled up by its foot, hinged at the headboard, hangs a beat and drops with a thud; the foot leg bounces and the headboard post rattles | ✅ done |
| 188 | `bed-double` | `bed-double.tsx` | making the bed: the pillows are fluffed in place from their bottom edge (squeeze, puff, squeeze, puff) while rocking side to side, and a last firm squash thuds the frame | ✅ done |
| 189 | `bed-single` | `bed-single.tsx` | making the bed: the pillow is fluffed in place, rocking side to side, and a last firm squash thuds the frame | ✅ done |
| 190 | `belarusian-ruble` | `belarusian-ruble.tsx` | written by hand, like armenian-dram: the crossbar is rubbed out, the pen rewinds up the stem and writes the Б again (top bar, stem, bottom, bowl), strikes the crossbar across, and the sign pops like a coin landing | ✅ done |
| 191 | `bell-electric` | `bell-electric.tsx` | school bell: the button is pushed in and held, one pulse of current runs down the wire, the gong rattles hard on its mount in four strikes while the sound wave is kicked out and redrawn on each one; the button pops back up and the ringing dies | ✅ done |
| 192 | `bell-minus` | `bell-minus.tsx` | hushed: the bell is already ringing hard when the minus is jabbed into it like a button; the ringing stops dead with a shudder and the minus springs back out | ✅ done |
| 193 | `bell-ring` | `bell-ring.tsx` | rung with speed lines: both arcs are wiped back as the bell is yanked, then at each turn of the swing the arc on the side it swings toward draws back out while the other is wiped; both end drawn as the swing dies | ✅ done |
| 194 | `between-vertical-end` | `between-vertical-end.tsx` | a wedge, upright: the chevron is rammed up into the gap, prying the two columns apart; it pulls out and they clack shut | ✅ done |
| 195 | `between-vertical-start` | `between-vertical-start.tsx` | a wedge, upright and mirrored: the chevron is rammed down from the top, prying the columns apart, pulls out and they clack shut | ✅ done |
| 196 | `biceps-flexed` | `biceps-flexed.tsx` | the arm winds back and curls as the bicep swells and short lines accent the flex | ✅ done |
| 197 | `binary` | `binary.tsx` | bits shuffled like a dial: the digits wind back, orbit the centre half a turn while staying upright and shrinking in transit, overshoot and fall into their slots with a pop | ✅ done |
| 198 | `binoculars` | `binoculars.tsx` | lookout: they scan one way and the other, tilting, snap back to the middle (spotted!), jolt, and the eyepieces telescope out and see-saw as the focus is twisted in | ✅ done |
| 199 | `biohazard` | `biohazard.tsx` | hazard burst: the core swells and the three blades are blown outward along their axes with their ticks, the ring pieces a beat behind; everything is sucked back in past rest and locks with a thump | ✅ done |
| 200 | `bird` | `bird.tsx` | songbird: it crouches, hops up leaning forward with a flap (legs trailing), lands with a bob on bending legs, then lifts its head and chirps twice, the beak snapping open and the wing flicking each time | ✅ done |
| 201 | `birdhouse` | `birdhouse.tsx` | knocked on a springy pole: it leans the other way, is knocked hard over, swings back past upright once and eases to rest, the roof lagging a beat behind the walls | ✅ done |
| 202 | `bitcoin` | `bitcoin.tsx` | mined: a pickaxe swings in and strikes the coin's shoulder twice, sparks flying and the coin knocked back each time; then the fresh coin hops and lands with a glint | ✅ done |
| 203 | `blend` | `blend.tsx` | blended: the circles lean apart, are rammed together into one circle at the centre, hold, then ease apart into their places | ✅ done |
| 204 | `blender` | `blender.tsx` | blending: the button is pressed, the motor spins up and the jar hums with an even rattle on its base while the liquid churns in slow tilts and the lid gives two soft hops; then a long smooth wind-down | ✅ done |
| 205 | `blinds` | `blinds.tsx` | pulling the cord: the knob is yanked down, the slats ride up and bunch under the top rail, hold, then the cord is let go and the slats drop back one by one, each landing with a bounce, while the knob swings | ✅ done |
| 206 | `blocks` | `blocks.tsx` | building blocks: the loose block is picked up, tumbles a quarter turn in the air and drops back into its spot with a thud; the stack jolts | ✅ done |
| 207 | `bluetooth` | `bluetooth.tsx` | broadcasting: the rune recoils like a transmitter and sends a solid radio wave out of each side, twice | ✅ done |
| 208 | `bluetooth-connected` | `bluetooth-connected.tsx` | paired: the two devices slide away to the edges while the rune broadcasts, then shoot back in and lock on with a click, one after the other | ✅ done |
| 209 | `bluetooth-off` | `bluetooth-off.tsx` | turned off: the slash pulls back and the cuts heal, the rune starts to broadcast, but the slash slices back down and knocks it over; the waves vanish and it wobbles back, cut again | ✅ done |
| 210 | `bluetooth-searching` | `bluetooth-searching.tsx` | searching: the rune leans toward its signal and recoils twice like a transmitter, each pulse knocking the dot and the arc outward, with no answer | ✅ done |
| 211 | `bolt` | `bolt.tsx` | torqued: the nut is ratcheted on in two hard cranks, each winding back and snapping round with a jolt, then a final strained twist judders it tight | ✅ done |
| 212 | `bomb` | `bomb.tsx` | the fuse sparks, the bomb bursts into a star and drops back into place | ✅ done |
| 213 | `bone` | `bone.tsx` | fetch!: the bone is cocked back and hurled away along the diagonal, spinning end over end into the distance, comes back spinning and lands with a clatter, a bounce and a rock | ✅ done |

## Batch 13 — up to `book-plus` (233 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 214 | `bone-fracture` | `bone-fracture.tsx` | snap!: the two halves slide together until the break closes and the crack lines are drawn back in; the mended bone is bent into a sharp bow, strains and snaps, the halves flying apart past their places and recoiling while the crack lines shoot out | ✅ done |
| 215 | `book` | `book.tsx` | thumped down: the book is tipped up onto its bottom-right corner, hangs there a moment, and drops flat with a thud | ✅ done |
| 216 | `book-a` | `book-a.tsx` | thumped down like book; the A is rubbed out while it is lifted and, after the thud, written again in one stroke up and down with the crossbar struck across | ✅ done |
| 217 | `book-audio` | `book-audio.tsx` | audiobook: thumped down like book, then it plays: the three level bars bounce against each other (middle down while the sides jump up, then back), dying away | ✅ done |
| 218 | `book-bookmark` | `book-bookmark.tsx` | the ribbon stretches down as the book lands, then settles against the cover | ✅ done |
| 219 | `book-check` | `book-check.tsx` | read to the end: thumped down like book; the check is rubbed out while it is lifted and ticked again after the thud with a pop | ✅ done |
| 220 | `book-copy` | `book-copy.tsx` | copied: the copy behind is drawn up into the original until the two are one book, the original presses down on it (ka-chunk), and the copy is shoved back out down-left, overshooting while the original recoils | ✅ done |
| 221 | `book-dashed` | `book-dashed.tsx` | made real: the placeholder's dashes stretch forward along the outline until they join into a solid book, which drops into place with a rock, then shrink back into dashes | ✅ done |
| 222 | `book-down` | `book-down.tsx` | downloading: thumped down like book, then the arrow winds up and stabs down into it twice | ✅ done |
| 223 | `book-exclamation-point` | `book-exclamation-point.tsx` | alarm: thumped down like book, then the ! crouches and leaps up stretched and slams back down with a squash that bounces the dot | ✅ done |
| 224 | `book-headphones` | `book-headphones.tsx` | listening: thumped down like book, then the music starts and the headphones nod to the beat, tipping one way and the other with a dip on each beat while the cups thump | ✅ done |
| 225 | `book-heart` | `book-heart.tsx` | a favourite: thumped down like book, then the heart on the cover beats twice, lub-dub, and settles | ✅ done |
| 226 | `book-image` | `book-image.tsx` | pop-up picture: thumped down like book; the thud presses the picture flat, then the hill springs up past its height and the sun pops back | ✅ done |
| 227 | `book-key` | `book-key.tsx` | unlocked: thumped down like book, then the key is jiggled, turned hard with a click and turns back | ✅ done |
| 228 | `book-lock` | `book-lock.tsx` | locked: thumped down like book; the padlock hangs on as it is lifted, and the thud sets it swinging and clanking with the shackle jerking taut | ✅ done |
| 229 | `book-minus` | `book-minus.tsx` | the minus rubs out as the book lifts and redraws in one stroke after it lands | ✅ done |
| 230 | `book-open` | `book-open.tsx` | leafing through: a page lifts off the right with its edge curling up, swings over the spine and flops onto the left page, a second page right on its heels; the book bumps as each lands | ✅ done |
| 231 | `book-open-check` | `book-open-check.tsx` | finished: the last page lifts and turns over onto the left, passing under the check, the book bumps, then the check is half rubbed out and ticked again with a pop | ✅ done |
| 232 | `book-open-text` | `book-open-text.tsx` | reading on: the right page turns over with its two lines and lands them on the left ones; the new page is blank for a beat, then its lines are written in | ✅ done |
| 233 | `book-plus` | `book-plus.tsx` | a book added: thumped down like book; the plus spins away while it is lifted and spins back in after the thud | ✅ done |

## Batch 14 — up to `bot-plus` (246 / 2177; `book-up`, `book-up-2`, `book-user`, `bookmark-minus`, `bookmark-x`, `bot-message-square` and `bot-minus` dropped for now, need human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 234 | `book-search` | `book-search.tsx` | looked up: thumped down like book, then the magnifying glass slips out of its corner, slides up onto the empty cover and scans it from side to side, tilting, and slides back; while it is away the book's corner closes up whole | ✅ done |
| 235 | `book-text` | `book-text.tsx` | titled: thumped down like book; the two title lines are rubbed out while it hangs in the air and written in again right after the thud, top line first | ✅ done |
| 236 | `book-type` | `book-type.tsx` | the T lands on the cover and the book dips with the impact | ✅ done |
| 240 | `book-x` | `book-x.tsx` | crossed out: thumped down like book; the X is rubbed out while it hangs in the air, then slashed back on with two fast overlapping strokes right after the thud, the blow knocking the book back on its base | ✅ done |
| 241 | `bookmark` | `bookmark.tsx` | dropped down: the ribbon is drawn up into a short tab under its top edge, drops to full length and snaps taut, and the jolt swings its forked tail out once before it eases straight back | ✅ done |
| 242 | `bookmark-check` | `bookmark-check.tsx` | saved: dropped like bookmark, the check riding along on the ribbon; once it has dropped the check is ticked again: its long stroke pulls back to the short leg and flicks out | ✅ done |
| 244 | `bookmark-off` | `bookmark-off.tsx` | no more bookmarks: the slash pulls back and the cut ribbon heals; it is drawn up and dropped, but as its tail starts to swing out the slash slices back down, snapping it straight and dead, and the whole sign is knocked down, held a beat, and eases back | ✅ done |
| 245 | `bookmark-plus` | `bookmark-plus.tsx` | added: dropped like bookmark, the plus riding along on the ribbon; once it has dropped the plus pops, swelling big and easing back | ✅ done |
| 247 | `boom-box` | `boom-box.tsx` | the button presses in and the speaker cones pulse twice, lifting the box on each beat | ✅ done |
| 248 | `bot` | `bot.tsx` | curious robot: it leans the other way, then cocks its head to one side with a servo jerk, the bent antenna whipping after it; it blinks twice, slowly, and straightens up, the antenna lagging again | ✅ done |
| 249 | `bot-check` | `bot-check.tsx` | verified: cocks its head like bot; the check is wiped off as it leans away (the head closes up whole meanwhile) and ticked again once it has straightened | ✅ done |
| 252 | `bot-off` | `bot-off.tsx` | shut down: the slash pulls back and the cuts heal (antenna, corner, right eye); the robot leans away to cock its head, but the slash slices back down as it swings through upright and it stops dead: its eye squeezes shut and the whole sign is held squashed, shivering, before it lets go | ✅ done |
| 253 | `bot-plus` | `bot-plus.tsx` | added: cocks its head like bot; as it straightens up, the plus pops, swelling big and easing back | ✅ done |

## Batch 15 — up to `brackets` (260 / 2177; `bot-x`, `bowling` and `box-dashed` dropped for now, need human input; `book-user`, `bookmark-minus` and `bot-minus` still need human input from batch 14)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 254 | `book-up` | `book-up.tsx` | uploading: thumped down like book, then the arrow is launched twice: it crouches into the book, squashed toward its tail, and shoots up stretched (book-down mirrored) | ✅ done |
| 255 | `book-up-2` | `book-up-2.tsx` | sent up and out: thumped down like book, then the arrow is launched twice: it crouches deep into the book, squashed, and shoots up stretched, the top chevron punching out through the gap in the cover | ✅ done |
| 256 | `bookmark-x` | `bookmark-x.tsx` | unsaved: dropped like bookmark, the X riding along on the ribbon; once it has dropped the X is pressed on again like a rubber stamp (lifts toward you, tilted, slams down) and the blow knocks the bookmark down a little | ✅ done |
| 257 | `bot-message-square` | `bot-message-square.tsx` | typing a reply: cocks its head like bot and straightens; its eye slits shrink into dots, a third dot pops up between them and the three bounce in a wave, twice, like a chat typing indicator, then the eyes open again | ✅ done |
| 259 | `bottle-wine` | `bottle-wine.tsx` | pouring a glass: it tilts back, is tipped right over onto its side and an arc of wine pours from the mouth; it glugs twice (jerks further over and back), then is stood upright as the last of the stream falls away | ✅ done |
| 260 | `bow-arrow` | `bow-arrow.tsx` | archery: the arrow is drawn back along its line, pulling the string into a V while the limbs flex; it trembles at full draw, then lets fly: the arrow streaks out of the top-right corner at full size (it is allowed out of the frame), the string snaps straight and twangs (the empty bow closes at the grip), and a fresh arrow is nocked and slid in from the lower left | ✅ done |
| 261 | `bowl-chopsticks` | `bowl-chopsticks.tsx` | picking up a bite: the chopsticks clack twice, wide open to tips touching, then reach over to the heap of rice, pinch it by its side and lift it clear of the bowl, hold it a beat, set it back down and let go | ✅ done |
| 263 | `box` | `box.tsx` | heavy parcel: hoisted off the floor, tilting as it rises (a shadow on the floor under it shows the height), hangs a beat and is dropped flat: it lands hard, squashing down from its bottom corner, and dust puffs out on both sides | ✅ done |
| 265 | `boxes` | `boxes.tsx` | stacking: the top box is hoisted off the pair, tipped up in the air, and dropped back crooked: it touches down on its right corner (that box jolts) and slaps flat (the other box jolts) | ✅ done |
| 266 | `boxes-linked` | `boxes-linked.tsx` | linked: a packet pops out of the top box, runs down its wire, round the bend and across into the bottom box, which is knocked aside as it takes it in; the bottom box answers with a packet up its own link | ✅ done |
| 267 | `boxing-glove` | `boxing-glove.tsx` | haymaker: the glove draws back once for a big punch, holds it coiled a beat, then throws it right at you, landing bigger than at rest, and eases back to guard | ✅ done |
| 268 | `braces` | `braces.tsx` | snapped shut: the braces lean out, then snap shut on the middle so hard their tips clack together, hold a beat and ease back out | ✅ done |
| 269 | `braces-sigma` | `braces-sigma.tsx` | written in: the braces spread while the sigma is quickly rewound along its stroke and written again from its top bar, then they snap shut around it like braces and ease back | ✅ done |
| 270 | `brackets` | `brackets.tsx` | closed up: the brackets lean apart, then are pushed together until their arms meet and they lock into one closed box (squatting a little with the click), hold it, and ease back open | ✅ done |

## Batch 16 — up to `bubbles` (267 / 2177; `brick-wall`, `brick-wall-fire`, `brick-wall-shield` and `broccoli` dropped at the concept stage, need human input; `brain`, `brain-cog`, `bridge`, `briefcase`, `briefcase-business`, `briefcase-conveyor-belt`, `briefcase-medical`, `briefcase-plus` and `bring-to-front` dropped after review, need human input; the six icons still waiting on human input from batches 14 and 15 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 272 | `brain-circuit` | `brain-circuit.tsx` | firing: a pulse runs through the circuit one trace after another, top to bottom; each trace is sucked back into the brain and shot straight back out, its pad winking out and lighting up again with a pop as the current reaches it | ✅ done |
| 274 | `brain-off` | `brain-off.tsx` | thought cut off: the slash pulls back and the brain heals whole behind it; the whole brain holds a beat, then the slash swipes back down through it, accelerating, and cuts it again | ✅ done |
| 286 | `broom` | `broom.tsx` | sweeping: lifted and drawn back, then swept hard twice in two broad strokes, swinging from the hand at the top of the handle with the bristles dragging a beat behind | ✅ done |
| 287 | `broom-sparkles` | `broom-sparkles.tsx` | swept clean: the sparkles go out one after another before the broom can reach them, it sweeps twice like broom, then the sparkles pop back on in the same order, each swelling up from nothing and settling | ✅ done |
| 288 | `brush` | `brush.tsx` | flicked paint: the loaded brush is cocked back about its grip and flicked forward, the bristles whipping behind; a fat drop of paint flies off the bristles' tip, thrown low along the floor, and splats into a puddle that sits a beat and then shrinks away | ✅ done |
| 289 | `brush-cleaning` | `brush-cleaning.tsx` | scrubbing: pressed down onto the floor, bristles squashing, then scrubbed hard from side to side twice while the bristles stay planted and bend under the handle; let up and eased back | ✅ done |
| 290 | `bubbles` | `bubbles.tsx` | pop!: the right bubble swells and quivers, then pops into four bold burst lines that jostle the other two bubbles away, and a fresh bubble is blown up in its place from nothing | ✅ done |

## Batch 17 — up to `calendar-arrow-right` (275 / 2177; 8 of 20 shipped. Need human input: `building-complex`, `building-complex-plus` and `cable` dropped at the concept stage; `bug-stop`, `bug-x`, `bus-front`, `cake-slice`, `calendar`, `calendar-1`, `calendar-arrow-down`, `calendar-arrow-left` and `calendar-arrow-right` dropped after review. The icons still waiting on human input from batches 14–16 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 291 | `bug` | `bug.tsx` | scurrying: its feelers perk up, then the six legs paddle (each side's three legs swinging together against the other side's) for two quick strides while the body waddles; it stops and the feelers settle | ✅ done |
| 292 | `bug-off` | `bug-off.tsx` | debugging off: the slash pulls back and the bug heals whole; it starts to scurry like bug, but the slash slices back down mid-stride and it stops dead, cut again (the back right leg is gone), the blow knocking the whole sign down along the slash for a beat before it lets go | ✅ done |
| 293 | `bug-play` | `bug-play.tsx` | run the debugger: the play button is pressed in and comes back out, and the press sets the bug off scurrying like bug | ✅ done |
| 296 | `building` | `building.tsx` | lights out, lights on: every window clicks off at once and the tower stands dark for a moment, then floor by floor from the ground up the lights flicker back on like strip lights, the top floor last | ✅ done |
| 299 | `bus` | `bus.tsx` | pulling in at the stop: it sits back as it rolls in, then brakes hard: the body pitches nose-down over the front wheel while the wheels stay on the road and dust kicks back off both tyres; it holds the dip, then eases back level | ✅ done |
| 302 | `cable-car` | `cable-car.tsx` | hauled up the wire: the rope goes slack and the grip slides back down the cable a little, then it is yanked uphill; the cabin lags and swings back on its arm, swings forward as the grip stops, and rocks to a stop | ✅ done |
| 303 | `cake` | `cake.tsx` | make a wish: the three flames lean over in a breath from the left and go out one after another, a curl of smoke rising off each wick; then, like trick candles, they pop back alight in the same order | ✅ done |
| 305 | `calculator` | `calculator.tsx` | doing a sum: the readout clears into its right edge and stays blank a beat; three keys are pushed down one after another, each typing a digit in from the right; then the tall equals key is punched and the answer runs out across the readout | ✅ done |

## Batch 18 — up to `calendar-x-2` (281 / 2177; 6 of 20 shipped. Need human input: `calendar-arrow-up`, `calendar-chevrons-left`, `calendar-chevrons-right`, `calendar-cog`, `calendar-fold`, `calendar-minus`, `calendar-minus-2`, `calendar-plus` and `calendar-plus-2` dropped at the concept stage, because without a base `calendar` motion their only beat is a generic symbol pop or a dart in a corner; `calendar-check-2`, `calendar-clock`, `calendar-days`, `calendar-heart` and `calendar-x-2` dropped after review. The icons still waiting on human input from batches 14–17 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 308 | `calendar-check` | `calendar-check.tsx` | approved, stamped: the tick is lifted off the day like a rubber date stamp, tilting as it comes up toward you, held a beat, then slammed straight back down into place; the calendar is jolted down under the blow and eases back | ✅ done |
| 319 | `calendar-off` | `calendar-off.tsx` | out of use: the slash pulls back and the calendar heals whole behind it, holds a beat, then the slash swipes back down, accelerating, and each cut opens the moment the slash reaches it | ✅ done |
| 322 | `calendar-range` | `calendar-range.tsx` | picking a range: the selection snaps back to its first day, then is dragged out again in one sweep across the end of the first week and wrapped on into the next | ✅ done |
| 323 | `calendar-search` | `calendar-search.tsx` | looking for a date: the magnifying glass lifts out of its corner onto the page, scans the days from side to side, tilting, and slides home; the page's corner closes while it is away | ✅ done |
| 324 | `calendar-sync` | `calendar-sync.tsx` | syncing: the two round arrows wind back against their direction, then spin one smooth turn the way they point, drawn in a little while they whirl, and brake into place | ✅ done |
| 325 | `calendar-x` | `calendar-x.tsx` | cancelled, stamped: the X is lifted off the day and slammed back down like calendar-check's tick, jolting the calendar down | ✅ done |

## Batch 19 — up to `carets-from-axis-dashed-horizontal` (289 / 2177; 8 of 20 shipped. Need human input: `calendars`, `candy`, `candy-cane`, `candy-off`, `cannabis`, `cannabis-off`, `captions-off`, `caravan`, `car-taxi-front` and `card-sim` dropped at the concept stage (no motion specific to the object, no room in a full-frame glyph, an -off whose rows don't match the base, a pitch that repeats car's, a symbol-only roof-sign beat, a slide into an invisible slot); `car-front` dropped while building, because its windscreen is only about 1.5u tall inside the strokes, too small for wipers; `car-battery` dropped after two reviews, because no spark shape between the posts read as electricity (crown, flames, handle, lever). The icons still waiting on human input from batches 14–18 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 328 | `camera` | `camera.tsx` | say cheese: the shutter button is pressed hard and the camera dips under the finger, the shutter fires and the lens snaps shut to a pinhole, holds a beat while the camera rises back, then opens again | ✅ done |
| 329 | `camera-off` | `camera-off.tsx` | the slash pulls back to reveal the camera, then strikes through as the camera lifts and drops | ✅ done |
| 330 | `can` | `can.tsx` | opened: the peeled-back lid swings down on its hinge, faster and faster, and slaps shut on the rim; the tin jolts under it, holds a beat, and the lid is yanked back open, the tin lifting a little with the pull | ✅ done |
| 331 | `can-soda` | `can-soda.tsx` | shaken up: the can is shaken hard from side to side, four quick shakes; when it stops, fizz bursts out of the lid (allowed out of the frame), a jet straight up and then drops flung up and out, and the spray pushes the can down a little | ✅ done |
| 337 | `cap` | `cap.tsx` | tipping the cap: it is pinched by the peak and lifted clear off the head, then tipped sharply forward by its peak in a greeting, held a beat, and set back down | ✅ done |
| 338 | `captions` | `captions.tsx` | roll-up captions: the top line rolls up out of the box as the bottom line moves into its place and a new line is typed in underneath, word by word; it rolls once more, so the box ends on the lines it started with | ✅ done |
| 340 | `car` | `car.tsx` | speed bump: a road appears under the wheels and a hump in it runs in from the front; the front wheel rides up over it, tipping the car back on its rear wheel, then the rear wheel, tipping it forward, and the hump runs out behind as the road fades | ✅ done |
| 346 | `carets-from-axis-dashed-horizontal` | `carets-from-axis-dashed-horizontal.tsx` | the carets draw toward the axis, pause and shoot outward together | ✅ done |

## Batch 20 — up to `certificate` (297 / 2177; 8 of 20 shipped, and `carets-from-axis-dashed-horizontal` retimed with its siblings. Need human input: `carets-to-axis-dashed-horizontal`, `carets-to-axis-dashed-vertical`, `carets-to-axis-horizontal` and `carets-to-axis-vertical` dropped at the concept stage (clap, clamp and seal are already arrows-to-axis's, and the mirror of carets-from reads as leaving the axis); `carrot` (corner-to-corner glyph with no room to pull or swing, and a bite or snap breaks it apart); `carton` and `carton-off` (a pour leaves the frame, a shake is can-soda's, a crumple of a one-path box is jelly); `case-lower`, `case-sensitive` and `case-upper` (changing case needs a glyph morph; a hop is generic); `certificate` (stamping the seal repeats calendar-check, the ribbon can only swing ±5°); `cast` dropped after six blind reviews, because no way for the wave to reach the screen read cleanly (bridging the gap, sliding into the frame, shrinking to a dash, fading as an arc). The icons still waiting on human input from batches 14–19 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 347 | `carets-from-axis-dashed-vertical` | `carets-from-axis-dashed-vertical.tsx` | the carets draw toward the axis, pause and shoot outward together | ✅ done |
| 348 | `carets-from-axis-horizontal` | `carets-from-axis-horizontal.tsx` | the carets draw toward the axis, pause and shoot outward together | ✅ done |
| 349 | `carets-from-axis-vertical` | `carets-from-axis-vertical.tsx` | the carets draw toward the axis, pause and shoot outward together | ✅ done |
| 360 | `cassette-tape` | `cassette-tape.tsx` | fast-forward, then rewind: the tape whizzes off the left reel onto the right one, the left reel emptying down to its thin bare hub while the right pack swells to fill the window, the strip between them running right and tilting to stay on both reels; it stops at the end of the tape, then rewinds back to even reels | ✅ done |
| 362 | `castle` | `castle.tsx` | drop the portcullis: an iron grille falls out of the top of the gate arch and crashes onto the threshold, jolting the castle down; it hangs shut a beat, then is winched back up in three ratchet clicks into the arch | ✅ done |
| 363 | `cat` | `cat.tsx` | spotted something: the eyes snap all the way to the right and hold; a beat later the head turns after them, tilting into the turn, and it stares; then the eyes snap back to you and the head eases straight | ✅ done |
| 364 | `cctv` | `cctv.tsx` | on watch: the camera slowly sweeps up, then all the way down, turning on the joint where it sits on its wall arm; it stops as if it has spotted something, snaps back to stare straight at you, and its red light blinks twice | ✅ done |
| 365 | `cctv-off` | `cctv-off.tsx` | surveillance switched off: the slash pulls back and the camera heals whole; it starts to sweep like cctv, its light blinking, but as it swings back the slash strikes again: the camera stops dead, each cut opens as the slash reaches it, and the blow knocks the whole sign down rigidly for an instant | ✅ done |

## Batch 21 — up to `chart-no-axes-combined` (313 / 2177; 16 of 20 shipped. Need human input, all dropped at the concept stage: `chart-area` (one closed outline: a fill or wipe is a redraw, a stretch is a scale pulse, and moving its peaks needs a path morph, which is not cross-browser); `chart-bell-curve` (a change of spread needs a non-uniform scale that distorts the stroke, a slide is generic and ringing is a pun on the name); `chart-gantt` (rescheduling is a staggered sideways shift of floating bars, the align-distribute wave, with no dependency lines drawn to cause it); `chart-no-axes-combined` (the trend line floats about 5.6u above the bars and never touches them, so nothing links the two). The icons still waiting on human input from batches 14–20 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 368 | `chart-bar` | `chart-bar.tsx` | live data: chart-column turned on its side: the bars jump out and in to new lengths one after another, top to bottom, hold, and the next reading puts them back | ✅ done |
| 369 | `chart-bar-big` | `chart-bar-big.tsx` | live data: chart-column-big on its side: the long bar shrinks to half while the short one grows past it, hold, and they change back | ✅ done |
| 370 | `chart-bar-decreasing` | `chart-bar-decreasing.tsx` | decline: chart-column-decreasing on its side: the two shorter bars grow to the longest, hold, then snap back toward the axis one after another, the shortest last and hardest | ✅ done |
| 371 | `chart-bar-increasing` | `chart-bar-increasing.tsx` | growth: chart-column-increasing on its side: the two longer bars shrink to the shortest, hold, then shoot back out one after another like steps, the longest last | ✅ done |
| 372 | `chart-bar-stacked` | `chart-bar-stacked.tsx` | one series surges: chart-column-stacked on its side: the long bar's first segment shrinks and the short bar's grows, each end segment riding along at its own size; they hold, then change back | ✅ done |
| 374 | `chart-candlestick` | `chart-candlestick.tsx` | live trading: the newer candle's close sells off, its body shrinking down toward the open while the wick above stretches to keep touching the day's high; it sinks a hair more, then rips up past where it was, pushing the wick's tip to a new high, and eases back to its close | ✅ done |
| 375 | `chart-column` | `chart-column.tsx` | live data: a new reading comes in and the three bars jump to new values one after another (the short one shoots up, the tall one drops, the last one climbs), each with a little counter-move first; they hold a beat, then the next reading puts them back | ✅ done |
| 376 | `chart-column-big` | `chart-column-big.tsx` | live data: like chart-column with two thick bars: the short one grows as tall as the tall one while the tall one drops to half, hold, and they change back (the rounded bars keep their corners at every height) | ✅ done |
| 377 | `chart-column-decreasing` | `chart-column-decreasing.tsx` | decline: the two shorter bars rise to the height of the tallest, so the chart stands level for a beat; then they fall back one after another with gravity like dominoes, each lifting a hair first, the shortest last and hardest | ✅ done |
| 378 | `chart-column-increasing` | `chart-column-increasing.tsx` | growth: the two taller bars sink to the height of the shortest, so the chart lies flat for a beat; then they climb back one after another like steps, each crouching a hair before it shoots up, the tallest last | ✅ done |
| 379 | `chart-column-stacked` | `chart-column-stacked.tsx` | one series surges: in the short bar the lower segment grows and the upper segment rides up on top of it, keeping its size, while in the tall bar the lower segment shrinks and the upper one rides down; they hold a beat, then the next reading puts them back | ✅ done |
| 381 | `chart-line` | `chart-line.tsx` | the price slips, then rallies: the line's last leg sags slowly down about its low point as the value falls, sinks a little more, then rips back up to its high | ✅ done |
| 382 | `chart-network` | `chart-network.tsx` | dragging a node: the right-hand node is nudged into the cluster, then pulled out of it, its two links stretching after it like elastic; it is let go and snaps back, the links pulling it home | ✅ done |
| 383 | `chart-no-axes-column` | `chart-no-axes-column.tsx` | live data: like chart-column without the axes: the bars jump to new heights one after another, hold, and change back | ✅ done |
| 384 | `chart-no-axes-column-decreasing` | `chart-no-axes-column-decreasing.tsx` | decline: like chart-column-decreasing without the axes: the bars rise to the tallest, hold, then fall back one after another, the shortest last and hardest | ✅ done |
| 385 | `chart-no-axes-column-increasing` | `chart-no-axes-column-increasing.tsx` | growth: like chart-column-increasing without the axes: the bars sink to the shortest, hold, then climb back one after another, the tallest last | ✅ done |

## Batch 22 — up to `chevron-first` (321 / 2177; 8 of 20 shipped after two blind rounds. Need human input, all dropped at the concept stage: `chart-no-axes-gantt` (like chart-gantt: rescheduling is a sideways shift of floating bars with nothing drawn to cause it); `chart-quadrant` (dots moving between quadrants have no cause, and a shuffle of identical dots is invisible); `chart-scatter` (3u dots changing value read as flicker or drift); `cheese` (a bite is apple's mask, a cut can't heal, smell lines are generic flow); `chef-hat` (full-height, and the crown and walls are one path, so a puff is a whole-icon squash); `cherry` (the cherries touch each other and both frame edges, so they can't swing or clack); `chess-bishop`, `chess-king`, `chess-knight`, `chess-pawn`, `chess-queen` and `chess-rook` (full-height pieces: no room to lift, hop or topple, and a sideways slide is generic). The icons still waiting on human input from batches 14–21 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 388 | `chart-pie` | `chart-pie.tsx` | exploded slice: the highlighted slice is pushed into the pie, then pops out along its middle, a little past the frame edge, the rest of the pie giving slightly the other way; it hangs out a beat and slides back in | ✅ done |
| 390 | `chart-radar` | `chart-radar.tsx` | scored again: the profile is pulled in along the spokes to half its size, holds, then each corner shoots back out along its own spoke to its score, one after another round the web from the top, the outline stretching after it | ✅ done |
| 392 | `chart-spline` | `chart-spline.tsx` | reading the curve: a solid marker pops up on the start of the curve and runs along it like a hover readout, climbing the hump, pausing on the peak, dropping through the dip and climbing to the end, where it shrinks away | ✅ done |
| 393 | `check` | `check.tsx` | the tick presses down and shortens its long stroke before flicking it back out | ✅ done |
| 394 | `check-check` | `check-check.tsx` | the two ticks shorten their long strokes and flick them back out in sequence | ✅ done |
| 395 | `check-line` | `check-line.tsx` | the tick dips toward the line, then flicks its long stroke back out | ✅ done |
| 405 | `chevron-down` | `chevron-down.tsx` | the chevron pulls back and pushes down | ✅ done |
| 406 | `chevron-first` | `chevron-first.tsx` | back to the start: the chevron winds well back, rushes at the bar and smacks into it tip first, squashing for an instant as it knocks the bar left, springs straight off, and the bar eases back into place | ✅ done |

## Batch 23 — up to `chevrons-to-axis-horizontal` (338 / 2177; 17 of 20 shipped. Need human input, dropped after review: `chevrons-down-up-offset` and `chevrons-right-left-offset` (the two chevrons' lanes overlap by 2u: any move forward brings the arms level into a zigzag, turning them in place makes them cross, and drawing them back reads as moving the wrong way); `chevrons-left-right-ellipsis` (identical 2px dots shifted one place look the same before and after at 24px; fading them, swallowing them into a chevron's tip and shoving them along with the chevron all read as a shimmer or a lump on the chevron); the icons still waiting on human input from batches 14–22 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 407 | `chevron-last` | `chevron-last.tsx` | to the end: chevron-first mirrored: the chevron winds well back, rushes at the bar and smacks into it tip first, squashing for an instant as it knocks the bar right, springs straight off, and the bar eases back | ✅ done |
| 408 | `chevron-left` | `chevron-left.tsx` | back: like a back button being pressed, the chevron is drawn back 2u to the right, then dashes 5u left the way it points, stretching as it goes, stops with a slight squash, holds a beat and eases home | ✅ done |
| 409 | `chevron-right` | `chevron-right.tsx` | the chevron pulls back and dashes right, mirroring chevron-left | ✅ done |
| 410 | `chevron-up` | `chevron-up.tsx` | the chevron pulls back and pushes up | ✅ done |
| 411 | `chevrons-down` | `chevrons-down.tsx` | the trailing chevron catches up and sends the leading chevron down, then both settle | ✅ done |
| 412 | `chevrons-down-up` | `chevrons-down-up.tsx` | both chevrons draw back and press inward together | ✅ done |
| 414 | `chevrons-from-axis-dashed-horizontal` | `chevrons-from-axis-dashed-horizontal.tsx` | both chevrons draw in and spring apart together | ✅ done |
| 415 | `chevrons-from-axis-dashed-vertical` | `chevrons-from-axis-dashed-vertical.tsx` | both chevrons draw in and spring apart together | ✅ done |
| 416 | `chevrons-from-axis-horizontal` | `chevrons-from-axis-horizontal.tsx` | both chevrons draw in and spring apart together | ✅ done |
| 417 | `chevrons-from-axis-vertical` | `chevrons-from-axis-vertical.tsx` | both chevrons draw in and spring apart together | ✅ done |
| 418 | `chevrons-left` | `chevrons-left.tsx` | the trailing chevron catches up and sends the leading chevron left, then both settle | ✅ done |
| 419 | `chevrons-left-right` | `chevrons-left-right.tsx` | both chevrons draw in and spring apart together | ✅ done |
| 421 | `chevrons-right` | `chevrons-right.tsx` | the trailing chevron catches up and sends the leading chevron right, then both settle | ✅ done |
| 422 | `chevrons-right-left` | `chevrons-right-left.tsx` | both chevrons draw back and press inward together | ✅ done |
| 424 | `chevrons-to-axis-dashed-horizontal` | `chevrons-to-axis-dashed-horizontal.tsx` | both chevrons draw back and press inward together | ✅ done |
| 425 | `chevrons-to-axis-dashed-vertical` | `chevrons-to-axis-dashed-vertical.tsx` | both chevrons draw back and press inward together | ✅ done |
| 426 | `chevrons-to-axis-horizontal` | `chevrons-to-axis-horizontal.tsx` | both chevrons draw back and press inward together | ✅ done |

## Batch 24 — up to `circle-check-big` (353 / 2177; 15 of 20 shipped after four blind rounds. Need human input: `chocolate-bar` (full-height bar drawn as one path: snapping a square off can't heal for the loop, pushing it up out of the wrapper opens a gap and repeats amphora's pop, a bite is apple's), `church` (no bell is drawn, a door swing is a 4u hinge castle already owns, and buildings don't move), `cinema` (pressing the play triangle is the play icon's beat, a screen flicker is generic, and the audience isn't drawn) and `circle` (a spin is invisible, a press squash is jelly with no room to dip, a compass redraw is generic), all dropped at the concept stage; `chevrons-up` dropped after review, because the one-slot march read as a twitch in all four rounds, retimed, as a slower rigid belt and with the new chevron kept clear (its siblings chevrons-down, -left and -right are left as batch 23 shipped them). The icons still waiting on human input from batches 14–23 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 427 | `chevrons-to-axis-vertical` | `chevrons-to-axis-vertical.tsx` | both chevrons draw back and press inward together | ✅ done |
| 429 | `chevrons-up-down` | `chevrons-up-down.tsx` | both chevrons draw in and spring apart together | ✅ done |
| 432 | `cigarette` | `cigarette.tsx` | tapping off the ash: held by the filter, the cigarette is tapped twice, its lit end jerking down; on the second tap the ash at the tip breaks off and falls away, fading, while the smoke curls up; then a new tip of ash builds back up round the end, starting as a short stroke | ✅ done |
| 433 | `cigarette-off` | `cigarette-off.tsx` | put out: the slash pulls back and the cigarette heals whole; it is tapped like cigarette and lifted for a second tap, but the slash strikes back through it, slamming it flat, and the smoke is snuffed, both wisps flying off the top at once; only then does the smoke curl slowly back | ✅ done |
| 436 | `circle-arrow-down` | `circle-arrow-down.tsx` | through the window: the ring is a round window and the arrow keeps going the way it points: it draws back a little, shoots down and slides out under the bottom of the rim, while the next arrow slides in from under the top of the rim and eases into the middle | ✅ done |
| 437 | `circle-arrow-down-left-exit` | `circle-arrow-down-left-exit.tsx` | way out: the arrow is drawn slowly all the way back into the ring until its head is inside, holds a beat, then shoots out through the gap to the corner and stops dead | ✅ done |
| 438 | `circle-arrow-down-right-exit` | `circle-arrow-down-right-exit.tsx` | way out: circle-arrow-down-left-exit toward the bottom-right corner | ✅ done |
| 439 | `circle-arrow-left` | `circle-arrow-left.tsx` | through the window: circle-arrow-down going left: out under the left of the rim, the next one in from under the right | ✅ done |
| 440 | `circle-arrow-right` | `circle-arrow-right.tsx` | through the window: circle-arrow-down going right | ✅ done |
| 441 | `circle-arrow-up` | `circle-arrow-up.tsx` | through the window: circle-arrow-down going up | ✅ done |
| 442 | `circle-arrow-up-left-exit` | `circle-arrow-up-left-exit.tsx` | way out: circle-arrow-down-left-exit toward the top-left corner | ✅ done |
| 443 | `circle-arrow-up-right-exit` | `circle-arrow-up-right-exit.tsx` | way out: circle-arrow-down-left-exit toward the top-right corner | ✅ done |
| 444 | `circle-bounce` | `circle-bounce.tsx` | the bounce again: the ball hangs at the top of its flight, falls back down beside its trail faster and faster, eating the trail up until it is gone, hits the floor and squashes, then flies back up to its place, slowing, while the trail is drawn out again from its start behind it | ✅ done |
| 445 | `circle-check` | `circle-check.tsx` | ticked with a flick: check's motion inside its ring: the long stroke is pulled back into the corner while the tick presses down, then it is flicked out fast and the tick kicks up and to the right; the ring holds still | ✅ done |
| 446 | `circle-check-big` | `circle-check-big.tsx` | ticked with a flick: like circle-check, with the big tick's long stroke flicked back out through the gap in the ring | ✅ done |

## Batch 25 — up to `circle-fading-check` (370 / 2177; 17 of 20 shipped after four blind rounds. Need human input, all dropped at the concept stage: `circle-dot` (a record or radio dot: a spin is invisible with the dot centred in a round ring, a select is a 4px dot popping, a record-light swell becomes an inner ring merging with the outline); `circle-divide` (the bar can only stretch or be redrawn and the 2px dots be shoved up and down, which reads as flicker; a bar stretched to the ring reads as θ); `circle-equal` (= has no action: sliding the bars apart is a generic slide, changing their lengths and levelling them reads as "the lines change length", tilting them into a wedge means nothing). The icons still waiting on human input from batches 14–24 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 447 | `circle-chevron-down` | `circle-chevron-down.tsx` | the chevron pulls back and pushes down | ✅ done |
| 448 | `circle-chevron-left` | `circle-chevron-left.tsx` | previous: like a back button being pressed, the chevron is drawn back to the right, dashes hard 4u left the way it points, stretching, stops dead with a slight squash 2u short of the ring, holds a beat and eases home (chevron-left's back dash) | ✅ done |
| 449 | `circle-chevron-right` | `circle-chevron-right.tsx` | next: circle-chevron-left going right | ✅ done |
| 450 | `circle-chevron-up` | `circle-chevron-up.tsx` | the chevron pulls back and pushes up | ✅ done |
| 451 | `circle-chevrons-down` | `circle-chevrons-down.tsx` | skip ahead: the back chevron winds back 2u, rushes down into the front one, stretching, and stops dead just short of touching it; the blow knocks the front chevron on ahead, well clear of the ring, the back one springs off and both ease back into step | ✅ done |
| 452 | `circle-chevrons-left` | `circle-chevrons-left.tsx` | skip ahead: circle-chevrons-down going left | ✅ done |
| 453 | `circle-chevrons-right` | `circle-chevrons-right.tsx` | skip ahead: circle-chevrons-down going right | ✅ done |
| 454 | `circle-chevrons-up` | `circle-chevrons-up.tsx` | skip ahead: circle-chevrons-down going up | ✅ done |
| 455 | `circle-dashed` | `circle-dashed.tsx` | made real: like book-dashed, each dash of the placeholder ring stretches forward until it meets the next and the outline closes into a solid circle; it holds a beat, then shrinks back into dashes | ✅ done |
| 456 | `circle-dashed-check` | `circle-dashed-check.tsx` | done: the tick is pulled part way back toward its corner and pressed down, then flicked out, kicking up, and the flick seals the pending ring: its dashes stretch forward until they meet and the ring is whole; it holds, then breaks back into dashes | ✅ done |
| 458 | `circle-dollar-sign` | `circle-dollar-sign.tsx` | struck: the die presses on the dollar sign, lifts it up off the coin, tilting, hangs a beat and strikes it back into the metal hard, knocking it down below its place squashed flat; it stays pressed in a moment and eases back up; the rim holds still | ✅ done |
| 460 | `circle-dot-dashed` | `circle-dot-dashed.tsx` | made real: circle-dashed round the dot: the draft ring closes into a solid ring round it, holds and shrinks back into dashes; the dot holds still | ✅ done |
| 461 | `circle-ellipsis` | `circle-ellipsis.tsx` | typing: the three dots hop up one after another from the left in a wave, twice, like a chat typing indicator, and settle back on their line; the ring holds still | ✅ done |
| 463 | `circle-euro` | `circle-euro.tsx` | struck: circle-dollar-sign with the euro sign, which has room to be lifted higher | ✅ done |
| 464 | `circle-exclamation-point` | `circle-exclamation-point.tsx` | alert: the exclamation mark crouches, leaps up stretched to get your attention, hangs, and slams back down with a squash that knocks its dot down a hop; the ring holds still | ✅ done |
| 465 | `circle-fading-arrow-up` | `circle-fading-arrow-up.tsx` | loaded, then up: the progress ring winds back and whirls a full turn the way its fading tail trails, slowing to a stop, while the arrow is pulled down; once it stops the arrow shoots up, stretching, holds a beat 2u clear of the ring and eases back | ✅ done |
| 466 | `circle-fading-check` | `circle-fading-check.tsx` | loaded, then done: the progress ring whirls a full turn like circle-fading-arrow-up while the tick is pulled part way back toward its corner; once it stops the tick is flicked out, kicking up, and eases back | ✅ done |

## Batch 26 — up to `circle-letter-p-off` (389 / 2177; 19 of 20 shipped after five blind rounds. Need human input: `circle-letter-p-off`, dropped after review, because while the slash crosses the flooded button the white P under it reads as a scrambled B or R, and letting go before the slash reaches the P makes the strike too fast to see. The icons still waiting on human input from batches 14–25 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 467 | `circle-fading-play` | `circle-fading-play.tsx` | loaded, then play: the progress ring whirls a full turn like circle-fading-check while the play triangle is cocked 2u back to the left; once it stops the triangle kicks over 4u forward to the right, stretching, holds a beat 1.5u clear of the ring and eases back | ✅ done |
| 468 | `circle-fading-plus` | `circle-fading-plus.tsx` | both bars contract to about two thirds of their length, then spring back and set the ring spinning | ✅ done |
| 469 | `circle-gauge` | `circle-gauge.tsx` | revved: the needle sinks back anticlockwise round the dial to zero at the lower left, rests a beat, then the throttle is floored and it sweeps clockwise all the way round, past its reading and across the open top of the dial, slams into the end of the scale, kicks back, hits it again and eases back to its reading; its tip slips under the rim wherever the dial is closed | ✅ done |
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
| 497 | `circle-minus` | `circle-minus.tsx` | the minus shortens and springs back inside the ring | ✅ done |
| 498 | `circle-off` | `circle-off.tsx` | switched off: the slash pulls back into its top-left end and the ring heals whole behind it, each gap closing as the tip leaves it; the whole ring holds a beat, then the slash swipes back down, accelerating, and each cut opens the moment the tip reaches it | ✅ done |
| 501 | `circle-person-arms-spread` | `circle-person-arms-spread.tsx` | star jump: the figure crouches with its arms dropped, springs up into a star, arms flung up into a V and legs kicked wide, hangs a beat, lands with its knees giving a little and straightens into its pose | ✅ done |
| 502 | `circle-pile` | `circle-pile.tsx` | topped off: the top ball is pressed into its notch, lifted 1.9u straight up off the pile, hangs a beat and is dropped back, falling faster and faster; it lands hard, sinking into its notch and wedging the two balls under it apart, and they roll back in under it | ✅ done |
| 503 | `circle-play` | `circle-play.tsx` | play: circle-fading-play's kick without the ring: the triangle is cocked 2u back to the left, squashed against its flat side, then kicks over 4u forward the way it points, stretching, holds a beat 1.7u clear of the ring and eases back | ✅ done |
| 504 | `circle-plus` | `circle-plus.tsx` | the plus contracts and springs back inside the ring | ✅ done |
| 505 | `circle-pound-sterling` | `circle-pound-sterling.tsx` | struck: circle-dollar-sign with the pound sign, whose tall hook only has room for a 1.5u lift | ✅ done |

## Batch 28 — up to `clipboard-clock` (413 / 2177; 6 of 20 shipped after four blind rounds. Need human input, dropped at the concept stage: `circle-slash` (a short slash in a ring can only be redrawn, tilted or slid, and ban owns the stamp and the deadbolt), `circle-slash-2` (a corner-to-corner slash over a whole ring has nothing to interrupt, so retracting and re-striking it is a slash leaving and coming back for no reason), `circle-small` (a bare circle, like `circle`), `circle-stop` (like circle-pause, the square has no action of its own), `clef-alto`, `clef-bass` and `clef-treble` (no staff is drawn, a beat bob is a generic music wiggle and writing the clef is a redraw), `clipboard-clock` (a corner clock with 1.7u hands); dropped after review: `circle-power` (the ring whirling round the pressed stem read as a loading spinner turning into letters, and a press with the stem leaping back was a few pixels), `circle-x` (the head shake was a barely visible wiggle, the stamp's lifted, turned X read as circle-slash), `circle-question-mark` (in four rounds every lean was called timid or a wiggle, and turning the hook alone left it off its dot), `citrus` (the juice read as specks or a blob and the squeeze as the icon shrinking, since a scale thins the strokes), `clipboard` and `clipboard-check` (the clip pushed into the board read as a tab pressed like a button, and there is no room to lift it open). The icons still waiting on human input from batches 14–27 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 511 | `circle-speed-lines` | `circle-speed-lines.tsx` | zoom!: the ball backs up onto its speed lines, which shrink back into their far ends to make way, then it lunges forward to its place and the lines shoot out long behind it one after another, reaching after it, and draw back to their length | ✅ done |
| 512 | `circle-star` | `circle-star.tsx` | starred: the star is tapped, pushed down and tipped back, and as it springs back upright it fills in solid from its middle out to its points, like a rating being given; it holds, starred, then the fill drains back into its middle | ✅ done |
| 514 | `circle-user` | `circle-user.tsx` | peekaboo: the person in the round window ducks down behind the bottom of the rim, faster and faster, and is gone for a moment; the head slowly rises back over the rim and peeks, cut off by it, and the whole person pops back up into place | ✅ done |
| 515 | `circle-user-round` | `circle-user-round.tsx` | peekaboo: circle-user's duck with the round bust | ✅ done |
| 517 | `circuit-board` | `circuit-board.tsx` | powered up: a bead of current appears on the lower trace just inside the board's edge, races along it into its pad, which lights up solid as it swallows the bead; a beat later a second bead runs in from the top along the upper trace into the other pad; both stay lit a moment and switch off together | ✅ done |
| 519 | `clapperboard` | `clapperboard.tsx` | action!: the clapper stick is raised a touch, then slammed shut about its hinge until it lies flat on the board; the clack knocks the slate down, it stays shut a beat and the stick is lifted back open | ✅ done |

## Batch 29 — up to `clock-7` (424 / 2177; 11 of 20 shipped after three blind rounds. Need human input, all dropped at the concept stage, because the base `clipboard` (dropped in batch 28) has no motion for them to share: `clipboard-paste` and `clipboard-copy` (the arrow can only be drawn back and shot out of, or into, the slot in the board's side, which is circle-arrow-out's mechanism, and copy alone is a generic dart); `clipboard-pen` and `clipboard-pen-line` (writing needs ink that must vanish again for the loop, so it is a redraw or a fade, and without ink the pen only wiggles or taps); `clipboard-list` (2px bullets can't carry a story, rewriting the rows is a redraw and circle-list owns the scroll); `clipboard-minus`, `clipboard-plus`, `clipboard-x` and `clipboard-type` (a centre symbol on a still board can only pop, spin in, be stamped or be struck, batch 18's generic symbol beat). The icons still waiting on human input from batches 14–28 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 535 | `clock` | `clock.tsx` | time-lapse: the hands come apart and set off at once, the long hand whirling round twice while the short hand goes round once, and both brake to a stop back on the time shown | ✅ done |
| 536 | `clock-1` | `clock-1.tsx` | time-lapse: clock's time-lapse with the short hand on 1 | ✅ done |
| 537 | `clock-10` | `clock-10.tsx` | time-lapse: clock's time-lapse with the short hand on 10 | ✅ done |
| 538 | `clock-11` | `clock-11.tsx` | time-lapse: clock's time-lapse with the short hand on 11 | ✅ done |
| 539 | `clock-12` | `clock-12.tsx` | time-lapse: clock's time-lapse with the short hand on 12; at twelve the short hand lies under the long one and only shows once they part | ✅ done |
| 540 | `clock-2` | `clock-2.tsx` | time-lapse: clock's time-lapse with the short hand on 2 | ✅ done |
| 541 | `clock-3` | `clock-3.tsx` | time-lapse: clock's time-lapse with the short hand on 3 | ✅ done |
| 542 | `clock-4` | `clock-4.tsx` | time-lapse: clock's time-lapse with the short hand on 4 | ✅ done |
| 543 | `clock-5` | `clock-5.tsx` | time-lapse: clock's time-lapse with the short hand on 5 | ✅ done |
| 544 | `clock-6` | `clock-6.tsx` | time-lapse: clock's time-lapse with the short hand on 6 | ✅ done |
| 545 | `clock-7` | `clock-7.tsx` | time-lapse: clock's time-lapse with the short hand on 7 | ✅ done |

## Batch 30 — up to `cloud-hail` (438 / 2177; 14 of 20 shipped after four blind rounds. Need human input, all dropped at the concept stage: `closed-caption` (the CC letters have no action: typing them is a redraw, a press-and-flood repeats circle-letter's, and roll-up is captions'); `cloud` (one soft outline drawn as one path: a drift is a generic slide across a full-width frame, a billow needs stand-ins with a non-uniform scale, which reads as jelly or shrinking, and a bob is a generic bounce); `cloud-backup` (the history arrow is two arcs of different radii and a line round no single centre, so turning it sweeps through the cloud's outline, and redrawing it is a redraw); `cloud-cog` (an 8-tooth cog's turn is invisible at 24px); `cloud-fog` (the mist lines can only slide past each other or be wiped through, and lowering the cloud onto them is a causeless sag); `cloud-hail` (the hailstones are 2px dots and there is no ground for them to bounce off). The icons still waiting on human input from batches 14–29 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 546 | `clock-8` | `clock-8.tsx` | time-lapse: clock's time-lapse with the short hand on 8 | ✅ done |
| 547 | `clock-9` | `clock-9.tsx` | time-lapse: clock's time-lapse with the short hand on 9 | ✅ done |
| 548 | `clock-arrow-down` | `clock-arrow-down.tsx` | turned back: the arrow gives a small jab down (about a pixel at 24px, the arrow sits inside the hands' reach), which sends the clock's hands whirling backward, the long hand twice round while the short hand goes round once, braking back onto the time shown | ✅ done |
| 549 | `clock-arrow-left` | `clock-arrow-left.tsx` | rewind: the arrow gives a small jab left and the hands whirl backward, passing behind it, clock's time-lapse in reverse | ✅ done |
| 550 | `clock-arrow-right` | `clock-arrow-right.tsx` | fast-forward: the arrow gives a small jab right and the hands whirl ahead, passing behind it, clock's time-lapse | ✅ done |
| 551 | `clock-arrow-up` | `clock-arrow-up.tsx` | moved on: the arrow gives a small jab up and the hands whirl forward, passing behind it, clock's time-lapse | ✅ done |
| 552 | `clock-check` | `clock-check.tsx` | on time, done: clock's time-lapse runs, and as the hands brake onto the time the tick is pressed down, its long stroke pulled back, then flicked out fast the moment they land | ✅ done |
| 553 | `clock-exclamation-point` | `clock-exclamation-point.tsx` | overdue: clock's time-lapse races the hours by, and as the hands land the ! crouches down hard, springs up to attention and stamps, knocking its dot a hop | ✅ done |
| 554 | `clock-fading` | `clock-fading.tsx` | time-lapse: clock's time-lapse inside the faded face, which holds still | ✅ done |
| 555 | `clock-plus` | `clock-plus.tsx` | time added: the plus is tapped, both bars drawn in and held a beat, and as it snaps back out the hands are set whirling, clock's time-lapse | ✅ done |
| 559 | `cloud-check` | `cloud-check.tsx` | saved: check's flick under the cloud: the long stroke is pulled back into the corner while the tick presses down, then flicked out fast, kicking up and to the right; the cloud holds still | ✅ done |
| 561 | `cloud-download` | `cloud-download.tsx` | the arrow lifts into the cloud, drops and lands with a short dip as the cloud rises | ✅ done |
| 562 | `cloud-drizzle` | `cloud-drizzle.tsx` | drizzle: column after column, left, middle, right, the drops stream down two places at a steady rain speed, new drops growing out of the cloud and the lowest shrinking away at the foot of the column, never fading | ✅ done |
| 563 | `cloud-exclamation-point` | `cloud-exclamation-point.tsx` | alert: the ! crouches toward its dot, leaps up stretched inside the cloud, and slams back down, knocking its dot a hop | ✅ done |

## Batch 31 — up to `columns-2` (453 / 2177; 15 of 20 shipped after six blind rounds. Need human input: `cloudy` (two clouds: the only motions are a parallax drift, a generic slide in a full-width frame as with `cloud`, or a bob or billow, which reads as jelly); `clover` (the four-leaf outline is one path filling the frame and the stem runs corner to corner, so a sway or twirl throws it out of the frame and the leaves can't fold); `club` (a card suit has no action: a spin means nothing, a slam is a whole-icon squash, a flip is fake 3D); `coins` (two overlapping coins fill the frame, a flat spin is invisible or fake 3D, and the 4u "1" numerals are too small to strike); all dropped at the concept stage; and `coffee`, dropped after four blind reviews: the steam lines are only 2u long, so any swap of old steam for new passed through dots, a fade read as a grey smudge, and the full-height mug has too little room for a clunk that sells it. The icons still waiting on human input from batches 14–30 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 566 | `cloud-lightning` | `cloud-lightning.tsx` | thunderstorm: the cloud rumbles from side to side while its bolt is drawn up into it until it is gone; the empty cloud holds a beat, then the bolt cracks down out of it in an instant, the cloud jumps with the thunderclap, and the bolt flickers off and on twice | ✅ done |
| 567 | `cloud-moon` | `cloud-moon.tsx` | a cloud passes in front of the moon: it drifts all the way up and across onto the moon's place, slow as a cloud, the crescent slipping out of sight behind it, hangs, and drifts back down off it | ✅ done |
| 568 | `cloud-moon-rain` | `cloud-moon-rain.tsx` | cloud-moon's drift, the rain cloud carrying its drops with it as it passes in front of the moon and back | ✅ done |
| 569 | `cloud-off` | `cloud-off.tsx` | offline: circle-off's heal and re-cut on the cloud: the slash pulls back into its top-left end and the cloud heals whole behind it, holds a beat, then the slash swipes back and each cut opens as the tip reaches it | ✅ done |
| 570 | `cloud-rain` | `cloud-rain.tsx` | it pours: drizzle's dash flow with long streaks, each column's streaks running down two places, draining into the foot while the next grows out of the cloud | ✅ done |
| 571 | `cloud-rain-wind` | `cloud-rain-wind.tsx` | driving rain, lashed by a gust: the wind drops and the streaks fall a little straighter, then a gust whips them 16° further over about their tops where they leave the cloud; they flutter there, pressed over, and swing slowly back as it dies | ✅ done |
| 572 | `cloud-snow` | `cloud-snow.tsx` | snowfall: the flakes float slowly down two places in dotted columns while the whole fall sways left and right on the breeze | ✅ done |
| 573 | `cloud-sun` | `cloud-sun.tsx` | a cloud passes over the sun: it drifts up and to the right across it, the sun slips behind it and its rays go out; the cloud drifts back off and the rays shoot out again one after another | ✅ done |
| 574 | `cloud-sun-rain` | `cloud-sun-rain.tsx` | cloud-sun's drift, the rain cloud carrying its drops with it across the sun; as it drifts off the sun's rays shoot out again | ✅ done |
| 575 | `cloud-sync` | `cloud-sync.tsx` | syncing: calendar-sync's turn inside the cloud, the round arrows winding back, spinning one turn the way they point drawn in, and braking into place | ✅ done |
| 576 | `cloud-upload` | `cloud-upload.tsx` | uploaded: cloud-download in reverse, the arrow crouches and is shot up into the cloud, which is knocked up as it takes it in, then let back down | ✅ done |
| 580 | `code` | `code.tsx` | snapped shut: the angle brackets open their arms wide like jaws, then snap together until their open ends meet in one closed diamond, which squats with the click, hold it and ease back apart | ✅ done |
| 581 | `code-xml` | `code-xml.tsx` | slammed in: the slash is drawn up out of its slot along its slant, hangs, and is slammed back down into place, and both brackets jump from the blow | ✅ done |
| 583 | `cog` | `cog.tsx` | cranked: the cog is wound back, then whirled clockwise a turn and a third, braking smoothly to a stop; the three long spokes show the turn | ✅ done |
| 585 | `columns-2` | `columns-2.tsx` | resizing a split view: the divider is dragged over to the left, held, dragged quickly across past the middle to the right, and eased back to the middle | ✅ done |

## Batch 32 — up to `copy` (460 / 2177; 7 of 20 shipped after four blind rounds. Need human input: `columns-3-cog` (an 8-tooth corner cog's turn is invisible at 24px, as with cloud-cog, so it would be columns-3 with a still badge); `combine` (the top-right brackets have no clear role, and merging them, darting the arrow into the square or carrying the top-left square along the arrow all need a three-step plot or move a same-size copy of a square); `command` (a one-path ⌘ with no action: a press is a dip or a shrink, a quarter turn spins a 4-fold-symmetric shape, tracing the loops is a redraw); `component` (four identical diamonds: a quarter turn of the group spins a symmetric figure, and pulling them apart and snapping them back is biohazard's burst); `cone` (a full-frame geometric solid: a spin about its axis is invisible, tipping throws the apex out of the frame, a press is a squash pulse); `construction` (the stub posts carry no lamps to flash, the full-width barrier can't be set down or rocked without a causeless bump, and marching the stripes reads as a loading bar); `contact` and `contact-round` (a page flip is fake 3D or a same-size copy, a swing from the rings is a ≤5° tilt in a full frame, peekaboo is circle-user's and a scroll is circle-list's); `container` (a full-frame isometric box with no room to lift or drop and its doors on a skewed face); all dropped at the concept stage; and, dropped after review, `columns-4` (the dividers are 4.5u apart, so any drag bunched them into a grey barcode), `columns-3` (after two designs its dividers still doubled against the walls and each other), and `columns-2-plus-left` and `columns-2-plus-right` (after two designs and four rounds, a tapped plus read as a pulse, and pushing it in through the wall to knock the divider parked the divider beside the far wall, where it doubled into one bar). The icons still waiting on human input from batches 14–31 were not retried)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 593 | `compass` | `compass.tsx` | knocked off its bearing: the compass is jolted to the left and the needle, lagging, swings far round off its heading, swings back past it, and settles in dying swings onto its bearing | ✅ done |
| 595 | `computer` | `computer.tsx` | typing a command: the cursor blinks, then types a line a character at a time, drops to the next line and types another, waits blinking, and on Enter the screen clears and the cursor blinks back at home | ✅ done |
| 596 | `concierge-bell` | `concierge-bell.tsx` | ding-ding-ding: the plunger is slapped flush down into the dome three times, and each slap knocks the whole bell 2px down on the counter, from where it steps back up a pixel at a time as the plunger pops back up | ✅ done |
| 602 | `contrast` | `contrast.tsx` | inverted: the half disc is wound back and turned half a turn like a dial so it faces left, held, then wound back again and turned on round to face right where it started | ✅ done |
| 603 | `cookie` | `cookie.tsx` | chomp: the crumbs fly back in and the bite closes into a whole cookie, it is tipped back, then a bite is chomped out of its edge in one go, the cookie jerks and the crumbs spray out of the hole | ✅ done |
| 604 | `cooking-pot` | `cooking-pot.tsx` | on the boil: the lid, tipped up off the rim, falls shut with a clank that jolts the pot and is blown straight back open by the steam; twice | ✅ done |
| 605 | `copy` | `copy.tsx` | copied: the front sheet draws back and is pushed up toward the original, snapping onto it 4u short so the two are one sheet, held, then a fresh copy snaps off it tilted 14° like pulled paper and slides back down into place | ✅ done |

## Conventions for an animated icon file

- Animations must mean something: things that flow (air, smoke, water) travel in their real direction,
  things that ring shake, symbols get "applied" (drawn / grown / spun in) after the base object reacts.

- File name = lucide icon name (kebab-case); exports a named `<PascalName>Icon` and a default export.
- Zero dependencies besides React: the keyframes live in a `<style>` inside the SVG, scoped by a `la-<name>` class.
- Props: `size`, `animate` (force-play, used by the website cards), plus any SVG props.
- Plays once on hover (entry animation), respects `prefers-reduced-motion`.
- At rest the icon must look identical to the original Lucide icon.
