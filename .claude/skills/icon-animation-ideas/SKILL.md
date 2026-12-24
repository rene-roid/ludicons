---
name: icon-animation-ideas
description: Generates the animation idea (the concept, before any code) for animated Lucide icons in this repo, so they come out creative but obvious, never weird, overwrought or boring. Use it whenever you need to decide WHAT an icon's animation should be, whether for a single icon, a family of variants or a whole batch, including "brainstorm ideas for X", "what should bell do?", "ideas for the next 20 icons", "this animation makes no sense, rethink it", "piensa ideas para…", and as step 3 (brainstorm) of the `animate-lucide-icon` skill. It decides how ambitious each icon should be (some icons should stay simple), generates and scores candidates, rejects weird and boring ones, keeps sibling variants consistent, and outputs a one-line story plus beats for each icon. It never writes animation code.
---

# Generating animation ideas for Lucide icons

You turn an icon into **one clear, charming idea** that someone gets on the first watch. The author
(`animate-lucide-icon`) builds it and the reviewer (`critique-lucide-animation`) checks it. This skill
only decides *what happens*.

Two failure modes have shipped before, and you are here to stop both:

- **Boring:** a generic verb (slide, fade, pulse, wiggle, nudge, draw everything) that could go on
  any icon. It reads as nothing at 24px.
- **Weird:** an idea so clever it needs explaining. A metaphor based on what the glyph *looks like*,
  a hidden actor or setting the viewer can't see, a plot with five steps, or physics the object doesn't
  have. Real rejections: a badge spun in place (the outline is symmetric, so nothing visibly happens),
  a medal "flipped" by scaling through zero (looks cheap), a cent sign whose bar dropped for no reason
  ("makes no sense"), cut bar pieces drifting out of line with the slash that cuts them.

The target sits between those two: **the most obvious thing this object does, done with
personality.** Obvious is good. A clock rings, a door opens, a ball bounces, a trash can gets
something thrown in. The creativity goes into *how* it happens (the anticipation, the overshoot, the
small reaction or punchline), not into inventing a surprising premise.

**First rule, newer than everything below:** the default animation must fit a real web page: no gags, characters or
niche readings on interface icons. Read "it has to fit a real web page" in the `animate-lucide-icon` skill. Jokes go in
the Playful variant.

**Second rule, the newest:** calm, one main movement, and a way home that flows (see "And it has to be calm" there). No smiling
mouths, crude arms or faces on things that have none; eyes only rarely.

**The user's latest feedback raises the bar above the levels described below.** An idea that comes down to "it
leans / sways / tilts / slides over / nods" is rejected at any level: they called it lazy. They want something custom to
each piece (headphones play notes, a shield closes over the user, a brush paints). So a Crisp icon
still needs an event (it lights up solid, turns into something, is stamped, is used), and a small gag is welcome far
more often than 1 icon in 5, as long as it's obvious at 24px.

## 1. Read the icon

Open `icons/svg/<name>.svg` and answer:

- **What is it?** Name the real object or concept, and what each shape is (body, lid, handle,
  symbol, motion lines).
- **Which parts can move on their own?** Animation needs separate paths. A one-path glyph can only
  move as a whole unless a stand-in is built, which is expensive and risky, so prefer ideas that
  fit the parts the icon actually has.
- **Is it a family?** Check `icons/svg/<base>-*.svg`. Variants (-check, -x, -plus, -minus, -off,
  -arrow-*, -question-mark…) share the base idea, so design the family together.
- **What has already been used?** Read the last two batches in `TRACKING.md` and the object table
  in `.claude/skills/animate-lucide-icon/references/patterns.md`.

## 2. Choose the level of ambition

Not every icon deserves a story. Forcing one onto an abstract symbol is how weird ideas happen. Pick
the level first, then generate ideas at that level.

| Level | When | What a good idea looks like |
|---|---|---|
| **Crisp** | Abstract glyphs, geometry, math and UI symbols, letters, punctuation, layout diagrams: anything with no real-world action (circle, hash, percent, minus, divide, columns, text-align) | One clean, physical move with polish: pressed like a button, snapped into place, spun, drawn, ticked, assembled, with anticipation and a clean ease-out back to rest (no bouncy settle). Simple on purpose, never timid. |
| **Action** | Objects with an obvious job: tools, devices, vehicles, containers, furniture, doors, food (most icons) | Show the job being done: the axe chops, the anvil is hammered, the clock rings, the chair is sat in, the lid pops off. One action, one reaction. |
| **Gag** | Objects with real personality or a famous cartoon moment: animals, people, faces, food with a classic joke, things that inflate, break or spill | A tiny gag with one punchline that's still the object's own behaviour: the baby is bounced and giggles, the bacon is flipped in the pan. Use this level for maybe 1 icon in 5, not as the default. |

If you're unsure between two levels, **pick the lower one** and make it lively. A crisp idea done
well never gets rejected. A gag that misses does.

## 3. Generate candidates

Write **three** candidates at the chosen level, each one line. Get them from different sources:

1. **Its job:** what it does in real life (rings, cuts, pours, lights up, opens, locks).
2. **Done to it:** what people do with it (press, sit on, fill, throw, open, stamp, unlock).
3. **Its physics:** the mechanism that matches its material: hinge, spring, pendulum, pressure,
   gravity and bounce, elasticity, liquid sloshing, paper fluttering, metal ringing.

Then add the details that make it lively, and only these:

- **Anticipation:** it winds back, crouches or lifts before the main action.
- **One peak frame** that tells the whole story on its own.
- **One reaction:** a thud, dust, a ring, a puff, a spark. Not a bouncy settle: the object returns to
  rest smoothly unless oscillating is its job (bells, pendulums, shaking "no").
- **At most one prop (`__fx-`)** that is part of the action (a hammer, a puff of air, a drop, impact
  lines). It must be something the viewer recognises immediately.

## 4. Score and filter

Score every candidate from 0 to 2 on each question. Keep only candidates with no 0 and at least 8 in total.

| | Question | 0 | 2 |
|---|---|---|---|
| **Obvious** | Would someone who sees it once, without the name, say what happened in a few words? | Needs the explanation. | "The bell rang." |
| **True** | Is it something this object really does, or has done to it, with its own material's physics? | A metaphor or a lookalike. | Its literal job. |
| **Visible** | Does the main beat clearly change the silhouette at 24px? | A symmetric spin, a 1px nudge, a fade. | A swing, a pop, a squash, a hinge. |
| **Clean** | Can it be done with the icon's own parts and at most one prop, inside the frame, without fake 3D? | Needs stand-ins for everything, or a flip through zero. | Uses the existing paths. |
| **Charming** | Is there a small moment of character (a wind-up, a recoil, a punchline)? | Mechanical. | Alive. |

**Automatic rejects**, whatever the score:

- **Lookalike metaphors:** the idea is based on what the glyph's *shape* resembles, not on what it is
  (a currency sign used as a bell, a percent sign as a face, a ban circle as a lock). Exception:
  the resemblance *is* the icon's meaning.
- **Invisible context:** the idea only makes sense with an actor, place or object that isn't drawn
  and that you can't show with one small prop (an unseen foot stomping, a hidden machine).
- **More than three beats** (setup, action, reaction). A plot with stages is too much at 24px and
  under 1.2s.
- **Wrong material:** rigid things wobbling like jelly, solid things stretching like rubber, unless
  the object really is soft. A light squash on a landing is fine.
- **Identity change:** the icon turns into another object, falls apart, or stops being
  recognisable at the peak.
- **Fake 3D:** a scaleX or scaleY through zero to suggest turning over.
- **Invisible motion:** spinning a rotationally symmetric shape.
- **Mismatched cuts:** moving pieces of a cut or crossed-out shape out of line with what cuts them.
- **Gross or edgy humour** (bodily functions, violence against people). These are product icons.
- **Generic as the whole idea:** slide in, fade, scale pulse, generic bounce, wiggle, nudge, draw
  every stroke. These can be *part* of a richer idea.

Pick the highest scorer. On a tie, pick the **more obvious** one, not the more clever one.

## 5. Families and variants

Design the base object first, then each variant's symbol beat:

- **Siblings share the base motion exactly.** Only the symbol beat differs.
- **The symbol beat must mean what the symbol means for this object.** Check = approved or done (it is
  ticked). X = rejected or cancelled (stamped, or shaken "no"). Plus = something added (it is built
  or dropped in). Minus = something taken away (it shrinks or is pulled out). Slash or -off = the
  action is interrupted (the slash lands and the motion dies). Arrow = something travels that way
  (into, out of, up, down). Question mark = it hesitates or wonders. Exclamation mark = alert.
- **Cause, then effect:** the base object acts, then the symbol is applied, about .3–.45s later.
- **Don't reuse a non-sibling's mechanism** that's already in the patterns table or the last two
  batches. If two unrelated icons in a batch share a mechanism, rework the one that fits it worse.

## 6. Output

For each icon (or family), write:

```markdown
### <icon> · <Crisp | Action | Gag>
- reads as: <what the object is, and which parts can move>
- candidates: 1) … (score) 2) … (score) 3) … (score); note any automatic rejects
- pick: <one-line story: what happens, in what order, how it reacts>
- beats: setup ~0–25% … / action ~25–45% … / reaction … (total .7–1.2s)
- moving parts: <which paths move, the pivot or origin, any one prop>
- risk: <the one thing most likely to look wrong: frame edge, strokes piling up, a joint detaching>
```

For a family, add one line per variant: `<variant>: <symbol beat and why it means that>`.

For a batch, end with a **variety check**: list each icon's mechanism, mark any non-siblings that
share one, and fix them before handing off. Also count the levels: if most of the batch is *Gag*,
you are overdoing it.

## Calibration examples

These are made up for calibration and aren't real decisions.

- **`circle` · Crisp.** Pick: "pressed like a button: it squashes slightly from the bottom, springs
  back up and eases to rest." Rejected: "a ball bouncing across the frame" (leaves the
  frame and becomes a different object), "rotates" (a circle is symmetric, so nothing visibly happens).
- **`bell` · Action.** Pick: "it rings: it swings from its top, the clapper lags behind and knocks
  each side, sound curls puff out, and the swing dies down." Rejected: "a bell falls from the
  ceiling" (generic, and the context isn't shown), "the bell turns into a mouth and shouts" (identity
  change).
- **`bell-off` (variant).** "It starts ringing, the slash strikes through, and the swing stops dead
  mid-arc, then drops limp to rest." That's the base motion plus an interruption.
- **`trash` · Action.** Pick: "the lid flips up on its hinge, a crumpled ball drops in, and the lid
  slams shut with a small jolt of the can." The prop is the crumpled ball. Rejected: "the can wobbles"
  (generic), "the can eats something and burps" (a weird gag, and gross).
- **`percent` · Crisp.** Pick: "the two circles roll down the slash and swap places, then click into
  their spots." Rejected: "the % is a face that winks" (lookalike metaphor).
