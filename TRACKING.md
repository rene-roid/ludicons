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
| 7 | `airplay` | `airplay.tsx` | the device crouches and fires its stream up into the screen, which catches it with a pulse; it drops back and squashes | ✅ done |
| 8 | `alarm-clock` | `alarm-clock.tsx` | rings: clock rattles, bells get hammered, hands spin a full turn | ✅ done |
| 9 | `alarm-clock-check` | `alarm-clock-check.tsx` | rings, then the check is ticked off (draws) | ✅ done |
| 10 | `alarm-clock-minus` | `alarm-clock-minus.tsx` | rings, then the minus grows out from the center | ✅ done |
| 11 | `alarm-clock-off` | `alarm-clock-off.tsx` | starts ringing, slash strikes through and the ringing stops dead | ✅ done |
| 12 | `alarm-clock-plus` | `alarm-clock-plus.tsx` | rings, then the plus spins in | ✅ done |
| 13 | `alarm-smoke` | `alarm-smoke.tsx` | smoke rises from below into the detector, then its light flashes | ✅ done |
| 14 | `align-center-horizontal` | `align-center-horizontal.tsx` | buoys: boxes bob on the line and settle | ✅ done |
| 15 | `align-center-vertical` | `align-center-vertical.tsx` | buoys, sideways | ✅ done |

## Batch 3 — next 5 icons (20 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 16 | `align-end-horizontal` | `align-end-horizontal.tsx` | short box drops onto the floor, the floor gives, the tall box hops | ✅ done |
| 17 | `align-end-vertical` | `align-end-vertical.tsx` | short box slams into the wall, the wall gives, the long box hops | ✅ done |
| 18 | `align-horizontal-distribute-center` | `align-horizontal-distribute-center.tsx` | springs: each box hangs between its two sticks, which stretch and compress as it oscillates (opposite phase, damped) | ✅ done |
| 19 | `align-horizontal-distribute-end` | `align-horizontal-distribute-end.tsx` | elevators: one box rides its rail up and back, then the other rides down | ✅ done |
| 20 | `align-horizontal-distribute-start` | `align-horizontal-distribute-start.tsx` | wave: boxes undulate along their rails, the second following the first | ✅ done |

## Batch 4 — up to `apple` (53 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 21 | `align-horizontal-justify-center` | `align-horizontal-justify-center.tsx` | seesaw: one box rises as the other sinks, tilting over the centre line | ✅ done |
| 22 | `align-horizontal-justify-end` | `align-horizontal-justify-end.tsx` | Newton's cradle: the left box knocks the right one into the wall, which shudders | ✅ done |
| 23 | `align-horizontal-justify-start` | `align-horizontal-justify-start.tsx` | Newton's cradle toward the left wall | ✅ done |
| 24 | `align-horizontal-space-around` | `align-horizontal-space-around.tsx` | ping-pong: the box bounces between the rails, each rail jolts on the hit | ✅ done |
| 25 | `align-horizontal-space-between` | `align-horizontal-space-between.tsx` | spring apart: boxes start squeezed together and fly out onto their rails | ✅ done |
| 26 | `align-start-horizontal` | `align-start-horizontal.tsx` | short box shoots up into the ceiling, the ceiling gives, the tall box hops | ✅ done |
| 27 | `align-start-vertical` | `align-start-vertical.tsx` | short box slams left into the wall, the wall gives, the long box hops | ✅ done |
| 28 | `align-vertical-distribute-center` | `align-vertical-distribute-center.tsx` | springs: each box hangs between two springs to the walls and oscillates; one compresses while the other stretches | ✅ done |
| 29 | `align-vertical-distribute-end` | `align-vertical-distribute-end.tsx` | elevators: one box rides its rail and back, then the other | ✅ done |
| 30 | `align-vertical-distribute-start` | `align-vertical-distribute-start.tsx` | wave: boxes undulate along their rails, the second following the first | ✅ done |
| 31 | `align-vertical-justify-center` | `align-vertical-justify-center.tsx` | seesaw over the centre line | ✅ done |
| 32 | `align-vertical-justify-end` | `align-vertical-justify-end.tsx` | Newton's cradle down into the floor | ✅ done |
| 33 | `align-vertical-justify-start` | `align-vertical-justify-start.tsx` | Newton's cradle up into the ceiling | ✅ done |
| 34 | `align-vertical-space-around` | `align-vertical-space-around.tsx` | ping-pong between the rails | ✅ done |
| 35 | `align-vertical-space-between` | `align-vertical-space-between.tsx` | spring apart onto the rails | ✅ done |
| 36 | `ambulance` | `ambulance.tsx` | drives over two bumps while the cross flashes like a siren | ✅ done |
| 37 | `ampersand` | `ampersand.tsx` | written by hand in one stroke, then the crossbar flick | ✅ done |
| 38 | `ampersands` | `ampersands.tsx` | the first & is written, then a copy slides out from behind it | ✅ done |
| 39 | `amphora` | `amphora.tsx` | squeezed from both sides; the lid pops straight up with a wobble, two puffs of air escape from the mouth, the lid drops back on | ✅ done |
| 40 | `anchor` | `anchor.tsx` | hangs from its ring and sways like it is on a chain | ✅ done |
| 41 | `angle` | `angle.tsx` | it opens: the vertical leg swings up from lying flat, hinged at the corner, and the arc grows with it like a protractor | ✅ done |
| 42 | `antenna` | `antenna.tsx` | a signal wave sweeps across the dipoles, each swaying on its base | ✅ done |
| 43 | `anvil` | `anvil.tsx` | in use: a hammer appears, strikes the face twice with sparks flying, the anvil dips and rings, the base thuds | ✅ done |
| 44 | `aperture` | `aperture.tsx` | a photo is taken: the iris opens a touch, snaps shut with a swirl as the camera kicks back and the flash glints, then springs back open | ✅ done |
| 45 | `app-window` | `app-window.tsx` | window zooms open, title bar is ruled in, tab buttons drop in | ✅ done |
| 46 | `app-window-mac` | `app-window-mac.tsx` | window takes focus, traffic lights switch on one by one | ✅ done |
| 47 | `app-window-mac-minus` | `app-window-mac-minus.tsx` | minus appears, window minimises toward it and springs back | ✅ done |
| 48 | `app-window-mac-plus` | `app-window-mac-plus.tsx` | plus spins in, window grows from its top-left corner | ✅ done |
| 49 | `app-window-mac-x` | `app-window-mac-x.tsx` | x is crossed out, window shakes as it closes | ✅ done |
| 50 | `app-window-minus` | `app-window-minus.tsx` | minus appears, window minimises toward it and springs back | ✅ done |
| 51 | `app-window-plus` | `app-window-plus.tsx` | plus spins in, window grows from its top-left corner | ✅ done |
| 52 | `app-window-x` | `app-window-x.tsx` | x is crossed out, window shakes as it closes | ✅ done |
| 53 | `apple` | `apple.tsx` | chomp, chomp: two bites are taken out of the right side, apple recoils, stem shivers, then the bites slide back out and the edge refills | ✅ done |

**Reworked in this batch** (motion used to leave the 24×24 frame and got clipped, and the designs were too samey):

| Icon | New animation |
|------|---------------|
| `align-center-horizontal` | buoys: boxes bob on the line and settle |
| `align-center-vertical` | buoys, sideways |
| `align-end-horizontal` | short box drops onto the floor, the floor gives, the tall box hops |
| `align-end-vertical` | short box slams into the wall, the wall gives, the long box hops |
| `align-horizontal-distribute-center` | springs: each box hangs between its two sticks, which stretch and compress as it oscillates (opposite phase, damped) |
| `align-horizontal-distribute-end` | elevators: one box rides its rail up and back, then the other rides down |
| `align-horizontal-distribute-start` | wave: boxes undulate along their rails, the second following the first |

## Batch 5 — up to `arrow-down-left` (73 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 54 | `archive` | `archive.tsx` | overstuffed: squeezed from both sides, the lid pops off with a wobble as air puffs out of the seam, drops back on with a thud | ✅ done |
| 55 | `archive-arrow-down` | `archive-arrow-down.tsx` | lid pops up and the arrow is lifted out, then it dives back in and bounces, the box squashes, the lid slams back on and puffs out air | ✅ done |
| 56 | `archive-arrow-up` | `archive-arrow-up.tsx` | the arrow punches up from inside and knocks the lid flying with a puff, then punches again weaker | ✅ done |
| 57 | `archive-x` | `archive-x.tsx` | rejected: the X peels off, the box rattles as the lid fights to open, then the X is stamped back on hard, squashing the box | ✅ done |
| 58 | `armchair` | `armchair.tsx` | someone flops in: squashes hard, legs splay, dust puffs at the feet, springs back and rocks side to side | ✅ done |
| 59 | `armenian-dram` | `armenian-dram.tsx` | the pen rewinds the sign and writes it again, bars struck through, then it pops like a coin landing on the counter | ✅ done |
| 60 | `arrow-big-down` | `arrow-big-down.tsx` | winds up, zooms off into the distance downward, rushes back in from the top growing, squashes as it brakes | ✅ done |
| 61 | `arrow-big-down-dash` | `arrow-big-down-dash.tsx` | squashes against its dash, launches down while the dash kicks back and twangs | ✅ done |
| 62 | `arrow-big-left` | `arrow-big-left.tsx` | winds up, zooms off into the distance to the left, rushes back in from the right growing, squashes as it brakes | ✅ done |
| 63 | `arrow-big-left-dash` | `arrow-big-left-dash.tsx` | squashes against its dash, launches left while the dash kicks back and twangs | ✅ done |
| 64 | `arrow-big-right` | `arrow-big-right.tsx` | winds up, zooms off into the distance to the right, rushes back in from the left growing, squashes as it brakes | ✅ done |
| 65 | `arrow-big-right-dash` | `arrow-big-right-dash.tsx` | squashes against its dash, launches right while the dash kicks back and twangs | ✅ done |
| 66 | `arrow-big-up` | `arrow-big-up.tsx` | winds up, zooms off into the distance upward, rushes back in from the bottom growing, squashes as it brakes | ✅ done |
| 67 | `arrow-big-up-dash` | `arrow-big-up-dash.tsx` | squashes against its dash, launches up while the dash kicks back and twangs | ✅ done |
| 68 | `arrow-down` | `arrow-down.tsx` | thwack: drawn back like a bow, flies down and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 69 | `arrow-down-0-1` | `arrow-down-0-1.tsx` | sorting: 0 and 1 get shuffled out of order, then juggled back past each other into 0-1, the arrow pumps down | ✅ done |
| 70 | `arrow-down-1-0` | `arrow-down-1-0.tsx` | sorting: 1 and 0 get shuffled out of order, then juggled back past each other into 1-0, the arrow pumps down | ✅ done |
| 71 | `arrow-down-a-z` | `arrow-down-a-z.tsx` | sorting: A and Z get shuffled out of order, then juggled back past each other into A-Z, the arrow pumps down | ✅ done |
| 72 | `arrow-down-from-line` | `arrow-down-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 73 | `arrow-down-left` | `arrow-down-left.tsx` | thwack: drawn back like a bow, flies the bottom-left and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |

## Batch 6 — up to `arrow-up-down` (93 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 74 | `arrow-down-narrow-wide` | `arrow-down-narrow-wide.tsx` | tape measures: each bar is tugged and snaps back into its left end, the arrow jolts with each snap, then the bars are pulled out again top to bottom and wobble into length | ✅ done |
| 75 | `arrow-down-right` | `arrow-down-right.tsx` | thwack: drawn back like a bow, flies the bottom-right and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 76 | `arrow-down-to-dot` | `arrow-down-to-dot.tsx` | spring plunger: the arrow coils up, shoots down and pokes the dot, which squashes flat and rings out ripples; the arrow recoils | ✅ done |
| 77 | `arrow-down-to-line` | `arrow-down-to-line.tsx` | trampoline: the arrow hops, drops onto the line, which sags into a V and flings it back; a smaller second landing | ✅ done |
| 78 | `arrow-down-up` | `arrow-down-up.tsx` | revolving door: the pair winds back, spins half a turn sinking into depth so the arrows trade places, rocks to rest, then each arrow crouches and shoots out its way, staggered | ✅ done |
| 79 | `arrow-down-wide-narrow` | `arrow-down-wide-narrow.tsx` | tape measures: the bars snap back into their left end, then are pulled out again top to bottom and wobble into length | ✅ done |
| 80 | `arrow-down-z-a` | `arrow-down-z-a.tsx` | sorting: Z and A get shuffled out of order, then juggled back past each other into Z-A, the arrow pumps down | ✅ done |
| 81 | `arrow-left` | `arrow-left.tsx` | thwack: drawn back like a bow, flies left and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 82 | `arrow-left-from-line` | `arrow-left-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 83 | `arrow-left-right` | `arrow-left-right.tsx` | revolving door: the pair winds back, spins half a turn sinking into depth so the arrows trade places, rocks to rest, then each arrow crouches and shoots out its way, staggered | ✅ done |
| 84 | `arrow-left-to-line` | `arrow-left-to-line.tsx` | trampoline: the arrow drops onto the wall, which bows into a V and flings it back; a smaller second landing | ✅ done |
| 85 | `arrow-right` | `arrow-right.tsx` | thwack: drawn back like a bow, flies right and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 86 | `arrow-right-from-line` | `arrow-right-from-line.tsx` | reloaded and released: sucked behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 87 | `arrow-right-left` | `arrow-right-left.tsx` | revolving door: the pair winds back, spins half a turn sinking into depth so the arrows trade places, rocks to rest, then each arrow crouches and shoots out its way, staggered | ✅ done |
| 88 | `arrow-right-to-line` | `arrow-right-to-line.tsx` | trampoline: the arrow drops onto the wall, which bows into a V and flings it back; a smaller second landing | ✅ done |
| 89 | `arrow-up` | `arrow-up.tsx` | thwack: drawn back like a bow, flies up and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 90 | `arrow-up-0-1` | `arrow-up-0-1.tsx` | sorting: 0 and 1 get shuffled out of order, then juggled back into 0-1, the arrow pumps up | ✅ done |
| 91 | `arrow-up-1-0` | `arrow-up-1-0.tsx` | sorting: 1 and 0 get shuffled out of order, then juggled back into 1-0, the arrow pumps up | ✅ done |
| 92 | `arrow-up-a-z` | `arrow-up-a-z.tsx` | sorting: A and Z get shuffled out of order, then juggled back into A-Z, the arrow pumps up | ✅ done |
| 93 | `arrow-up-down` | `arrow-up-down.tsx` | revolving door: the pair winds back, spins half a turn sinking into depth so the arrows trade places, rocks to rest, then each arrow crouches and shoots out its way, staggered | ✅ done |

## Batch 7 — up to `astroid` (113 / 2177)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 94 | `arrow-up-from-dot` | `arrow-up-from-dot.tsx` | geyser: the jet sinks into its vent while the vent rumbles and swells, then erupts, spraying drops to the sides, and bobs like a fountain | ✅ done |
| 95 | `arrow-up-from-line` | `arrow-up-from-line.tsx` | reloaded and released: sucked down behind the line until only its tip peeks out, the line twangs, the arrow shoots back out, squashes and rocks to rest | ✅ done |
| 96 | `arrow-up-left` | `arrow-up-left.tsx` | thwack: drawn back like a bow, flies to the top-left and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 97 | `arrow-up-narrow-wide` | `arrow-up-narrow-wide.tsx` | tape measures: each bar is tugged and snaps back into its left end, the arrow jolts with each snap, then the bars are pulled out again and wobble into length | ✅ done |
| 98 | `arrow-up-right` | `arrow-up-right.tsx` | thwack: drawn back like a bow, flies to the top-right and sticks in an unseen target, quivers about its tip, tugged loose and springs back | ✅ done |
| 99 | `arrow-up-to-line` | `arrow-up-to-line.tsx` | trampoline: the arrow ducks, leaps up into the line, which bows into a V and flings it back; a smaller second landing | ✅ done |
| 100 | `arrow-up-wide-narrow` | `arrow-up-wide-narrow.tsx` | tape measures: the bars snap back into their left end, then are pulled out again and wobble into length | ✅ done |
| 101 | `arrow-up-z-a` | `arrow-up-z-a.tsx` | sorting: Z and A get shuffled out of order, then juggled back past each other into Z-A, the arrow pumps up | ✅ done |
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
| 112 | `asterism` | `asterism.tsx` | turning sky: the three stars wheel clockwise round the triangle, each spinning half a turn into the next one's place, overshoot and settle | ✅ done |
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
| 127 | `bacon` | `bacon.tsx` | in the pan: the strip sizzles and spits grease, crouches and is flipped in a full somersault over its long side, lands with a squash and a last spit | ✅ done |
| 128 | `badge` | `badge.tsx` | a seal stamped into wax: lifted toward you with a twist, slammed down flat, impact lines burst from the corners and it jiggles like soft wax before it sets | ✅ done |
| 129 | `badge-cent` | `badge-cent.tsx` | seal stamp; then the cent sign spins like a coin on the spot: it winds back, whirls a full turn, overshoots and settles | ✅ done |
| 130 | `badge-check` | `badge-check.tsx` | seal stamp; the check is wiped off as the badge is lifted and, once the seal has landed, it is ticked back on from its short stroke and pops | ✅ done |
| 131 | `badge-dollar-sign` | `badge-dollar-sign.tsx` | seal stamp; then the dollar sign spins like a coin on the spot: it winds back, whirls a full turn, overshoots and settles | ✅ done |
| 132 | `badge-euro` | `badge-euro.tsx` | seal stamp; then the euro sign spins like a coin on the spot: it winds back, whirls a full turn, overshoots and settles | ✅ done |
| 133 | `badge-exclamation-point` | `badge-exclamation-point.tsx` | seal stamp; the slam sets the exclamation mark off like an alarm: it rattles side to side on its dot, hard at first and dying away | ✅ done |

## Batch 9 — up to `bangladeshi-taka` (152 / 2177; `balcony` dropped for now, needs human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 134 | `badge-indian-rupee` | `badge-indian-rupee.tsx` | seal stamp; then the rupee sign spins like a coin on the spot: winds back, whirls a full turn, overshoots and settles | ✅ done |
| 135 | `badge-info` | `badge-info.tsx` | seal stamp; the "i" crouches while the badge is lifted and holds through the slam, then pops its dot up high with a stretch, catches it on the stem with a squash, and gives a smaller second hop | ✅ done |
| 136 | `badge-japanese-yen` | `badge-japanese-yen.tsx` | seal stamp; then the yen sign spins like a coin on the spot | ✅ done |
| 137 | `badge-minus` | `badge-minus.tsx` | seal stamp; less: the minus is pulled taut while lifted, the slam squeezes it to a short stub (centred dash), it holds a beat, then snaps back out past its length and settles | ✅ done |
| 138 | `badge-percent` | `badge-percent.tsx` | seal stamp; the percent is put together: its two dots are sucked away as the badge is lifted and, once the seal has landed, pop back in one after the other, each swelling past its size and settling; the slash never moves | ✅ done |
| 139 | `badge-plus` | `badge-plus.tsx` | seal stamp; the plus is built: sucked into a dot while lifted, then the upright and the crossbar shoot out one after the other with a boing, and the cross is screwed home with a twist | ✅ done |
| 140 | `badge-pound-sterling` | `badge-pound-sterling.tsx` | seal stamp; then the pound sign spins like a coin on the spot | ✅ done |
| 141 | `badge-question-mark` | `badge-question-mark.tsx` | seal stamp; "huh?": the hook perks up tall while lifted, is squashed by the slam, then tilts its head slowly far over to one side and holds it there, pondering, before it snaps back upright | ✅ done |
| 142 | `badge-russian-ruble` | `badge-russian-ruble.tsx` | seal stamp; then the ruble sign spins like a coin on the spot | ✅ done |
| 143 | `badge-swiss-franc` | `badge-swiss-franc.tsx` | seal stamp; then the franc sign spins like a coin on the spot | ✅ done |
| 144 | `badge-turkish-lira` | `badge-turkish-lira.tsx` | seal stamp; then the lira sign spins like a coin on the spot | ✅ done |
| 145 | `badge-x` | `badge-x.tsx` | seal stamp; "no!": the X stays on, rears back with a twist as the badge is lifted, is slammed flat with it, and once the badge has set it shakes its head hard side to side (±2.4px), dying away | ✅ done |
| 146 | `baggage-claim` | `baggage-claim.tsx` | loading the trolley: the case is hoisted onto one corner, hangs a beat, and is dropped flat with a thud; it squashes, the frame sinks onto the squashed wheels and the impact rolls the trolley forward before it rocks back | ✅ done |
| 147 | `ball-wave` | `ball-wave.tsx` | beach ball: pushed under the water (a wave-shaped mask hides what is submerged) and held, let go so it shoots up spinning and splashes to both sides, drops back with a squash and bobs on the swell | ✅ done |
| 148 | `balloon` | `balloon.tsx` | pop!: over-inflated, it strains and trembles past its size, then bursts in a ring of burst lines while the string jumps, and a new one is blown back up from the knot in two breaths and settles | ✅ done |
| 149 | `ban` | `ban.tsx` | not allowed: the bar is hauled up to stand upright in the ring, trembles there a beat, then is slammed down across it; it bounces on its pivot and the ring shudders along the bar | ✅ done |
| 150 | `banana` | `banana.tsx` | banana launcher: it crouches and is fired off at full size, spinning up and out through the top-right corner (overflow visible), while a fresh one sprouts from the stem point, swinging as it grows, and swells into place | ✅ done |
| 151 | `bandage` | `bandage.tsx` | patched up: the right end is peeled up off the skin (hinged at the left pad), slapped back down and pressed flat a beat, then springs back and settles stuck | ✅ done |
| 152 | `bangladeshi-taka` | `bangladeshi-taka.tsx` | written by hand, like armenian-dram: the bar is rubbed out, the pen rewinds the sign halfway up its stem, writes it again down and round into the curl, strikes the bar across, then the sign pops like a coin landing | ✅ done |

## Batch 10 — up to `beaker` (169 / 2177; `banknote`, `banknote-check`, `banknote-x` dropped for now, need human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 153 | `banknote-arrow-down` | `banknote-arrow-down.tsx` | money coming in: the arrow coils up, a whole bill drops in from above the frame and lands on the stack as the arrow stabs down; the stack thuds and the arrow squashes at the bottom | ✅ done |
| 154 | `banknote-arrow-up` | `banknote-arrow-up.tsx` | money going out: the arrow crouches and kicks up, and a whole bill is shot up off the stack with it, decelerating as it keeps flying up out of the frame, thinning out as it goes; the stack behind is cut out with a hairline gap | ✅ done |
| 155 | `barcode` | `barcode.tsx` | scanned at the checkout: a thin laser line flicks on above the stripes, sweeps quickly down past them and back up to the middle, then zips shut to a point; the stripes give one sharp jolt together as the code is read (beep) | ✅ done |
| 156 | `barrel` | `barrel.tsx` | heavy barrel: heaved slowly up onto its right rim, it teeters there, then is let go, crashes back down past upright onto its other rim and lands flat with a thud that squashes it while the loose hoops jump | ✅ done |
| 157 | `baseball` | `baseball.tsx` | playing catch: wound back and lobbed off up and to the right, it shrinks into the distance, is fired back along the same arc spinning hard on its seams and smacks into your mitt with a burst of impact lines, recoils and settles | ✅ done |
| 158 | `baseline` | `baseline.tsx` | snap to the baseline: the letter is pulled up off its line and dangles, tilting hard, while the line strains up toward it; then it is yanked back down feet first like a magnet and rides the line down as it gives, squashed flat, before both spring back | ✅ done |
| 159 | `basketball` | `basketball.tsx` | dribbled: scooped up into the hand, slapped down so it squashes flat on the floor, springs back up stretched and is slapped down again, softer, the seams rolling with each bounce, before it settles round | ✅ done |
| 160 | `bath` | `bath.tsx` | running a bath: the tap coughs and splutters, then pours a stream of drops into the tub, which settles under the weight of the water, and big bubbles foam up over the rim one after another, swell and pop | ✅ done |
| 161 | `battery` | `battery.tsx` | dead battery: shaken hard to squeeze out the last of its charge, a bar sputters on, holds for a moment, then drains away to nothing, and the battery slumps | ✅ done |
| 162 | `battery-charging` | `battery-charging.tsx` | charging: the bolt is sucked back up to its top, then strikes back in all at once, huge, and slams down into place so the battery jumps hard; then it crackles, twitching side to side, and the battery jumps again with each crackle while the terminal sparks | ✅ done |
| 163 | `battery-exclamation-point` | `battery-exclamation-point.tsx` | battery warning: the battery rattles like an alarm going off, then the exclamation mark leaps up through the gap in its top, stretching, slams back down with a squash and bounces once more, jolting the battery | ✅ done |
| 164 | `battery-full` | `battery-full.tsx` | charged up: the three bars drain away from the right, power comes in at the terminal, and they charge back up one by one from the left, each shooting past full; the last one makes the battery jump | ✅ done |
| 165 | `battery-low` | `battery-low.tsx` | running low: the last bar drains away, the terminal sparks weakly, and the bar sputters back on like a dying bulb before it catches and just holds; the battery shivers | ✅ done |
| 166 | `battery-medium` | `battery-medium.tsx` | half charged: the two bars drain away from the right, power comes in at the terminal, and they charge back up one by one from the left, each shooting past full as the battery jumps; the third slot stays empty | ✅ done |
| 167 | `battery-plus` | `battery-plus.tsx` | power added: the plus drains away like spent charge, the terminal sparks, and it charges back up stroke by stroke, the upright rising from the bottom and the crossbar from the left, each shooting past full; the battery jumps as the plus completes | ✅ done |
| 168 | `beach-ball` | `beach-ball.tsx` | slapped: smacked from the top-left, the light ball dents flat along the blow and is shoved a little, its band is sent spinning half a turn in one decelerating sweep, and the soft vinyl jiggles back and forth before it settles round | ✅ done |
| 169 | `beaker` | `beaker.tsx` | swirled: held by the rim, the beaker swings out one way and back like a pendulum, and the liquid lags behind, sloshing up the opposite wall at each turn before it levels out | ✅ done |

## Batch 11 — up to `between-horizontal-start` (189 / 2177; `balcony` and the `banknote` trio still wait for human input)

| # | Icon | File | Animation | Status |
|---|------|------|-----------|--------|
| 170 | `bean` | `bean.tsx` | jumping bean: something inside kicks it, so it jerks one way, then the other, crouches and springs clear of the ground (up past the top edge), tumbling a full turn in the air, lands with a squash and rocks to rest | ✅ done |
| 171 | `bean-off` | `bean-off.tsx` | no beans: the slash pulls back and the cuts heal; the jumping bean jerks one way, then the other, crouches and springs up, but the slash slices back down and slams it to the ground, cut again: the whole sign is held squashed under the blow, shivering, before it lets go | ✅ done |
| 172 | `bed` | `bed.tsx` | fast asleep: the mattress swells from the headboard as the sleeper draws a deep breath and holds it, a snore squashes it flat and rattles the frame, it bounces back, and a small z then a bigger Z puff out of the pillow end and drift away | ✅ done |
| 173 | `bed-double` | `bed-double.tsx` | fast asleep: the bed swells with a deep breath and holds it, a snore squashes it and rattles the frame, it bounces back, and a small z then a bigger Z puff out beside the pillows and drift off past the corner | ✅ done |
| 174 | `bed-single` | `bed-single.tsx` | fast asleep, like bed-double: a deep breath swells it, a snore squashes and rattles it, and a z then a Z drift off past the corner | ✅ done |
| 175 | `beef` | `beef.tsx` | on the grill: the steak is lifted and tipped up by one end, then slapped down flat; it lands floppy and jiggles like raw meat, the bone wobbling a beat behind, while two wisps of steam draw up off the hot grill on either side and drift away | ✅ done |
| 176 | `beef-off` | `beef-off.tsx` | no meat: the slash pulls back and the cuts in the steak heal; it is hoisted high and tipped up to be slapped onto the grill, but the slash slices back down and slams it flat, cut again: the whole sign is held squashed under the blow, shivering, before it lets go. No sizzle, no steam | ✅ done |
| 177 | `beer` | `beer.tsx` | cheers: the mug is drawn far back and swung forward into a clink (impact lines shoot off the glass); the foam head carries on with the jolt, surges off the glass and slops back down with a squash while the mug rocks to rest | ✅ done |
| 178 | `beer-off` | `beer-off.tsx` | no alcohol: the slash pulls back and the cuts in the mug heal; it is swung far back for a toast, but the slash slices back down as it swings forward and stops it dead, cut again: the whole sign is held squashed under the blow, shivering, before it lets go. No clink, no foam | ✅ done |
| 179 | `belarusian-ruble` | `belarusian-ruble.tsx` | rung up on the till: the sign rises on its toes, is punched down like a register key and squashes, then springs back up past its height; the loose crossbar rides down with it and see-saws on the stem it crosses, rattling before it settles | ✅ done |
| 180 | `bell` | `bell.tsx` | rung: yanked to one side and let go, the bell swings hard from the top of its dome; at every turn the clapper is flung out and whacks the lip, knocking the bell back with a shiver, each strike weaker, until it hangs still | ✅ done |
| 181 | `bell-check` | `bell-check.tsx` | seen: the bell is yanked and rings, the clapper whacking the lip at every turn; mid-ring the check's long stroke pulls back to its short leg and is flicked out again, and the moment it lands the ringing is calmed and the bell glides to rest | ✅ done |
| 182 | `bell-dot` | `bell-dot.tsx` | a notification lands: the dot crouches, hops up and drops back onto the bell with a squash, and the jolt sets it ringing, the clapper whacking the lip at every turn and the bell shivering with each blow | ✅ done |
| 183 | `bell-electric` | `bell-electric.tsx` | brrring: the box clicks on, the striker ball on its arm draws back and hammers the gong in a rapid volley, pivoting where the arm leaves the box; the gong jolts and the sound wave is knocked out with every hit, and the last blows die away | ✅ done |
| 184 | `bell-minus` | `bell-minus.tsx` | muffled: as the bell is yanked the minus is squeezed short, pressed in like a damper, so the bell gives only one dull swing with a single soft knock and no ringing; then the minus springs back out | ✅ done |
| 185 | `bell-off` | `bell-off.tsx` | silenced: the slash pulls back and the cuts heal, the bell is yanked and swings; the slash slices down just as it passes upright and it stops dead, cut again: the blow squashes the whole sign, which shivers to a halt, while only the clapper swings on and dies away | ✅ done |
| 186 | `bell-plus` | `bell-plus.tsx` | a reminder is added: the plus is pressed in like a button and springs back out, and the press sets the bell ringing, the clapper whacking the lip at every turn and the bell shivering with each blow | ✅ done |
| 187 | `bell-ring` | `bell-ring.tsx` | rung like bell, the clapper striking at every turn and the bell shivering with each blow; with every strike both sound waves are knocked out from the bell and quiver | ✅ done |
| 188 | `between-horizontal-end` | `between-horizontal-end.tsx` | a wedge: the chevron winds back and is rammed into the gap, prying the two rows apart (they spread and tip open at its end, clear of its arms); it pulls back out and the rows clack shut | ✅ done |
| 189 | `between-horizontal-start` | `between-horizontal-start.tsx` | a wedge, mirrored: the chevron is rammed in from the left, prying the rows apart, pulls out and they clack shut | ✅ done |

## Conventions for an animated icon file

- Animations must mean something: things that flow (air, smoke, water) travel in their real direction,
  things that ring shake, symbols get "applied" (drawn / grown / spun in) after the base object reacts.

- File name = lucide icon name (kebab-case); exports a named `<PascalName>Icon` and a default export.
- Zero dependencies besides React: the keyframes live in a `<style>` inside the SVG, scoped by a `la-<name>` class.
- Props: `size`, `animate` (force-play, used by the website cards), plus any SVG props.
- Plays once on hover (entry animation), respects `prefers-reduced-motion`.
- At rest the icon must look identical to the original Lucide icon.
