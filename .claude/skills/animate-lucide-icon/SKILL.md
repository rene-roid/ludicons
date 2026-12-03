---
name: animate-lucide-icon
description: How to create high-quality animated Lucide icons in this repo (src/icons/animated/*.tsx). Use it every time you create, animate, redesign, fix or improve an animated icon here — including requests like "do the next N icons", "haz los siguientes", "anima X", "mejora las animaciones", or working through TRACKING.md batches. Covers picking the next icons, designing an animation that means something, the exact file format, the fidelity/convention check, visually verifying frames in headless Chromium, and updating tracking.
---

# Animating Lucide icons (quality bar)

Goal of the repo: every Lucide icon gets a hover **entry animation**, shipped as one self-contained
React file a user can copy into their project. Quality beats speed: an animation must make sense for
the object, read clearly at 24px, and end exactly on the original icon.

## Workflow (do every step, for every icon)

1. **Pick the icons.** `bun run status` prints progress and the next icons in lucide.dev's canonical
   alphabetical order. Go in that order unless the user names icons. Aliases (e.g. `accessibility`)
   are not canonical, so skip them.
2. **Read the geometry.** `icons/svg/<name>.svg` has the exact shapes. Work out what each shape *is*
   (body, hands, bells, legs, symbol, motion lines…) before designing anything.
3. **Write the story first**, one line per icon: *what does this thing do in real life, and in what
   order?* Examples that shipped: "alarm clock rings: the body rattles, the bells get hammered, the hands
   spin a full turn"; "smoke rises from below into the detector, then its light flashes"; "boxes start
   off-centre and snap onto the axis". If you can't say it in one line, the animation is not designed yet.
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
   Iterate until every row passes. Never report an animation as done without looking at its filmstrip.
7. **Build:** `bun run build` must pass.
8. **Track:** add a batch table to `TRACKING.md` (`# | icon | file | one-line animation | status`) and
   update the batch heading count. `bun run status` must agree.
9. **Commit** with a descriptive message and push. The user's global rules forbid any attribution or
   co-author lines. The dev server (`bun run dev`) hot-reloads, so the user can check it on the site.

## Design rules

- **Meaning over motion.** Animate what the object does: clocks ring, bells swing from their top,
  arrows move in the direction they point, air and smoke leave their source, checks get *drawn*,
  plus signs spin in, alignment icons *align*. Never pick a generic bounce because it's easy.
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
- **Timing:** total .4–1.1s. Use a spring (`cubic-bezier(.34,1.56,.64,1)`) for things settling into
  place, `ease-in-out` for oscillation, `ease-out` for draws, and a fast `ease-in` for strikes.
  Stagger related parts by 35–200ms.
- **One play, ending exactly at rest**, with no infinite loops in the icon itself. The website loops
  it while hovered (and on mobile while autoplay is on): play, wait for the end, rest 1s, play again
  (`useAnimationLoop` in `src/App.tsx`). So never hold an end state: anything that changed must ease
  back before the last frame (apple's bites slide back out and the edge refills), or the loop snaps it
  away abruptly. A play is never cut short when the mouse leaves, so don't design around that.
- **Stay inside the 24×24 frame.** The svg clips at the viewBox, and motion that leaves it looks
  broken on the site. Before writing any translate, compute each part's extremes (geometry ± stroke
  width 1) and keep them within 0–24. Small boxes have room; full-height parts have almost none, so
  move the *other* parts instead. Only if leaving the frame *is* the story (amphora's lid popping off)
  set `.la-<name> { overflow: visible; }` in that icon's CSS, keep it brief, and never do it just to
  fit a bigger motion.
- **Expressive, not timid.** The user asked for bolder animations: use anticipation (wind up before the
  move), squash and stretch (scale ≤ ~15% along the motion, near-1 across it), overshoot, follow-through
  and props (`__fx-` puffs, dust, stamps). amphora, archive and armchair are the reference level. Keep it
  readable: the icon must stay recognisable, and every part must stay inside the frame unless leaving it
  *is* the story.
  icon must stay recognisable the whole time.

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
- **The svg clips at the viewBox.** Use it on purpose, e.g. airplay's triangle enters from below the
  frame. But if a part *starts* partly outside the frame, its clipped pre-state reads as a broken shape
  (a tall box looked like a "U"). Fade it in over the first ~15% (`opacity: 0` at 0%) so it only shows
  while it is already moving fast (align-end-*).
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
