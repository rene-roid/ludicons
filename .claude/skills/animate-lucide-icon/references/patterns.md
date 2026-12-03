# Motion cookbook

Every snippet uses `P` for the `la-<name>` prefix. Copy the keyframes into the icon's own file (icons
stay self-contained). These are the exact motions used by the shipped icons, which you can open as
reference implementations in `src/icons/animated/`.

## What to do with which kind of object

| Object / icon family | Story | Motion |
|---|---|---|
| Arrows, chevrons, carets | moves the way it points | slide in from the opposite side with a spring (`a-arrow-down`) |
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
| Cast / upload / send | travels to the target, the target reacts | `cast` slide in + `receive` pulse on the target |
| Align center | gets aligned | parts start off the axis in opposite directions and `snap` onto it |
| Align start / end (a wall or floor line) | pushed against the edge | `impact`: accelerate into the line, small rebound, staggered (`align-end-*`) |
| Distribute center | spread evenly | parts start bunched (just touching) and spread apart with a spring |
| Distribute start / end (guide lines) | snap to guides | guides `draw` first, then each part `snap`s its edge onto its guide |
| Screens / devices (whole object) | wakes up | a short scale pulse (≤1.07), never a big bounce |

Extend this table when you invent a good new pattern.

## Keyframes

```css
/* draw: trace a stroke from its start. Needs pathLength={1} on the shape. */
@keyframes P-draw {
  from { stroke-dasharray: 1 1; stroke-dashoffset: 1; }
  to   { stroke-dasharray: 1 1; stroke-dashoffset: 0; }
}

/* flow: the stroke drains out along its direction and refills behind it, so it reads as travelling.
   Use `to 2` for flow in the d-path's direction, `to -2` against it. Needs pathLength={1}. */
@keyframes P-flow {
  from { stroke-dasharray: 1 1; stroke-dashoffset: 0; }
  to   { stroke-dasharray: 1 1; stroke-dashoffset: 2; }
}

/* rattle: a ringing object. Use view-box origin at the body centre (clock: 12px 13px), .9s ease-in-out. */
@keyframes P-rattle {
  0%, 82%, 100% { transform: none; }
  6%  { transform: translateY(-1px) rotate(-8deg); }
  14% { transform: translateY(-1px) rotate(8deg); }
  22% { transform: translateY(-1px) rotate(-7deg); }
  30% { transform: translateY(-1px) rotate(7deg); }
  38% { transform: translateY(-.5px) rotate(-5deg); }
  46% { transform: translateY(-.5px) rotate(5deg); }
  54% { transform: rotate(-3deg); }
  62% { transform: rotate(3deg); }
  72% { transform: rotate(-1deg); }
}

/* bell: a clapper being hammered. fill-box centre, second bell delayed ~35ms. */
@keyframes P-bell {
  0%, 70%, 100% { transform: none; }
  7%, 21%, 35%, 49% { transform: translateY(-1px) rotate(-16deg); }
  14%, 28%, 42%, 56% { transform: translateY(-.5px) rotate(16deg); }
}

/* spin: hands do a full turn while ringing (view-box origin at the clock centre). */
@keyframes P-spin { from { transform: rotate(-360deg); } to { transform: none; } }

/* spin-in: plus symbols. Spring easing. */
@keyframes P-spin-in { from { transform: rotate(-90deg) scale(0); } to { transform: none; } }

/* grow-x: minus symbols (fill-box centre). Spring easing. */
@keyframes P-grow { from { transform: scaleX(0); } to { transform: none; } }

/* snap: aligning parts. One part from -4px, the other from +4px, spring .65s, 80ms stagger. */
@keyframes P-from-up { from { transform: translateY(-4px); } to { transform: none; } }

/* cast + receive: the thing arrives from outside the viewBox, then the target pulses. */
@keyframes P-cast { from { transform: translateY(9px); } to { transform: none; } }
@keyframes P-receive { 0%, 100% { transform: none; } 45% { transform: scale(1.07); } }

/* impact: gravity drop / push into a wall. Fade in first so a part starting outside the frame isn't
   seen clipped. Use translateX for walls. Duration ~.5s, stagger 80ms. */
@keyframes P-fall {
  0%   { transform: translateY(-6px); opacity: 0; animation-timing-function: cubic-bezier(.4, 0, 1, .6); }
  15%  { opacity: 1; }
  50%  { transform: none; animation-timing-function: ease-out; }
  72%  { transform: translateY(-1.2px); animation-timing-function: ease-in; }
  100% { transform: none; }
}

/* flash: alarm light, steps(1,end). Starts at full opacity so the delayed pre-state isn't dimmed. */
@keyframes P-flash {
  0%, 40%, 80%, 100% { opacity: 1; }
  20%, 60% { opacity: .2; }
}
```
