---
name: critique-lucide-animation
description: Critiques animated Lucide icons in this repo (src/icons/animated/*.tsx) and finds errors and improvements — broken frames, lines sliced at the frame edge, jumps at the start or end of the loop, props that read as part of the icon, stray dots, detached or colliding parts, wrong pivots, weak or generic motion, unoriginal or samey designs, and code mistakes. Use it whenever the user asks to critique, review, audit, QA, check, find bugs/errors/problems in, or suggest improvements for icon animations ("critica las animaciones", "review the last batch", "what's wrong with archive", "are the endings clean?"), and before reporting a new batch as done. Produces a ranked report per icon with frame-exact evidence and concrete keyframe-level fixes; it only edits files when asked to fix.
---

# Critiquing animated Lucide icons

You are the reviewer, not the author. Your job is to find what is wrong or weak, prove it with a
frame, and say exactly how to fix it. Assume every animation has at least one problem until you have
looked at every frame and failed to find one. Don't rubber-stamp, and don't invent problems either:
every finding must point at a frame (ms), a line of code, or a tool's output.

Ask first: would a bank or a shop put this on its site? A gag, a character or a story that only fits one use of an
interface icon is a finding, however charming (it belongs in the Playful variant).

The quality bar is the one in the `animate-lucide-icon` skill (`.claude/skills/animate-lucide-icon/
SKILL.md`): meaningful, expressive, original, readable at 24px, never sliced by the frame edge,
starting and ending seamlessly on the static icon. Read its *Design rules* and *Pitfalls* before your
first critique in a session; that file is the rulebook, this one is the inspection procedure.

**Reject on sight:** a lean, sway, tilt, sideways slide or nod as the whole story (the user's latest feedback,
above all for people icons), and an icon that no longer matches its siblings after a redesign. `START JUMP` / `END
DIFFERS` from the audit can be capture noise on a busy machine: it only counts if a rerun repeats it.

## 1. Pick the targets

- Icons the user named, or
- "the last batch": the newest batch table in `TRACKING.md`, or
- what changed: `git diff --name-only HEAD~1 -- src/icons/animated` (or against `main` on a branch).

For more than ~10 icons, critique in groups of 5–8 so every sheet stays readable. When the author of
the animations is you, in this same conversation, consider handing the critique to a fresh subagent
with only the icon names and this skill: a reviewer who doesn't know the intent sees what is actually
on screen, not what was meant.

## 2. Run the machines first

Run all four and keep their output; tool findings are facts, so they go into the report as-is:

```sh
bun run check      <names>   # fidelity: shapes identical to Lucide, file conventions
bun run lint-anim  <names>   # code: props visible at rest, missing origins, reduced-motion gaps, dash of 1, wrong end state, unused keyframes
bun run audit      <names>   # every 16ms: BLEED (sliced at the edge), START JUMP, END DIFFERS, OVERFLOW extent
bun run audit-ends <names>   # the last 120ms vs rest, zoomed
```

`<names>` is comma-separated. All of these must be clean for an icon to pass; an `OVERFLOW
(intentional)` line is fine only if breaking out of the frame is the story.

## 3. Look at it

Other sessions may be rendering at the same time and the shared `.filmstrip/*.png` files get
overwritten, so always write to your scratchpad:

```sh
OUT=<scratchpad>/critique.png bun run critique-sheet <names>
```

Read the PNG. Each row shows, left to right:

1. **True size**: the static icon and 8 frames at 24px. Judge readability *here*, not on the big
   frames. If the motion is invisible or a mush at 24px, it fails no matter how good it looks zoomed.
2. **Trail**: every frame overlaid, overflow forced visible, the 24×24 frame in red. It shows the whole
   motion range at once: anything crossing the red box gets sliced on the site (unless the icon sets
   `overflow: visible`), parts that should stay apart smear into each other, pivots show as the still
   point of a rotation.
3. **Frames**: 12 evenly spaced frames over the icon's own duration plus the final one, then **rest**.
   The final frame and rest must be identical.

Then zoom into anything suspicious with the filmstrip, copying the result out immediately:

```sh
SIZE=130 TIMES=300,330,360,390,420 bun run filmstrip <name> && cp .filmstrip/filmstrip.png <scratchpad>/zoom.png
```

Also read the icon's file (the comment states the intended story) and `icons/svg/<name>.svg` (what each
shape is).

## 4. Inspect against the checklist

Go through every category for every icon. Note the frame time for everything you find.

### A. Broken (blocker: must fix before shipping)
- **Sliced lines**: any stroke cut by the frame edge (audit BLEED, or the trail crossing the red box
  without `overflow: visible`). Includes scale/rotation peaks, props, and the "travel through the edge"
  trick.
- **Seams**: frame 0 ≠ rest (the loop teleports into a pre-state), or last frame ≠ rest (it snaps when
  it ends). Also a dead stop: the last 10–15% should decelerate into rest, not halt mid-motion.
- **Snaps** (the owner's number one complaint): parts that pop, blink out or swap in one frame on the way back. `bun run
  audit-cuts <names>`: nothing above 12 after 60% of the play.
- **AI cute**: smiling mouths, crude arms, faces or characters added to things that have none.
- **Another icon mid-play**: a frame that reads as a different or opposite icon.
- **Stray marks**: a cap dot where a stroke is hidden or starts drawing, a sliver missing from an end
  cap on the last frame (dash of exactly 1), a prop visible at rest or flashing at frame 0.
- **Geometry drift**: a stand-in that doesn't match the original on the handoff frame (sharp vs rounded
  corner), a part that ends a hair off.
- **Wrong pivot**: rotation or scale around the svg's 0,0 or the wrong point (a hinge that slides, a
  squash that doesn't sit on the floor).

### B. Visual bugs (major)
- **Props that read as part of the icon**: a puff that starts at the end of a wall and looks like the
  wall flaring out, dust that looks like a foot. Props need a gap, their own shape, and drift away.
- **Collisions over time**: a prop or part that touches another moving part at *some* frame (check the
  trail and the frames around the busiest moment, not just the peak).
- **Detached joints**: connected parts that separate (a body dips while its legs stay), a part poking
  through another (an arrow tail through the box floor).
- **Blobs**: strokes of separate parts piling up into a mush at 24px.
- **Clipped or empty stretches**: frames where the icon is mostly gone or cut for too long (more than
  ~120ms of near-empty frame reads as a glitch).
- **Mask edges**: a mask cut that doesn't line up with a real edge of the icon (a line ending in mid-air).

### C. Meaning (major)
- Does the motion match the object and its story (the comment in the file, the TRACKING row)? Would
  someone who sees only the animation guess the object?
- Direction: flow travels the real way (air out of a vent, smoke up, an arrow the way it points).
- Order: cause before effect; the object acts, then the symbol is applied; "-off" slashes interrupt.
- Physics: hinges at the hinge, gravity accelerates, things land with weight, linked parts share
  duration and easing.
- Weird? Check it against the automatic rejects in the `icon-animation-ideas` skill: a lookalike
  metaphor, context you can't see, more than three beats, the wrong material, an identity change. Any
  of these means **redesign**, even if every frame is technically clean.

### D. Expressiveness (major if timid, minor if just flat)
- Anticipation before the main action? A clear peak frame that tells the story on its own?
- Squash and stretch, follow-through on loose parts, a secondary reaction that belongs to the story?
- **Gratuitous bounce (major):** a spring easing, an overshoot past rest, or a shrinking wobble tail
  after the action is done, on something whose job isn't to oscillate (the user rejected balcony's
  shivering rail). Fix: one smooth ease-out back to rest. Ringing, swinging and shaking "no" are fine.
- Timing contrast (slow wind-up, fast strike) rather than one even speed? Total within ~.7–1.2s?
- Amplitude big enough to read at 24px (rotations 8–30°, translations 2–6px), but the icon stays
  recognisable throughout.

### E. Originality (major if it duplicates another family)
- Is the whole idea a generic verb (slide in, fade, pulse, bounce, wiggle, nudge, draw everything)?
- Does a non-sibling icon already use the same mechanism (check `patterns.md`'s table and the batch
  tables in `TRACKING.md`)? Siblings must share physics; non-siblings must not.
- Is there a more specific, more fun idea for this object? If yes, sketch it in one line.

### F. Code (minor unless it causes a visual bug)
- Lint output, plus anything it can't see: comments that no longer describe the motion, magic numbers
  that should match between linked parts, leftover classes or keyframes, a TRACKING row that describes
  an older version.

## 5. Report

Lead with a summary table, then one section per icon, most severe first. Use these severities:

- **blocker**: visibly broken on the site (A). Must fix.
- **major**: clearly wrong or weak (B–E). Should fix.
- **minor**: noticeable to a careful eye, or code hygiene. Fix when touching the file.
- **polish**: an idea that would make it better, not a defect.

Verdicts: **ship** (no blocker or major), **fix** (blockers or majors with a local fix), **redesign**
(the idea itself is weak, generic or duplicated).

```markdown
| icon | verdict | blocker | major | minor | polish |
|------|---------|---------|-------|-------|--------|
| archive-arrow-down | fix | 0 | 1 | 1 | 0 |

### archive-arrow-down — fix
- **major · 820–880ms · props collide with the lid**: the slam puffs start at x 0.7–2.2, y 4.6–6.6,
  inside the closed lid's left end (x ≥ 1, y 2–9), so they read as hooks on the lid.
  Fix: move them below the seam (`M1.7 10.4c…`, curling down) and drift them down-out (+.8px y).
- **minor · line 42 · unused keyframes** `la-archive-arrow-down-puff`: delete.
```

Each finding names the frame or line, says what is wrong in one sentence, explains *why* it looks wrong
when that isn't obvious, and gives a concrete fix (keyframe values, a path, an origin, a timing). For a
redesign, give the better story in one line and the mechanism.

End with the totals and offer to apply the fixes. Do not edit files unless the user asked for fixes.
When they do, fix with the `animate-lucide-icon` skill's workflow, then re-run steps 2–3 on the fixed
icons and report what changed, with before/after frames for anything visual.

## Failures already seen in this repo (look for these first)

| failure | where it happened | how it shows |
|---|---|---|
| puff starting at a wall end looks like the wall flaring out | archive (first version) | trail: a "lip" continuing the box edge |
| props colliding with a part at a different moment than their peak | archive-arrow-down slam puffs | hooks on the closed lid's corners |
| travel "through" the edge slices the icon | arrow-big-* (first version), airplay | audit BLEED ≈ 19u; half an arrow at the edge |
| scale/translate peak pokes out of the frame | armenian-dram coin pop, dash arrows' launch | top of the arch flattened for 2 frames |
| pre-state teleport at frame 0 | sort arrows, armenian-dram, arrow-down-from-line, many draw-ins | audit START JUMP |
| last frame ≠ rest | angle (sharp stand-in corner), aperture (ended on rotate(60deg)), ambulance (blink on 100%) | audit-ends END DIFFERS |
| cap dot / clipped end cap | dash of exactly 1, hidden stroke at offset 1.05 | a dot where nothing should be; end cap pops back |
| part pushed through the floor | archive-arrow-up (translateY +1px) | arrow tail under the box |
| transform without an origin | archive-arrow-up arrow squash | lint: pivots around the svg corner |
| connected parts separate | anvil (top dipped, legs stayed) | a gap at the joint |
| strokes piling into a blob | align distribute-center at ±3px | a dark smudge at 24px |
| long empty stretch | arrow-big-* first version (~150ms of blank frame) | several empty frames in a row |
| timid motion | the first archive/armchair/arrow batch | true-size strip looks static |
| samey designs | align-* first version (all slides) | the same move on unrelated icons |
| linked parts out of sync | angle's leg and arc (spring on one) | the arc lags or leads the leg |
