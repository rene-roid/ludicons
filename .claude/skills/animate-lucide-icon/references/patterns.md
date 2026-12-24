# Motion cookbook

Every snippet uses `P` for the `la-<name>` prefix. Copy the keyframes into the icon's own file (icons
stay self-contained). These are the exact motions used by the shipped icons, which you can open as
reference implementations in `src/icons/animated/`.

**The tables below stop at batch 32.** Batches 33 to 44 redesigned most of those older icons, so a story
listed here may no longer be the one that ships. For what an icon does today, read its file (the comment above the
CSS tells the story) or its row in `TRACKING.md`. The snippets and the reasons behind them still hold.

**No bouncy endings by default** (see the skill's *Design rules*): after the action, return to rest with
a smooth ease-out. Spring easings, overshoot-and-settle and shrinking wobble tails are only for things
whose job is to oscillate (bells ringing, pendulums swinging, a head shaking "no", a plucked string).

## What to do with which kind of object

| Object / icon family | Story | Motion |
|---|---|---|
| Arrows, chevrons, carets | moves the way it points | wind up, dart the way it points, ease back to rest; never park it off to the side at frame 0 |
| Letters / text (`a-large-small`, `ad`) | gets typed / set | pop up from the baseline (`origin 50% 100%`), staggered; frames draw first |
| Lines, graphs, signals (`activity`) | gets traced | `draw` along the path |
| Alarm clocks, bells, phones ringing | rings | `rattle` the body + `bell` on the clappers; hands `spin` |
| Check / tick | gets ticked | `draw` |
| Plus | gets added | `spin-in` (rotate -90° + scale from 0) |
| Minus | gets removed / reduced | `grow-x` from the centre |
| Slash / "-off" variants | interrupts the action | strike `draw` with a fast ease-in, and the base motion stops dead when it lands |
| X / close | crosses out | draw the two strokes one after another |
| Air, wind, smoke, steam, water | leaves its source | `flow` along the physical direction, staggered per stream |
| Alarms / warning lights | alerts | `flash` with `steps(1,end)`, after the trigger arrives |
| Cast / upload / send | travels to the target, the target reacts | the sender crouches and fires toward the target (squash, stretch), the target catches it with a pulse, the sender drops back and squashes (`airplay`) |
| Align center | buoys | boxes are pushed off the line once and ease back (`align-center-*`) |
| Align start / end (a wall or floor line) | impact | the short box drops into the edge, the edge gives and the other box hops (`align-end-*`, `align-start-*`) |
| Distribute center (ticks through boxes) | pistons | boxes slide along their sticks in opposite phase, one push, ease back |
| Distribute end | elevators | one box rides its rail and back, then the other |
| Distribute start | wave | same undulation, the second box follows the first |
| Justify center | seesaw | one side up, the other down, with a tilt, over the pivot line |
| Justify start / end | Newton's cradle | the hitter knocks the other box into the wall, which shudders |
| Space around | ping-pong | the box bounces between the rails, each rail jolts when hit |
| Space between | spring apart | boxes start squeezed together and fly out onto their rails |
| Vessels / containers under pressure (amphora) | squeeze + pop | the sides pinch in ≤.7px, the lid pops straight up and tumbles (overflow visible), `__fx` air puffs escape and fade, the lid drops back on |
| Angles / hinges / things that open (angle) | opens | an `__fx` stand-in leg swings up around the corner from lying flat; the arc reveals from its far end with the **same** easing |
| Distribute center, side ticks (vertical) | springs | each box hangs between spring ticks anchored to the walls; the ticks `scaleX` from their wall end, one compresses while the other stretches |
| Tools being used (anvil) | in use | an `__fx` hammer appears raised, swings from the hand and strikes twice; sparks flow off each blow; the anvil dips ≤.6px and rings, the base thuds |
| Food (apple) | bite | mask circles plus a clipped concave `__fx` edge snap open; the bite holds while hovered |
| Hanging things (anchor) | sway | rotate around the hanging point (view-box origin), a few shrinking swings ending on an ease-out |
| Camera iris (aperture) | iris | the blade group rotates 60° (6-fold symmetric, so it ends identical) while scaling down and back up |
| Antennas / receivers | signal | the elements sway on their base in a staggered wave |
| Vehicles | drive | the body bumps (wheels stay planted), lights flash with `steps(1,end)` |
| Glyphs / letters (&) | handwriting | draw the main stroke with an ease-in-out, then the flick; doubles clone out from behind |
| Windows | open / focus | zoom open + ruled bars; traffic lights pop in sequence; symbols act on the window (minus minimises, plus grows, x shakes) |
| Boxes with lids (archive) | under pressure | like amphora: the box squeezes, the lid pops off and tumbles (overflow visible), `__fx` puffs curl out of the seam; "down" drops the arrow in through a mask under the lid; "up" punches the lid off from inside; "x" rattles, then the X is *stamped* (scale 2.6 → 1, rotate, fade in) and squashes the box |
| Big arrows | travel through | wind up, zoom off into the distance the way they point (shrink to .12 while moving 7px), swap sides while invisible, rush back in growing, squash as they brake. Never cross the frame edge |
| Arrows with a dash / bar | launch | squash toward the dash, shoot away, the dash kicks back and twangs (stretches along its length) |
| Plain arrows | thwack | drawn back 2px, flies 3.8px the way it points and sticks (3.4px), quivers 9° → −5° about its tip (inner `__quiver` group, origin at the tip), eases back. Two swings, no more. Nothing else may use the stuck-arrow quiver |
| Sort arrows (0-1, a-z…) | juggle | from rest the pair is shuffled out of order, then juggled back side by side (scaled .8, offset in x, spinning ±25°) into order; the arrow pumps |
| Arrows from a line | reload + release | the arrow is sucked behind the line (mask) only until its tip peeks out (never an empty frame), the line twangs as it lets go, the arrow shoots back out fast, squashes and rocks to rest with ease-in-out |
| Furniture (armchair) | flopped into | the seat squashes hard (origin at the leg tops), legs splay from their tops, `__fx` dust at the feet, ease back up. No rocking afterwards |
| Screens / devices (whole object) | powers on | the screen flickers on with `steps(1,end)`, the content blooms out from the centre, the frame gives a small kick (≤1.1) and eases back |
| Symbols stamped on (x, check on a box) | stamp | the symbol falls from `scale(2.6) rotate(-25deg)` with an ease-in, the base squashes on impact, the symbol eases to its size |
| Sort by size (narrow-wide bars) | tape measures | each bar is tugged (`scaleX` 1.1 from its left end), snaps back into it (dash offset 0 → 1.1, fast ease-in, staggered), the arrow jolts per snap, then the bars are pulled out again (offset → 0) and ease into their lengths |
| Arrow to a dot | spring plunger | shaft `scaleY` from its top (view-box origin) with the head translated by `length × (s − 1)` on the **same** easing so they stay joined: coil .75, strike 1.17; the dot squashes `scale(1.7, .5)` from its bottom and `__fx` ellipse ripples expand and fade |
| Arrow to a line / wall | trampoline | hide the line with `steps(1,end)` opacity and swap in two `__fx` halves that rotate about the line's outer ends (±13°) so it sags into a V under the landing arrow, flings it back, second smaller landing |
| Two opposite arrows (down-up, left-right) | revolving door | the icon is 180°-symmetric: wind back, spin to 192° while scaling to .78 and back, then a `steps(1,end)` segment jumps 180° → 0 (identical image), decelerating into it with no overshoot; then each arrow crouches .8px and shoots 2.2px the way it points, the second 40ms later |
| Badges (`badge-*`) | seal stamped into wax | `__seal` group (view-box 12 12) holds the badge **and** the symbol: lift `scale(1.07) rotate(-5deg)` by 200ms, slam to `scale(.84)` at 280ms (fast ease-in), one ease-out back to rest by 625ms (the old jiggle was removed); four `__fx-tick` impact lines draw outward from the corners and fade (280–520ms). The symbol beat follows and must mean something: check wiped while lifted and re-ticked; ! rattles like an alarm about its dot; currency signs spin like a coin on the spot (wind back 25° and shrink to .9, whirl and decelerate into -360° then `steps(1,end)` to `none`, no overshoot). Other symbol beats so far: i hops its dot-head off the stem; minus is a plucked string (two `__fx` halves rotating about the line's ends, so they always meet); percent's slash half-retracts and re-slices, knocking the dots apart; plus is built bar by bar from a dot (centred dash) and twisted home; ? tilts its head; X is re-slashed and shakes "no". No hop: the user rejected the jump. Plain badge .85s, with a symbol 1.1s. Never spin the badge itself: the outline is rotationally symmetric, so a spin is invisible |
| Audio bars (`audio-lines*`) | beat drop | each bar shrinks to a stub with a **centred** dash (`dasharray f 2`, `offset -(1-f)/2`) so the round caps stay round, overshoot with `scaleY(1.15)`, staggered outward from the tallest bar. Symbol variants: the symbol leaves and the bars it cut or cramped heal into whole `__fx` stand-ins (swapped with `steps(1,end)` opacity as the slash or X clears them), the beat plays, then the symbol returns and each bar is cut back to its Lucide pieces at the moment it is reached and shudders dead (`scaleY .78 → 1.05 → 1`). Never let cut pieces dance while their gaps no longer line up with the slash |
| Single-path shapes that must deform (`audio-waveform`) | stand-ins on shared variables | swap the path for `__fx` arcs and straight runs; drive each hump with a registered `@property` number animated on the root, and compute every piece's `translateY`/`scaleY` from those variables in `calc()`, so joints stay exact at every frame. Write the `syntax` as `"\\3C number\\3E"`: a literal `<number>` inside an svg `<style>` is parsed as a tag in server-rendered HTML and kills the whole stylesheet |
| Round-bottomed things (`bangladeshi-taka`) | roly-poly | rock about the centre of the round bottom with `translateX(r × θ)` in the **same** keyframe (r = bowl radius + stroke), so it rolls instead of pivoting; loose parts (crossbar) flail a beat behind |
| Bars that lock (`ban`) | deadbolt | the bar slides back along its own axis out through the ring, trembles, shoots home past rest so it pokes through, and the ring stretches along the bolt (`rotate(45deg) scale(a,b) rotate(-45deg)`) |
| Things in water (`ball-wave`) | buoyancy | mask the floater with a shape whose edge *is* the water line, push it 4px under, release so it shoots up (spin the inner pattern), `__fx` drops spray from the crest, bob |
| Strings / straight symbols that vibrate (`badge-minus`) | pluck | hide the line with `steps(1,end)` opacity, two `__fx` halves rotate about the outer ends (±20° → damped) so the centre sags into a V and twangs |
| Money (`banknote-arrow-*`) | stack of bills | One whole `__fx` bill (rect, circle, dots, each carrying the fx class) sits behind the front bill under an even-odd **clipPath** cut .5 bigger than the front bill (incl. the symbol notch); a luminance mask let ~6% of the hidden ink through as a grey ghost. It travels along the arrow, dropped in from above or pulled off and flown out the top (thinning out as it leaves, never blinking). Rejected for plain/check/x after two redesigns: a tossed bill read as a sway, a fan in the frame was a sliver, a fan out of the frame read as a hat or roof at 24px |
| Scanned codes (`barcode`) | laser scan | a thin (1px) `__fx` line flicks on clear of the bar tips, sweeps down and back to the middle, zips shut with `scaleX(0)`, then the bars jolt once together (beep). A per-bar ripple read as an equalizer |
| Heavy upright containers (`barrel`) | heave and thud | rotate about a bottom rim corner using a fixed bottom-centre origin plus a computed offset (`translate(d(1−cos θ), −d sin θ) rotate(θ)`), teeter, crash back past upright onto the other rim, squash flat, loose hoops jump. Hoops sliding inside a still barrel was invisible |
| Thrown balls (`baseball`) | catch | depth trip along a visible arc: lobbed off up-right shrinking to ~.42 (no smaller), fired back spinning the seams, overshoots to 1.08 as it smacks in, corner impact ticks. Centred shrink-and-grow reads as a pulse |
| Hanging bells (`bell*`) | rung pendulum | swing about the dome top (`12px 3px`), ±9.5° at most; after the yank each swing leaves fast and slows into the turn; the clapper is flung *outward* at every turn (relative angle ≈ 1.7·θ(t−45ms), tanh-clamped to 17°) so it visibly whacks the lip, and a nested shiver group jolts ±2.4° per strike. Variant symbols are the *cause*: the dot hops and lands, the plus is pressed like a button, the check's long stroke flicks back out. bell-ring's arcs are speed lines: wiped back on the yank, then the arc on the side the bell swings toward redraws from its top end at each turn while the other is wiped. bell-minus is the opposite cause: the minus is jabbed 2.6px into the ringing bell along its own axis and the ring stops dead. Rejected: sound arcs with ghost/ripple copies (smudges), a shrinking minus (invisible), an electric gong drawn double to show the buzz (read as blur) |
| `-off` with a slam (`bean-off`, `beef-off`, `beer-off`) | attempt, slammed | slash retracts, `__fx` patches heal the cuts, the object's attempt is big (a real hop, a high lift, a full swing back), the slash redraws in ~70ms exactly as the object slams back to rest, then the whole sign is *held* squashed ~160ms with a shiver before it lets go. A one-frame thud read as a blip |
| Beds (`bed*`) | making the bed | front views: fluff the pillow block *in place* from its bottom edge (squeeze `scale(1.12,.78)`, puff `scale(.94,1.15)`, repeat smaller) in a nested group that rocks ±3°; only the pillow squashes, the frame thuds ≤.6px on the last squash. Lifting the pillow off read as the headboard jumping off. Side view: the mattress, base and pillow line rotate rigidly about the headboard joint, are hauled up by the foot and dropped; one leg bounce, the post rattles. Rejected: a breathing swell and a flop (jelly pulse), z props (specks) |
| Bounced balls (`basketball`) | dribble | shrink to .86 about the floor point (12 23) to buy vertical room, slap down into `scale(1.02,.66)`, rebound stretched, a softer second dribble; only the seams rotate |
| Inflatables (`beach-ball`) | slap | squash along a diagonal with `rotate(45deg) scale(a,b) rotate(-45deg)`, ease back (no jiggle), and spin only the band half a turn in one decelerating sweep (`steps` back to `none`, it is 180°-symmetric) |
| Liquids in glass (`beaker`) | swirl | swing the glass from the rim (origin at the rim centre) a few shrinking swings ending on an ease-out; the liquid line counter-rotates about its own centre with a lag so it stays roughly level and sloshes up the far wall |
| Typography lines (`baseline`) | snap to line | the letter is pulled up off the line and dangles tilting, the line strains up, the letter is yanked down feet first and rides the line down as it gives |
| Tubs and taps (`bath`) | run the water | the spout mouth coughs (rotate ±30°), a dotted `__fx` stream flows (`dasharray .1 .34`, offset running negative), the tub settles, `__fx` bubbles rise above the rim, swell and pop with `steps` |
| Batteries (`battery*`) | charge cells | bars drain toward their bottom and refill from it with `pathLength` dashes (sign of the offset depends on which end the `d` starts), overshooting `scaleY(1.3)` from the bottom; the cell jumps (vertical only, the terminal sits on the right edge) and the terminal flicks taller. Symbols: the dead one is shaken and its last bar holds then drains; the bolt strikes back in whole and crackles; the ! leaps out through the top gap; the plus recharges stroke by stroke |
| Push-button devices (`bell-electric`) | press and ring | the button shrinks uniformly toward the point where its wire meets it (so they never part) and is held; one travelling dash gap runs down the wire; the gong is shrunk to .93 about its mount and rattles ±12° in four hard strikes ~80ms apart (a circle's rotation only shows as a sideways shift, so it must be big); the sound arc is kicked out and dash-redrawn on each strike |
| Money (`banknote`, `-check`, `-x`) | minted | the medallion is lifted *up* off the note (translateY −2.5, ≤1.2×), struck back down to .84× with a fast ease-in, the note jolts 1px and eases back, the dots (stand-ins, the Lucide path is one) pop on one after the other; check = pulled back and flicked out, x = snatched off early and stamped back, then the note shakes "no". A 1.6× swell read as a zoom pulse |
| Glass, windows (`balcony`) | sun glint | two bold solid `__fx` streaks (≥1.4 wide, butt caps) in a clipPath of the panes inset from the strokes; creep in, ease back, whip across with a fast ease-in. Nothing else moves: the railing's damped "ting" was rejected as a gratuitous bounce |
| Muscles (`biceps-flexed`) | swell | grow the muscle curve about its attached end (scale ~1.5 and turn it into free space), with `stroke-width` set to 2/s so its weight holds; stretching a shallow arc away from its chord turns it into a pointed tent. The big outer dome reads as the shoulder: never bulge that |
| Glyph sets of twin parts (`binary`) | dial shuffle | an outer group orbits the centre with a steps jump at 180° + overshoot (the twins are translations of each other); each part counter-rotates about its own centre with exactly negated keyframes so it stays upright; an inner group shrinks parts mid-orbit so neighbours never touch |
| Radial n-fold symbols (`biohazard`) | burst and suck back | per-part `--x/--y` radial unit vectors and one shared `translate(calc(var(--x)*k), …)` keyframe push the blades out ~2.4px while the sign scales to .85 on the same stops so the tips stay inside; sucked back in past rest with a thump. No rotation: a spinning trefoil reads as a shuriken |
| Thrown objects (`bone`) | fetch | wind back, fly along the diagonal shrinking to ~.45 while spinning a multiple of the shape's symmetry, come back growing, swap to `none` with `steps(1,end)` on landing, then bounce, rock and impact ticks off both ends |
| Explosives (`bomb`) | blow up and replace | fuse starburst + rising tremble and swell; at the peak the body vanishes with `steps(1,end)` and a jagged pow star plus thick blast lines fill the frame (overflow visible, never an empty frame); a fresh copy then slams in like ban's stamp (huge and tilted, fast ease-in, ticks, eases back) |
| Mined / struck objects (`bitcoin`) | pickaxe | an `__fx` pickaxe (crescent head, both points toward the hand, stroke-2 handle) swung about the hand from outside the frame, strikes an outer shoulder twice (anvil timing); the target is knocked ≤1px and tilted away, dash sparks fly outward, then the reward (a hop and a solid 4-point glint) lands at rest |
| Wireless symbols (`bluetooth*`) | broadcast | the full-height rune can't hop or squash (jelly), so it recoils rigidly (rock ±5° about its centre) like a transmitter; one solid `__fx` arc per side is reused for each pulse (never two on one side), rolls ~2px out and is erased with a dash instead of fading. connected: the dashes slide out whole and slam back in to pair; searching: the real dot and arc are knocked out by each pulse; off: the slash knocks the rune over rigidly and the waves vanish |
| Motor appliances (`blender`) | motor hum | jar rattles evenly (±3.5° about the top of the base, ~120ms swings, ease-in-out) with a ramp up and a long wind-down; the liquid tilts ±18° lagging; a one-path lid+handle is split into `__fx` stand-ins (swapped with `steps(1,end)` opacity) so only the lid hops twice. ±5° irregular jitter read as chaotic, ±2° as nothing |
| Cords and pulls (`blinds`) | pull cord | the knob translates while the cord `scaleY`s from its top with the same easing per segment so they stay joined; the pulled parts bunch toward their stop without touching; on release they fall back staggered from the farthest one, each with its own landing bounce |
| Things on a post (`birdhouse`) | springy inverted pendulum | an outer group rotates about the post base (.3θ), an inner group about the post top (.7θ); about two sways ending on an ease-out; the roof lags the box with an eased delay |
| Tape spools (`cassette-tape`) | fast-forward and rewind | the reels are circles, so nothing spins: one pack shrinks to a thin hub ring (scale .65, stroke 1.2 so it keeps a hole) while the other swells to fill the window a unit clear of the frame (scale 1.5, stroke-width 2/s); the tape line rotates about its middle to stay on both reels' bottoms, then it all runs back. A dash pattern round the reels to show spin read as blur |
| Gates and doorways (`castle`) | portcullis | an `__fx` grille (one path: two bars and a rail, stroke 1) clipped to the inside of the arch drops out of the arch top with a fast ease-in and crashes on the threshold; the building takes a rigid .7px jolt; it is winched back up in three steps and hidden on the last frame |
| Animal faces (`cat`) | eyes lead, head follows | the eyes snap 2u to one side and hold, a beat later the head turns after them (rotate ~11° about a point high in the head so the ears stay in frame, the face group slides 1u toward the turn), then the eyes snap back and the head eases straight. 1u eye darts and three reversals read as a wobble |
| Mounted cameras (`cctv*`) | surveillance sweep | rotate the body about the exact point where it sits on its arm (so the joint never opens), slow ease-in-out up and down (−10°…+14°), snap back and blink the light with `steps(1,end)`; the -off heals with `__fx` patches, starts the sweep, and is back at rest before the slash reaches the first cut |
| Bar charts (`chart-bar*`, `chart-column*`, `chart-no-axes-column*`) | live data | bars change *value*, never vanish: each bar is a dashed `__fx` stand-in (pathLength 1, path a little longer than the largest value so no dash is exactly 1, dash length = value) swapped in with `0%, 99.9%` opacity keyframes; rounded bars are split into a fixed end, a moving cap (translate) and two dash-length sides on the same stops. Plain: staggered jump to new values with a .8 counter-move, hold, back. Increasing: sink to the shortest, then climb back one after another, crouching first. Decreasing: rise to the tallest, then fall back one after another with a fast ease-in, the shortest last. Stacked: the upper segment rides on the growing lower one at its own size. Rejected: levelling to the middle value and back (the climax was the rest shape), a 0.7px chart jolt (read as a tilt), dividers sliding inside a fixed outline (invisible). `vector-effect: non-scaling-stroke` is no use: it sizes the stroke in screen px |
| Candlestick charts | live candle | the body's close moves inside the day's range (body stand-in, top cap moving), the upper wick a dashed stand-in whose two ends follow the high and the body top (`dasharray` and a negative `dashoffset` on the same stops); the rally pushes the high up 1u. Sliding the whole body along the wick swallowed the wick and bumped the caps |
| Line charts | price slips and rallies | split the polyline at a vertex into stand-ins (round joins = round caps), turn only the last leg about that vertex: slow sag ~60°, then a fast rip back |
| Node graphs (`chart-network`) | drag a node | translate one node; each link is a stand-in pinned at its fixed node that rotates about that end and stretches by dash length, keyframed at the node's stops (angles computed per stop; error < .25u, hidden in the node's stroke) |
| Pie charts (`chart-pie`) | exploded slice | the slice is pushed into the pie (~1.3u), then pops out along its bisector past the frame edge (`overflow: visible`, ~3u) while the rest gives only ~.7u the other way; hold, slide back in. Moving both parts equally read as the whole pie drifting, and ~1.4u each way read as a wobble |
| Radar charts (`chart-radar`) | re-scored | the outline is five stand-in edges (round caps = round joins), each pinned at a corner, turned toward the next and dash-length = distance; corners travel along their spokes: a uniform pull-in to half (exact on two stops), then each corner shoots out to its score in turn, sampled every 2% with linear timing |
| Curves read by a cursor (`chart-spline`) | hover readout | a solid `__fx` dot (≥2× the line width) rides the curve with `offset-path` (the same curve in absolute coordinates, `offset-anchor: 0 0`, `transform-box: view-box`), pops in at the start, pauses on the peak, shrinks away at the end. A masked gap round the dot cut the curve into pieces |
| Ticks (`check*`) | pressed and flicked | the long stroke is pulled back into the corner (dash offset; check the `d` direction) while the tick dips ~2u and tilts 5°, a short hold, then the stroke is flicked out fast as the tick kicks up-right ~1.5u and eases back. Siblings: double tick = the second flicks right after the first (a short tick is only pulled back part way, or it is a speck); over a line = it presses down to just short of the line, which stays still (a rigid line dip read as a tilt) |
| Dropdown chevrons (`chevron-down`) | toggle | wind back ~18° the other way, swing 180° about the box centre to point up, hold open, swing back; the counter-turn is the anticipation (a 1.6u dip the way it points was invisible) |
| To-the-start / to-the-end chevrons (`chevron-first`, `chevron-last`) | smack into the end stop | wind back 3u, rush at the bar (stretch 1.08), squash `scale(.84,1.06)` about the tip for only ~30ms while the bar is knocked 2.4u, spring straight off; a contact held ~100ms reads as a "K" |
| Expand/collapse chevron pairs (`chevrons-down-up`, `chevrons-left-right`, `chevrons-from-axis-*`, `chevrons-to-axis-*`) | toggle to the opposite icon | each chevron swings 180° about its own box centre (which lands exactly on the twin icon), mirrored and 50ms apart, with chevron-down's −18° counter-turn and hold; the sweep radius exceeds half the frame, so a wrapper lifts each chevron ~.6–.9u toward the middle at the instant its arm passes the edge (time it from the sampled angle). Turning both at once collides in the middle |
| Disclosure / back chevrons (`chevron-right`, `chevron-left`) | open a tree row / go back | right: quarter turn to point down (lands on chevron-down); left: a half turn read as "flip" and a quarter turn down as "expand", so it draws back 2u and dashes 5u left with a stretch, holds, eases home |
| Double chevrons pointing one way (`chevrons-down`, `-left`, `-right`) | march on | the lead runs 3u solid then fades by 4.5u, the rear steps 7u into its place, and an `__fx` third chevron slides in 4u from behind while the lead goes; `steps(1,end)` hand-back at 99.9%. With only two paths the pair drops to one chevron or the fades overlap into a ghost. Batch 24 tried it slower (1.1s), then as a rigid belt sampled every 2% with the new chevron fading in only 5.5u behind the rear one: four blind reviews still saw only a one-frame flick padded by idle time, so `chevrons-up` was dropped and the family needs a new idea |
| Arrows in a closed ring (`circle-arrow-*`) | through the window | the ring is a round window: the arrow draws back 1.6u, shoots 15u the way it points and slides out under the rim while an `__fx` copy slides in from under the far rim (both masked to a circle of r 9.6, just inside the middle of the ring's stroke, with the ring drawn over them, so they slip behind the rim; with the arrow drawn over the ring the heads piled onto the rim as lumps); `steps(1,end)` hand-back at 99.9%. The ring is empty except for nubs for ~40ms |
| Arrows leaving an open ring (`circle-arrow-*-exit`) | way out | the arrow is drawn slowly 6u back along its line until its head is inside the ring, holds, then shoots out through the gap to its corner and stops dead; the corner is on the frame edge, so no overshoot or squash there |
| Balls with a motion trail (`circle-bounce`) | the bounce again | the ball's centre rides the trail's last leg (stopping where its bottom meets the frame's floor) and the leg's continuation to its rest place, falling back with a quadratic ease-in and rising with a quadratic ease-out, squashing ≤1.16 on the floor; the trail's dash end is kept at the ball's centre and a mask hole that moves and squashes with the ball hides the trail inside it, so the trail always runs into the ball's edge; sampled every 1% (linear). An offset ball path with the trail cut short of it read as two separate animations |
| Smoked things (`cigarette`) | tap off the ash | the stick turns about the fingers low on the filter (so its far end never passes the frame edge) in two downward taps; the ash shares the turn exactly until it breaks off at the bottom of the second tap, then keeps that tilt and falls 3.4u fading; a new ash grows from `scale(0,.4)` at the ember; smoke wisps flow upward (`dasharray 1.05 1.2`, offset → −2.25, so no cap dot when empty). -off: the slash heals the cut, strikes as the stick is lifted for a second tap and snuffs both wisps off the top; the stick is level before the slash reaches the cut |
| Chevrons in a round button (`circle-chevron-*`) | toggle / back-next | up and down are accordion toggles: chevron-down's −18° counter-turn and 180° swing about the ring's centre (it lands on the twin icon), hold, swing back. Left and right are back/next buttons: chevron-left's draw-back 2u and 4u dash with stretch and squash, stopping 2u short of the ring. A half turn on left/right read as "a back button that turns into next" |
| Double chevrons in a ring (`circle-chevrons-*`) | skip ahead (ram) | the back chevron winds back 2u, rushes 3.9u into the front one (stretch 1.08 about its tip) and stops ~.9u short of touching it (closer blurs into one thick chevron at 24px); the front one is knocked 1.6u (2.4u fused it with the ring) and both ease back. Replaces the failed one-slot march |
| Dashed rings (`circle-dashed`, `circle-dot-dashed`) | made real | eight `__fx` gap arcs, one from each dash's end to the next dash's start on the same circle (r 10), drawn from their start (offset 1.05 → 0): at length 0 the cap hides inside the dash's own cap, so no stand-in swap is needed; hold the solid ring, then retract. -check: the tick flicks first and the flick seals the ring (closing the ring first left the tick causing nothing) |
| Progress rings with a fading tail (`circle-fading-*`) | loaded, then done | the ring (all pieces on r 10 round the centre) winds back +22° and whirls −360° the way the tail trails (anticlockwise), then jumps to `none` (identical); the symbol beat lands once it stops: the tick pulled part way back (offset −.42, not −.6875, or it is a speck) and flicked out, the arrow crouches and shoots up 1.9u (3u fused its head with the arc), the play triangle is cocked 2u back and kicks 4u forward (a 1.5u kick read as a nudge) |
| Coins (`circle-dollar-sign`, `circle-euro`, `circle-pound-sterling`) | struck | the sign is pressed, lifted and tilted −14° **at its own size** (any growth read as a zoom pulse), hangs, and is struck down .8u below its place squashed `scale(1.08, .84)` and held ~60ms before easing back; the $ has under 1u to rise, so the tilt carries its lift; the £'s tall hook allows 1.5u (1.45u clear of the rim). A one-frame squash was barely seen |
| Alerts in a ring (`circle-exclamation-point`) | jump to attention | book-exclamation's crouch, leap and slam about the stem's bottom, with the leap kept ~1.8u under the ring (0.8u fused at 24px) and the slam knocking the dot down 1.4u |
| Ellipses (`circle-ellipsis`) | typing | the three dots hop 3.4u one after another from the left, twice (bot-message-square's typing wave) |
| Lettered round buttons (`circle-letter-*`) | tapped (selected) | the letter is pushed in (`scale(.8)`, .6u down); as it bottoms out an `__fx` disc (fill currentColor, r 10.5, under the ring) jumps to r 6.9 in one step and spreads to the rim, the letter knocked out of it in reverse (the disc is masked by a copy of the letter, the letter by a copy of the disc: XOR, so they never overlap); hold ~250ms, then a hole disc jumps to r 8.2 (1.5u off the letter) and opens to the rim, so the letter turns back at once and the thick rim thins away. Any disc edge that sweeps across the glyph leaves it half in ink and half out, which read as broken H, K, M and L; an -off whose slash crosses the flooded button made the reversed cut P read as a B (`circle-letter-p-off` dropped) |
| Dial gauges (`circle-gauge`) | revved | the needle turns about the hub: sinks back 180° anticlockwise to zero, rests, then is floored and sweeps clockwise past its reading 24° into the end of the dial (the stop), kicks back 13°, hits it again and eases home; its tip (r ≤ 10.9) stays inside the ring's stroke band, so with the ring drawn over it the tip slips under the rim wherever the dial is closed. A 9° shiver inside the gap couldn't be seen |
| Plus in a progress ring (`circle-fading-plus`) | tap, then load | the plus is the cause: both bars drawn in to half length (centred dash) while the ring winds back, and their snap back out starts the whirl. Shrinking and regrowing the bars *after* the whirl read as a scale pulse in two rounds, with or without an overshoot |
| Plus and minus buttons (`circle-plus`, `circle-minus`) | accordion toggle | each turns into its twin: the plus's upright winds back 16° and *falls* a quarter turn (ease-in) to stop dead on the crossbar, holds, swings back up; the minus raises an `__fx` copy of its bar (exactly on it at frame 0, so the swap is invisible) a quarter turn, fast off the line, and lets it fall back flat. Land at full speed: easing into the overlap left a lumpy, nearly-merged bar on screen, and a copy winding back a few degrees off the minus read as one wedge-shaped bar |
| Lists in a round window (`circle-list`) | flicked scroll | the rows wind down 1.5u, then scroll up a uniform three rows (12u) over ~650ms with a gentle ease-out; `__fx` rows wait below. No mask: each row (bullet + bar) fades *as one piece* by its distance from the centre line (solid ≤ 6u, gone by 7u), with opacity keyframes sampled from the scroll's easing every .5%. A hard mask at the ring left slivers fused into the rim; a radial-gradient mask made grey smudges; a 6u page gap and a narrow solid band dropped frames to two rows and read as blinking |
| Figures in a ring (`circle-person-arms-spread`) | star jump | crouch (body .8u down, arms dropped 22°), spring 1u up with arms raised 25° about the neck and legs kicked 24° about the hip, hang, land with a .8u dip and straighten; Lucide's joined arms and leg+torso are swapped for exact split stand-ins with `steps()`; at 30° the hands crowded the head |
| Piles of balls (`circle-pile`) | topped off | the top ball is pressed .4u into its notch, lifted 1.9u (the pile fills the frame; a lift out of the frame was rejected as a plain hop leaving the icon), hangs, drops with an ease-in and lands with a rigid .6u dip while the two balls under it are wedged 1.6u apart, held, and roll back. An oval squash on landing read as rubber |
| Slashed rings (`circle-off`) | heal and re-cut | calendar-off's pattern on the ring: the slash retracts into its start (dash offset), each gap is filled by an arc of the same circle shown with `steps()` at the eased moment the tip passes the crossing, the whole ring holds, then the slash swipes back and each cut opens as the tip reaches it |
| Film slates (`clapperboard`) | action! | the stick turns about its hinge corner (view-box origin `3px 11px`): a 3° lift, a fast ease-in slam of exactly the angle Lucide draws it open at (16.2°) so it lies flat on the board, a 1u jolt of the whole slate, a held beat, then it is lifted back open |
| Things with speed lines (`circle-speed-lines`) | zoom | the body's front is on the frame, so it only backs up (3.5u) while the lines `scaleX` back into their far ends to make way, then it lunges home and the lines shoot out 1.25x one after another. Streaming dashes along 4u lines broke them into dots |
| Rating stars (`circle-star`) | starred | the star is pushed down and tipped back 14°, and as it springs upright an unstroked `__fx` copy under the outline grows from its centre to fill it solid; holds, then shrinks back into the middle |
| Busts in a round frame (`circle-user*`) | peekaboo | the bust is masked to the ring's centre line (r 10, where its shoulders end, so rest is untouched) and ducks right out with an ease-in, ~50ms gone, then the head rises to peek over the rim cut off by it, and the bust pops up. A whole head resting on the rim and sliding read as a ball in a bowl |
| Circuit boards (`circuit-board`) | powered up | an r 2.5 `__fx` bead per trace rides it with `offset-path` (the trace reversed, starting 14% in so it never sits on the border, carried on to the pad's centre); the pad's `fill` switches on in one step with a 1.1x pop as it swallows the bead; both switch off together |
| Wall clocks (`clock`, `clock-1` … `clock-12`) | time-lapse | Lucide draws both hands as one path: hide it (`steps(1, end)` opacity, back on when the hands are home) and turn two `__fx` stand-ins (`M12 6v6` and the hour segment, round caps meeting at the hub) about `12px 12px`: the long hand 720° and the short hand 360° on the **same** easing (`cubic-bezier(.3, 0, .4, 1)`, 1.2s, home at 85%), so they stay geared 2:1. No wind-back: 14–18° was invisible at 24px and on clock-11 closed the hands into one stroke. Peak ≈ 25°/frame reads smooth |
| Clocks with a corner badge (`clock-arrow-*`, `clock-plus`, `clock-check`, `clock-exclamation-point`) | control, then time-lapse | the badge is the control and the hands answer it: arrows jab the way they point and plus bars are tapped (two-thirds, held ~120ms; half read as a speck) and the release starts clock's geared whirl, forward for up/right/plus, backward for down/left; check and ! act as the hands land. The arrow sits inside the long hand's reach, so the hand stand-ins are masked by a halo round the arrow (stroke 3.6, moving with it); the arrow can only travel ~1.2u in and .9u out (more runs into the short hand, the ring's ends or the frame edge), so its jab is ~1px at 24px and the spin carries the icon |
| Rain under a cloud (`cloud-drizzle`) | drizzle | each column is one dashed `__fx` line (real units, `dasharray 1 4`, offset lined up on Lucide's drops) whose dashes run down it, growing out of its top just under the outline and shrinking into its foot; all columns at once so the rest stagger holds. Fades read as smudges, stretched streaks as rain bars, and staggering the columns in time lined the drops into a dot grid |
| Downloads from a cloud (`cloud-download`) | dropped out | the arrow is reeled 4u up into the cloud (3u was invisible), hangs, falls under gravity stretched, lands on its tip with a held squash (origin at the tip), and the cloud lifts 1u as it lets go |
| Sky behind a cloud (`cloud-sun`, `cloud-moon`, `*-rain`) | passing cloud | the cloud (and a black copy of its closed silhouette in a `<mask>`, stroke-padded ~1.2u) drifts up across the sun or moon and back; the masked sky body is cut with a `steps(1, end)` opacity once only a sliver is left (the mask's edge runs along the arc and leaves hairlines; a fade shows as a grey smear) and back in 25ms; rays are drawn back into the sun together and shoot out one after another on a slow, even return; rain variants just carry their drops (running them broke 2u drops into hail) |
| Storm clouds (`cloud-lightning`) | strike | the cloud rumbles (±.9px with ±3°) while the bolt (pathLength 1) is drawn up into it; the rumble stops dead, the bolt cracks down in ~40ms, the cloud jumps 1.5u with the clap, and the bolt blinks off and on twice, each blink held ~60ms (shorter falls between frames) |
| Slanted rain (`cloud-rain-wind`) | gust | each streak rotates about its top where it leaves the cloud: a lull (−8°), a whip 16° over, a flutter while pressed over, a slow swing back; all together (staggered, they cross), and solid (dashed columns read as hail) |
| Brackets with a slash (`code-xml`) | slammed in | the slash is drawn up 2.4u along its own slant (tipping it upright reads as a pipe) and slammed back half a unit past home; both brackets jump 3.5u from the blow. Brackets jammed against the slash read as other glyphs |
| Compasses (`compass`) | knocked off its bearing | the case is jolted 1u and the needle (turned about the hub, view-box origin) swings −85° → +52° → −27° → +11° → home on ease-in-out swings, the last an ease-out; swinging until it settles is the needle's job, so this is not a bouncy ending |
| Old computers with a cursor (`computer`) | typing a command | the screen's cursor mark is the cursor: it blinks (≥70ms), then jumps along in `steps()` while a thinner (1.5) `__fx` text line grows a character behind it (dash offsets computed so line end = cursor − one character), drops a line and types another, and on Enter the text vanishes in one step and the cursor is home. A solid screen flood read as "switched off" |
| Desk bells (`concierge-bell`) | ding-ding-ding | the plunger is slapped flush into the dome three times, masked inside the dome's interior with the dome drawn on top; each slap knocks the whole bell 2px down and it climbs back in whole-pixel `steps()` (sub-pixel jolts smeared the hollow base at 24px) |
| Half-filled dials (`contrast`) | inverted | wind back −24°, swing the half disc 180° about the ring's centre to face the other way, hold, wind back and swing on to 360°, then `steps` to none |
| Bitten food with crumbs (`cookie`) | chomp | swap the bitten outline for an `__fx` whole circle with `steps()` (the crumbs fly in and vanish with the same step), tip it back, then swap back in one step as the cookie jerks and the crumbs spray out of the hole; no mask edge ever crosses the bite |
| Pots with an ajar lid (`cooking-pot`) | on the boil | the lid turns about its low end only *down* from rest (so its knob never nears the frame top), falls shut a pixel above the rim (touching fuses lid and rim into one bar), the pot jolts, and it is blown straight back open; twice. A steam puff at the lid's raised end read as a hook on the lid |
| Stacked sheets (`copy`) | copied | the front sheet is pushed up onto the back one (at a 6u offset the back L lies exactly on it) and snaps the last 4u in one step, holds as one sheet, then snaps 4.6u back out tilted 14° and slides home; any frame with the two outlines 2–3u apart doubles them |

Extend this table when you invent a good new pattern. A row is a *starting point* for a family, not a
license to reuse its physics on unrelated icons: new families need their own mechanism.

## Keyframes

```css
/* ---- expressive building blocks: adapt amplitudes and origins, don't paste blindly ---- */

/* pop: a lid or cap bursts off, tumbles and drops back on (amphora, archive). No hop after it lands.
   fill-box centre origin, the svg needs overflow: visible. */
@keyframes P-pop {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: translateY(-4.5px) rotate(-12deg); }
  48% { transform: translateY(-5px) rotate(8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 100% { transform: none; }
}

/* flop: a body squashes on impact and eases back up, no jiggle (armchair). Origin at the contact point. */
@keyframes P-flop {
  0%   { transform: none; animation-timing-function: ease-out; }
  10%  { transform: scale(.97, 1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  22%  { transform: scale(1.1, .8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { transform: none; }
}

/* stamp: a symbol slams down onto the object (archive-x). fill-box centre. */
@keyframes P-stamp {
  0%, 36% { transform: scale(2.6) rotate(-25deg); opacity: 0; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  40% { opacity: 1; }
  48% { transform: scale(.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { transform: none; opacity: 1; }
}

/* puff / dust: a short __fx stroke that draws out from its source and fades away. Hidden at rest
   (.P__fx-puff { opacity: 0; }), strokeWidth 1.5, pathLength 1, d starting at the source. */
@keyframes P-puff {
  0%   { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  12%  { opacity: 1; }
  45%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}

/* launch: crouch toward a base, shoot away, ease back (arrow-big-*-dash). The base kicks back the
   other way and stretches along its length (twang). */
@keyframes P-launch {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  28%  { transform: translateY(1.3px) scaleY(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%  { transform: translateY(-2.6px) scaleY(1.1); animation-timing-function: ease-in-out; }
  72%, 100% { transform: none; }
}

/* ---- basics ---- */

/* draw: trace a stroke from its start. Needs pathLength={1} on the shape. Use 1.05, never 1: Chrome's
   dash of exactly 1 stops a hair short of the path end, so the last frame is missing a sliver of the end
   cap and it pops back when the animation ends; and with a 1 1 dasharray the next dash starts exactly at
   the path end, so its round cap shows as a dot at frame 0. From the end instead: offset -1.05 -> 0. */
@keyframes P-draw {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  to   { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}

/* flow: the stroke drains out along its direction and refills behind it, so it reads as travelling.
   Use `to 2.1` for flow in the d-path's direction, `to -2.1` against it (one full 1.05 + 1.05 period).
   Needs pathLength={1}. */
@keyframes P-flow {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  to   { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 2.1; }
}

/* rattle: a ringing object. Use view-box origin at the body centre (clock: 12px 13px), .9s ease-in-out.
   Ringing is real oscillation, so it may decay, but it ends on an ease-out, not a ±1° micro-wobble. */
@keyframes P-rattle {
  0%, 64%, 100% { transform: none; }
  6%  { transform: translateY(-1px) rotate(-8deg); }
  14% { transform: translateY(-1px) rotate(8deg); }
  22% { transform: translateY(-1px) rotate(-7deg); }
  30% { transform: translateY(-1px) rotate(7deg); }
  38% { transform: translateY(-.5px) rotate(-5deg); }
  46% { transform: translateY(-.5px) rotate(5deg); }
}

/* bell: a clapper being hammered. fill-box centre, second bell delayed ~35ms. */
@keyframes P-bell {
  0%, 70%, 100% { transform: none; }
  7%, 21%, 35%, 49% { transform: translateY(-1px) rotate(-16deg); }
  14%, 28%, 42%, 56% { transform: translateY(-.5px) rotate(16deg); }
}

/* spin: hands do a full turn while ringing (view-box origin at the clock centre). */
@keyframes P-spin { from { transform: rotate(-360deg); } to { transform: none; } }

/* spin-in: plus symbols. Ease-out (`cubic-bezier(.2, .9, .3, 1)`), no spring. */
@keyframes P-spin-in { from { transform: rotate(-90deg) scale(0); } to { transform: none; } }

/* grow-x: minus symbols (fill-box centre). Ease-out, no spring. */
@keyframes P-grow { from { transform: scaleX(0); } to { transform: none; } }

/* snap: aligning parts. One part from -4px, the other from +4px, ease-out .65s, 80ms stagger. */
@keyframes P-from-up { from { transform: translateY(-4px); } to { transform: none; } }

/* receive: the target catches something with one pulse (airplay's screen). */
@keyframes P-receive { 0%, 26%, 60%, 100% { transform: none; } 36% { transform: scale(1.06); } }

/* rewind + redraw: a stroke that must be "written" starts drawn (seamless loop), is erased back to its
   start, then drawn again. Hidden = offset 1.1 so no cap dot is left at the start. */
@keyframes P-rewrite {
  0%, 7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  20%, 24% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: ease-in-out; }
  54%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}

/* impact: lift, then a gravity drop / push into a wall. Starts at rest (seamless loop) and never leaves
   the frame: compute the lift from the part's top edge. Use translateX for walls. */
@keyframes P-fall {
  0%   { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%  { transform: translateY(-3px); animation-timing-function: cubic-bezier(.4, 0, 1, .6); }
  50%  { transform: translateY(.4px) scale(1.06, .9); animation-timing-function: ease-out; }
  72%, 100% { transform: none; }
}

/* flash: alarm light, steps(1,end). Starts at full opacity so the delayed pre-state isn't dimmed. */
@keyframes P-flash {
  0%, 40%, 80%, 100% { opacity: 1; }
  20%, 60% { opacity: .2; }
}
```
