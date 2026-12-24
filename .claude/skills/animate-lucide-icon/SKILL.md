---
name: animate-lucide-icon
description: How to create high-quality animated Lucide icons in this repo (src/icons/animated/*.tsx). Use it every time you create, animate, redesign, fix or improve an animated icon here — including requests like "do the next N icons", "haz los siguientes", "anima X", "mejora las animaciones", "make it more expressive", or working through TRACKING.md batches. Covers picking the next icons, brainstorming an original idea, designing an expressive animation that means something (anticipation, squash and stretch, follow-through, props), the exact file format, the fidelity/convention check, visually verifying frames in headless Chromium, the frame-by-frame audit (no lines sliced at the frame edge, seamless start and end of the loop), and updating tracking.
---

# Animating Lucide icons (quality bar)

Goal of the repo: every Lucide icon gets a hover animation, shipped as one self-contained React file
a user can copy into their project. Quality beats speed: an animation must make sense for the object,
read clearly at 24px, **never slice a line at the frame edge**, and **leave from and return to the
original icon seamlessly** (it plays once per hover, so both ends touch the static icon).

**The bar is high: every animation should be expressive and original**, a tiny cartoon with a
setup, a punchline and a reaction, that makes someone smile and could only belong to *this* icon. A
correct but timid or generic animation (a nudge, a pulse, a fade, a slide) is a failure, even if it
passes every check. The user has rejected both "samey slides" and "too subtle" batches.

## The newest rule: it has to fit a real web page

The icons are for websites: you hover one, it plays one small animation, once, and that's it. This overrides anything below
that asks for a joke. The user on the hamburger that `menu` used to become: "funny, but it may not fit"; on the toggle that
became night mode: "lovely, but it doesn't apply to every situation".

- The default in `src/icons/animated/` says what the icon **does in an interface**, in all its common uses, and never shows
  the opposite meaning at any frame (a minus is never a plus, a weak signal never shows full).
- No characters, faces, animals, food, costumes or surprise objects on interface icons. Icons whose subject is an object or
  an animal can still have fun (the inchworm on the ruler is a favourite).
- .6 to 1.0s, at most three beats, recognisable throughout, still bold: professional is not timid.
- A good joke isn't thrown away: it goes in `src/icons/playful/<name>-playful.tsx` (class `la-<name>-playful`, component
  `<Name>PlayfulIcon`), and the icon's panel on the site offers it as "Playful".
- Never animate the CSS `d` property: Safari ignores it. `bun run lint-anim` fails on it, and
  `SAFARI=1 bun run critique-sheet x` shows what would be left.
- Models: menu, toggle-left, zoom-in, user, cog, refresh-cw, chevron-down, mail, shopping-cart.

## And it has to be calm: the feedback after that (December 2026)

This wins over everything else in these files.

- **Never snap back.** "When an animation ends, don't let it snap to the original SVG: make it end in the original position."
  The last third flows home: parts travel, draw, wipe or drain and ease out to rest. Ink takes at least ~140ms to leave, state
  changes at least ~100ms to happen, and a stand-in is swapped for the real stroke only when both are pixel-identical.
  `bun run audit-cuts <names>` must show nothing above 12 after 60% of the play, unless the cut is the event itself.
- **Not intense.** The `user` that kept changing identity "moves too much". One main movement, no whole-icon leaps. If it would
  annoy you ten times a day in a nav bar, it's too much. Still clearly visible at 24px.
- **Nothing that looks AI-made.** No smiling mouths, no crude stick arms, no little faces on things that have none. Eyes are
  fine once in a while, not as the default trick. The waving `user-round` and the bearded clock were rejected.
- **An icon never turns into another icon mid-play:** plus must not read as x, info as menu, maximize must not shrink first.
- Loved: user-shield ("perfect"), user-star, the star family, paintbrush, user-cog's robot (slowly enough to see it happen),
  user-round-stethoscope with glasses and heart. Don't redesign them.
- Families share one mechanism: solid badges close inwards from the outline, hold ~200ms and open outwards (circle-check,
  user, shield-check); but don't answer everything with a solid fill, use the object's own action first.

## Where the set stands, and the bar it set

All 2212 icons of Lucide 1.96.0 are animated (December 2026). The work now is improving them, and animating what a new Lucide
release brings (`bun run sync-icons`, then `bun run status`). No icon is dropped: if an ambitious idea fails after
about three rounds, ship the simplest crisp motion that reads.

The user's latest feedback, which wins over anything older in these files:

- **Leaning, swaying, sliding sideways or nodding is never the story.** They called it lazy and cheap, above all
  on people icons ("it's just the head moving"). It can be a small part of a story.
- **Custom to each piece.** Headphones play notes, a microphone gives off waves. Ask what would make someone
  say "of course": bring in a well-drawn prop, change state, fill solid, transform, assemble, emit, reveal.
- **It still has to look good as an SVG:** same 2px strokes, round caps, clean spacing at 24px.

Open these before you start, for the level: `user-shield`, `user-star`,
`paintbrush`, `mail`, `folder`, `battery`, `pencil`, `user-cog`, `letters`. The user's favourites are
`mouse-pointer-click`, `recycle` and `scan-face`: leave those alone.

Families share a base (books, files, folders, messages, calendars, badges, chevrons, square and circle arrows).
When you change one icon, read its siblings and change them too, or it stops matching.

## Workflow (do every step, for every icon)

1. **Pick the icons.** `bun run status` prints progress and the next icons in lucide.dev's canonical
   alphabetical order. Go in that order unless the user names icons. Aliases (e.g. `accessibility`)
   are not canonical, so skip them.
2. **Read the geometry.** `icons/svg/<name>.svg` has the exact shapes. Work out what each shape *is*
   (body, hands, bells, legs, symbol, motion lines…) before designing anything.
3. **Brainstorm, then write the story.** Run the `icon-animation-ideas` skill
   (`.claude/skills/icon-animation-ideas/SKILL.md`) for the icon, family or batch. It picks the
   level of ambition (Crisp / Action / Gag), scores candidates, and rejects both boring and weird
   ideas. Don't write code until it has given a pick for every icon. In short: jot down **three
   different ideas** before choosing (see also *Finding an original idea* below). Throw away the first one if it is a generic verb
   (slide, bounce, pulse, wiggle, fade, nudge). Pick the idea that is most *specific to this object* and
   most fun, then write it as one line: *what happens, in what order, and how does the object react?*
   Examples that shipped: "overstuffed archive: squeezed from both sides, the lid pops off with a wobble
   as air puffs out of the seam, drops back on with a thud"; "someone flops into the armchair: it
   squashes, its legs splay, dust puffs at the feet, it rocks side to side"; "anvil in use: a hammer
   appears and strikes twice, sparks fly, the anvil rings". If you can't say it in one line, the
   animation is not designed yet. If it could be pasted onto another icon unchanged, it is not original.
4. **Build the file** from [references/template.tsx](references/template.tsx). Pick motions from
   [references/patterns.md](references/patterns.md), which has a cookbook of proven keyframes and a
   table of what to do for each kind of object.
5. **Gate it:** `bun run check <names>`. This checks fidelity (the shapes must be exactly Lucide's, in
   any order) and the file conventions. It must pass.
6. **Look at it:** `bun run filmstrip <names>` (use `SIZE=110` for detail, and `TIMES=0,50,...` to zoom
   into a moment). Then **Read `.filmstrip/filmstrip.png`** and critique every row against its story:
   - Frame 0: does anything flash, dim, or sit in a weird pre-state before its delay starts?
   - Direction: does flow (air, smoke, water, signal, arrows) travel the way it does in reality?
   - Sequencing: does the cause happen before the effect (the object reacts, then the symbol is applied)?
   - Last frame: is it identical to the static icon? Run `bun run audit-ends <names>`, which pixel-diffs
     the last frames against the static render; any row flagged `END DIFFERS` snaps visibly when the
     animation ends. Read `.filmstrip/audit.png` (rest | last frame | diffs) to see where.
   - Is the motion readable at small size, or too subtle or too chaotic?
   - **Expressive?** Is there anticipation before the main action, a clear peak, and a reaction or
     follow-through after it? Would the peak frame alone tell you what is happening?
   - **Original?** Does it look like any other icon's animation that is not its sibling? Would the
     user call it "another slide / bounce"? If so, go back to the brainstorm.
   Iterate until every row passes. Never report an animation as done without looking at its filmstrip.
   The filmstrip is shared: another session may overwrite `.filmstrip/filmstrip.png` between your render
   and your Read, so copy it to your scratchpad right after rendering and read the copy.
7. **Audit every frame:** `bun run audit <names>` must report nothing but `OVERFLOW (intentional)`.
   It renders the whole timeline every 16ms and flags:
   - `BLEED`: ink crossing the 24×24 edge, which the svg slices off on the site (a cut cap, half a puff,
     a leg chopped at the border, an arrow sliced while passing through the edge).
   - `START JUMP`: frame 0 differs from the static icon, so every loop begins with a teleport.
   - `END DIFFERS`: the finished animation differs from the static icon, so it snaps when it ends.
   Read `.filmstrip/audit-motion.png` (rest | frame 0 | worst bleed frame with the frame in red | last
   frame) to see where. `bun run audit-ends` zooms into the last 120ms if an end needs more detail.
   Then `bun run audit-cuts <names>`: it finds parts that pop or vanish in one frame in the second half of the play.
8. **Critique before you call it done:** run the `critique-lucide-animation` skill on the batch
   (`bun run lint-anim` + the critique sheet + its checklist) and fix every blocker and major finding.
   For a batch you designed yourself, a fresh subagent running that skill catches more than you will.
9. **Build:** `bun run build` must pass.
10. **Track:** add a batch table to `TRACKING.md` (`# | icon | file | one-line animation | status`) and
   update the batch heading count. `bun run status` must agree.
11. **Commit** with a descriptive message and push. A pre-commit hook refreshes the README's animated
   cards and numbers and adds them to the commit, so don't run `bun run readme` by hand. The user's global rules forbid any attribution or
   co-author lines. The dev server (`bun run dev`) hot-reloads, so the user can check it on the site.

## Design rules

- **Meaning over motion.** Animate what the object does, or what is done to it: clocks ring, bells
  swing from their top, arrows move the way they point, air and smoke leave their source, boxes get
  stuffed, chairs get sat in, anvils get hammered, checks get *drawn*, X marks get *stamped*. Never pick
  a generic bounce because it's easy.
- **Cause, then effect.** Animate the base object first, then the modifier symbol (check/plus/minus/x/
  slash) with a delay of about .3–.45s. For "-off" variants, the slash interrupts the action (the ringing
  stops dead when the slash lands).
- **Families stay consistent, members differ.** All alarm-clock-* rattle the same way, and only the
  symbol beat differs. Share keyframe *shapes* between siblings, but each file still embeds its own copy.
- **Be original. "Slide in from the side" is not a design.** The user rejected samey slides. Give each
  icon its own little piece of physics: pistons, elevators, a seesaw, Newton's cradle, ping-pong,
  springs, buoys, a cork popping, a hammer blow, a camera iris. When siblings differ only by axis
  (horizontal/vertical), they share the physics. When they differ in meaning (center/start/end,
  distribute/justify/space), they each get different physics.
- **Timing:** total .7–1.2s, built as three beats: **setup** (anticipation, ~15–25%), **action** (the
  fast part, ~15–25%), **reaction** (a thud, a puff, the effect landing, then a clean return: the rest). Contrast is what
  makes it lively: a slow wind-up and a fast strike, never one even speed. Return to rest with a
  plain ease-out (`cubic-bezier(.2,.9,.3,1)` or `ease-out`), `ease-in-out` for oscillation, `ease-out` for draws, a
  fast `ease-in` (`cubic-bezier(.6,0,1,.6)`) for falls and strikes, a snappy out-curve
  (`cubic-bezier(.2,.9,.3,1)`) for pops and launches. Stagger related parts by 35–200ms so they
  overlap instead of moving in lockstep.
- **Seamless loop: one play that starts *and* ends exactly at rest**, with no infinite loops in the
  icon itself. The website loops it while hovered (and on mobile while autoplay is on): play, wait for
  the end, rest 1s, play again (`useAnimationLoop` in `src/App.tsx`). So:
  - **Frame 0 is the static icon.** Never start in a pre-state (a hidden stroke, a part parked off to
    the side, an invisible symbol): the loop would teleport into it at every play. *Travel* to the
    pre-state as part of the story instead: the pen rewinds the stroke before rewriting it
    (armenian-dram), the X peels off before it is stamped back (archive-x), the arrow is lifted out
    before it is dropped in (archive-arrow-down) or sucked up behind its line before it is released
    (arrow-down-from-line), the sorted pair is shuffled before it is sorted (arrow-down-0-1). These
    "exits" make the animation more expressive, not less.
  - **The last frame is the static icon.** Anything that changed eases back before 100%: rotations end
    at `none`, scales at 1, opacity at 1, dashes at offset 0 with a 1.05 dash. Ease *into* the rest pose
    (an ease-out that decelerates to zero) so it doesn't stop on a non-zero velocity. That is enough:
    **don't bolt a bouncy ending onto every animation** (see *No bouncy endings by default* below).
  - A play is never cut short when the mouse leaves, so don't design around that.
- **No bleeding lines: nothing is ever sliced by the frame edge.** The svg clips at the viewBox, so
  a stroke that crosses it is cut off on the site. Before writing any translate, scale or rotate,
  compute each part's extremes at the peak of the motion (geometry, ± stroke width 1, × any scale, plus
  rotation swing ≈ radius × sin θ) and keep them within 0–24. Squash and stretch grow the stroke too.
  Small parts have room; full-height parts have almost none, so move the *other* parts, or move by
  scaling instead of translating. To travel "through" the frame (big arrows), don't cross the edge:
  zoom away into the distance (shrink toward a point while moving in the direction) and rush back in
  from the other side, growing. Only when breaking out of the frame *is* the story (a lid popping off,
  a hammer swinging in, puffs escaping) set `.la-<name> { overflow: visible; }` so the part is shown
  whole instead of sliced. `bun run audit` enforces this.

## Finding an original idea

The full procedure (ambition levels, scoring, automatic rejects for weird ideas, families) is in the
`icon-animation-ideas` skill. This section is the short version.

Work through these questions for each icon and write down three candidate stories:

1. **What does it do?** Its job in real life (a clock rings, a fan spins, a key turns in a lock).
2. **What is done to it?** Someone uses it, sits on it, stuffs it, hits it, opens it, presses it.
3. **What could go wrong or be funny?** It is overstuffed and bursts open, jammed and rattles, too
   eager and overshoots, slammed and dust flies, locked and refuses.
4. **What would a cartoon animator add?** A prop or actor that only appears mid-animation (`__fx-`): a
   hammer, puffs of air, dust, sparks, speed lines, a stamp, a ripple, a falling drop.
5. **What is its physics?** Pick a specific mechanism over a generic move: hinge, spring, piston,
   pendulum, seesaw, catapult, rubber band, cork pop, juggling, gravity with bounces, a pressure burst.

Then choose the candidate that is the most specific to this object and the most fun to watch. A good
test: describe it to someone without naming the icon. If they can guess the object, it is original.

**Banned as the whole idea** (they may appear as *part* of a richer story): sliding in from a side,
fading in, a scale pulse, a generic bounce, a wiggle, a small nudge, drawing every stroke in order.

**Variety across a batch.** Before finishing, list the physics used in the batch and in the previous
one (TRACKING.md). Non-sibling icons must not share a mechanism. If two do, redesign one.

## Making it expressive

Use the classic animation principles, scaled to 24px:

- **Anticipation:** move a little the *opposite* way first (wind back 1–1.5px, crouch, squash) so the
  main action reads. Almost every action needs it.
- **Squash and stretch:** squash on impact, stretch during fast motion. Up to ~15–20% along the motion
  (`scale(1.1, .8)` for a hard landing), with the other axis going the opposite way so the volume
  stays the same. Set the origin at the contact point (the floor, the leg tops, the hinge).
- **No bouncy endings by default.** The user called a gratuitous springy tail "wtf" (balcony's
  railing that shivered after the glint). Once the action has happened, the object goes back to rest
  with a smooth ease-out, full stop: no spring easing (`cubic-bezier(.34,1.56,…)`), no overshoot past
  rest, no shrinking wobble (+1.5, −1, +.75, −.5…), no jiggle after a squash, no rebound after a thud.
  An oscillation is allowed only when the oscillation *is* the object's behaviour: a bell or alarm
  ringing, a head shaking "no", a pendulum or hanging thing swinging, a plucked string, a rattle. Even
  then it ends on an ease-out, not a trailing micro-wobble. If you're unsure, leave the bounce out.
- **Follow-through and overlap:** loose parts (lids, legs, handles, stems, dashes) keep moving after
  the body stops, and are delayed 40–120ms behind it. Legs splay, lids hop, stems shiver.
- **Secondary action and reaction:** the rest of the object reacts to the main action: the box thuds
  when the lid lands, the floor line gives under an impact, the dash kicks back when the arrow launches,
  the line twangs (stretches along its length) as it lets go. A reaction is a beat of the story, not
  a wobble added afterwards: don't make a part react if nothing in the story touches it.
- **Exaggeration:** amplitudes that read at 24px are bigger than they feel: rotations 8–30°,
  translations 2–6px, pops of 4–5px with `overflow: visible`, a stamp from `scale(2.6)` down to 1.
- **Props (`__fx-`):** puffs of air out of a seam, dust at the feet, sparks off a strike, a stamp, a
  hammer. They appear only for their beat and are hidden (opacity 0) at rest and at the end.
- **Staging:** one clear peak moment. Don't let three parts do unrelated big things at once; sequence
  them (cause, then effect, then reaction).

Reference implementations at the expected level: `amphora`, `archive`, `archive-x`, `armchair`,
`anvil`, `apple`, `alarm-clock`. Read one before designing a new family.

Expressive still means readable: the icon must stay recognisable throughout, strokes of separate
parts must not pile up into a blob, and every part stays inside the frame unless leaving it *is*
the story (a lid popping off, a prop swinging in).

## Hard rules for the file (enforced by `bun run check`)

- File name = the canonical Lucide name. Exports `<Pascal>Icon` (named and default). The only import
  allowed is a `react` *type* import.
- **Geometry is sacred:** you may regroup shapes in `<g>`, reorder them, and add `className`,
  `pathLength={1}` or `mask`. You must never edit `d`, coordinates or other attributes.
- **Helper shapes:** masks and clip paths go in `<defs>`, and the check ignores them. Give them unique
  ids with `useId()` (sanitised), because two copies of the icon on a page must not share a mask.
  Visible effect shapes that don't exist in Lucide (apple's bitten edge) need a `className` containing
  `__fx-`, and their CSS **must** hide them at rest (`transform: scale(0)` or `opacity: 0`). The check
  skips them, so the rest state is your responsibility.
- The root `<svg>` has the class `la-<name>` plus `la-on` when `animate` is set. Every animation rule
  is selected by both `.la-<name>:hover .x` and `.la-<name>.la-on .x`.
- Part classes are `la-<name>__<part>` and keyframes are `la-<name>-<motion>`. The CSS sits in a
  `<style>` inside the svg, so it travels with the file and can't collide with other icons.
- A `@media (prefers-reduced-motion: reduce)` rule sets `animation: none !important` on every animated part.

## Pitfalls that already bit us

- **`fill-mode: both` + delay shows the 0% keyframe during the delay.** Design the 0% frame as the
  correct pre-state. For example, a flashing light must start at opacity 1, not dimmed (this was the
  alarm-smoke bug).
- **Hidden strokes leave a dot.** A dash that ends exactly at the path's start (offset = dash length)
  still renders its round cap as a dot, which shows whenever a stroke is held fully erased. Use offset
  **1.1** (a hair past the 1.05 dash) for a stroke that is held hidden; 1.05 → 0 is fine for a draw
  that starts immediately.
- **Only set `stroke-dasharray` inside keyframes.** At rest the stroke must be solid. With
  `pathLength={1}`: `dasharray 1.05 1.05` + offset `1.05 → 0` draws from the path's *start*, offset
  `-1.05 → 0` draws from its *end*. For "flow" (a drain-then-refill that looks like travel), animate
  offset `0 → 2.1` for flow along the path direction, or `0 → -2.1` for flow against it. **Never use
  1:** Chrome's dash of exactly 1 ends a hair short of the path end, so the end cap is clipped on the
  last frame and pops back when the animation ends; it also leaves a stray cap dot at frame 0. Chrome
  also mis-measures tiny `a` arcs under dashes (angle's 2px corner): draw an `__fx-` stand-in with the
  equivalent cubic instead. **Check which end the `d`
  starts at** (the first `M`), because Lucide's paths often run opposite to the physical flow (the
  air-vent swirls start at the curl tip, not at the vent).
- **Transform origins:** use `transform-box: fill-box; transform-origin: center` for parts that
  rotate or scale about themselves (bells, symbols). Use `transform-box: view-box; transform-origin:
  12px 13px` (real coordinates) for rotating around a known point such as a clock centre or a hinge.
- **Avoid non-uniform scale on strokes** (`scaleY(.4)` distorts stroke width). Prefer translate or
  rotate, or keep the scale near 1. The exception is short straight lines, like the minus `scaleX(0→1)`.
- **The svg clips at the viewBox, and a clipped part reads as broken** (a tall box sliced into a "U",
  an arrow sliced while passing through the edge, airplay's triangle cut while rising from below the
  frame). Never use clipping as an effect. Masks *inside* the frame are fine for hiding (an arrow
  emerging from behind a line or under a lid), because the cut lines up with a real edge of the icon.
- **"Bunched" or "off-axis" starting states must not overlap strokes.** Overlapping outlines turn into
  a messy blob at 24px, so keep starting offsets small enough that parts at most touch
  (distribute-center uses ±1.5px, not ±3px).
- **Ease-in falls start slow.** A gravity drop spends most of its time near the start position, so
  keep the whole drop at about .5s, otherwise it looks stuck.
- **Stand-ins must match the original exactly on the last frame**, including rounded corners and
  joins: angle's first stand-in had a sharp corner where Lucide's L is rounded, so the corner visibly
  jumped at the handoff. Rotating parts must also end at `none`, not a symmetric angle like
  `rotate(60deg)` (aperture), because the rotated copy rasterizes differently. Blinks must end on, with
  the last "on" a beat before 100%, not exactly at it (ambulance).
- **Props and stand-ins (`__fx-`):** an icon can gain a temporary actor that tells the story: anvil
  gets a hammer that strikes it (with sparks), and amphora gets puffs of air. When a motion needs to
  hinge a part that Lucide drew as one path (angle's L), hide the original with
  `steps(1, end)` opacity and animate `__fx-` stand-ins that match it, then hand back to the original
  path on the last frame. Props that need room may use `overflow: visible`.
- **Props must not read as part of the icon.** A puff that starts at the end of a box wall and curls
  outward looks like the wall flaring out (archive's first version). Start every `__fx-` prop clear of
  the icon's strokes (a gap of about a stroke width), give it a shape the icon doesn't have (a curl, a
  wisp), and make it *drift* away while it fades, so it reads as something leaving. Check it against
  every moving part over its whole lifetime, not just its own peak frame: a slammed lid's corners reach
  out to x = 1 and 23, so the slam puffs go below the seam (archive-arrow-down).
- **Don't detach connected parts.** If the top of an object dips while the legs stay put, it visibly
  separates (anvil's first version). Keep such moves ≤ .6px, or move the connected parts together.
- **Sync what is linked.** Two animations that represent one physical thing (a rotating leg and the
  arc it sweeps) must share the exact duration *and* easing. A spring on one of them breaks the link.
- **Cutting a piece out:** to make something look bitten or broken, a mask circle only removes the
  outline, which reads as a gap ("C"), not a bite. Also draw the concave edge with an `__fx-` stroke
  circle clipped to the object's interior (`clipPath` of the same path) and kept inside the same mask.
- **The filmstrip pads every cell** so `overflow: visible` motion is visible there. It renders each row in one React root, so `useId` masks work there. If a mask effect
  doesn't show up, check the ids before blaming the CSS.
- Nested groups compose: a symbol inside a rattling body moves with the body *and* runs its own
  animation. Use this instead of duplicating motion.
