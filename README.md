<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
    <img src="assets/readme/hero-light.svg" alt="Ludicons: every Lucide icon, hand-animated" width="100%">
  </picture>
</p>

<!-- progress:start -->
<p align="center">
  <a href="TRACKING.md"><img src="https://img.shields.io/badge/animated-2006%20%2F%202177-ff3b3b?style=flat-square" alt="2006 of 2177 icons animated"></a>
  <img src="https://img.shields.io/badge/lucide-1.87.0-f56565?style=flat-square" alt="Lucide 1.87.0">
  <img src="https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/runtime%20deps-0-3ddc84?style=flat-square" alt="Zero runtime dependencies">
</p>
<!-- progress:end -->

<p align="center">
  <a href="https://ludicons.vercel.app"><strong>ludicons.vercel.app</strong></a>
  &nbsp;•&nbsp;
  <a href="#-progress">Progress</a>
  &nbsp;•&nbsp;
  <a href="#-quick-start">Quick start</a>
  &nbsp;•&nbsp;
  <a href="#-anatomy-of-an-icon">Anatomy</a>
  &nbsp;•&nbsp;
  <a href="#-the-gallery">Gallery</a>
  &nbsp;•&nbsp;
  <a href="#-contributing">Contributing</a>
</p>

<br>

**Ludicons** gives every one of [Lucide](https://lucide.dev/icons/)'s 2,000+ icons its own hover animation.
Each one is a little cartoon with a setup, a punchline and a reaction: the alarm clock rattles and its hands
spin, the anvil gets hammered and throws sparks, the armchair squashes when someone flops into it.

Every icon ships as **one self-contained `.tsx` file**. Copy it into your project and you're done: no
package to install, no animation library, no runtime dependencies.

- 🎬 **Expressive, not generic.** No pulses or nudges. Each animation is built for what the object does.
- 📋 **Copy, paste, ship.** One file per icon with its own scoped CSS. Nothing else to install.
- 📐 **Pixel-exact Lucide.** The resting icon is Lucide's exact geometry, checked by `bun run check`.
- 🔁 **Seamless.** Each animation leaves from and lands back on the static icon, with no snap at either end.
- ♿ **Respects `prefers-reduced-motion`.** Animations switch off for people who asked for less motion.
- 🎨 **Drop-in API.** Same props as a Lucide icon: `size`, `color`, `strokeWidth`, `className`, and any SVG attribute.

## 📈 Progress

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/progress-dark.svg">
    <img src="assets/readme/progress-light.svg" alt="Progress bar of animated Lucide icons" width="100%">
  </picture>
</p>

<!-- next:start -->
**2,006** of **2,177** icons animated (92.1%). Up next: `chevrons-down-up-offset`, `chevrons-left-right-ellipsis`, `chevrons-right-left-offset`, `database-x`, `database-zap`.
<!-- next:end -->

Icons are animated in the same alphabetical order [lucide.dev](https://lucide.dev/icons/) lists them. Every batch,
with a one-line description of each animation, is logged in [TRACKING.md](TRACKING.md).

## ⚡ Quick start

1. Get the icon you want, any of these ways:
   - **From the gallery**: click an animated icon to open its code. Pick a color and stretch or shorten its
     duration, then copy or download it as **TSX**, **JSX** (types stripped) or a plain **SVG** that animates
     on hover without React. Hovering a card shows one-click buttons for the TSX and the shadcn command.
   - **With the shadcn CLI**: every icon is a registry item at `/r/<name>.json` on the gallery site, so
     `npx shadcn@latest add "<gallery-url>/r/alarm-clock.json"` adds it to `components/ui`.
   - **From the repo**: take the file from [`src/icons/animated/`](src/icons/animated) and drop it into your project.
2. Use it like any Lucide icon:

```tsx
import { AlarmClockIcon } from './icons/alarm-clock'

export function SnoozeButton() {
  return (
    <button>
      <AlarmClockIcon size={20} /> Snooze
    </button>
  )
}
```

Hover the icon and it plays. To play it when a **parent** is hovered (a whole button or card), pass `animate`:

```tsx
function Card() {
  const [hovered, setHovered] = useState(false)
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <AnvilIcon animate={hovered} size={32} />
      Forge
    </div>
  )
}
```

The icon draws with `currentColor`, so it takes the text color of wherever you put it.

## 🧬 Anatomy of an icon

Every file follows the same shape: Lucide's exact paths, a few `<g>` wrappers to give parts a pivot, and a
scoped `<style>` that only runs on hover (or with `animate`).

```tsx
const css = `
.la-a-large-small .la-big, .la-a-large-small .la-small { transform-box: fill-box; transform-origin: 50% 100%; }
.la-a-large-small:hover .la-big, .la-a-large-small.la-on .la-big { animation: la-a-large-small-pop .55s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes la-a-large-small-pop { 0% { transform: scale(.4); opacity: 0 } 100% { transform: scale(1); opacity: 1 } }
@media (prefers-reduced-motion: reduce) { .la-a-large-small .la-big { animation: none !important; } }
`

export function ALargeSmallIcon({ size = 24, animate, className, ...props }: ALargeSmallIconProps) {
  return (
    <svg className={`la-a-large-small${animate ? ' la-on' : ''}`} width={size} height={size} viewBox="0 0 24 24" {...}>
      <style>{css}</style>
      <g className="la-big">{/* Lucide's paths, untouched */}</g>
    </svg>
  )
}
```

Class names and keyframes are prefixed with the icon name, so any number of icons can share a page without
clashing.

## 🖼️ The gallery

The repo includes a website to browse every icon: a grid of all 2,177 Lucide icons with a sidebar to
show **All / Animated / To do** and to narrow down by Lucide's categories, biggest first. Ctrl/⌘+F jumps
to the search box. Animated cards get a rainbow border and play on hover.

```bash
bun install
bun run dev          # gallery at http://localhost:5173
bun run build        # production build -> dist/
```

## 🛠️ Scripts

| Command | What it does |
| --- | --- |
| `bun run status` | Animation progress, and the next icons in line |
| `bun run check` | Animated icons match Lucide exactly and follow the file conventions |
| `bun run filmstrip [names]` | Renders animation frames to `.filmstrip/filmstrip.png` in headless Chromium |
| `bun run audit` | Frame-by-frame audit: lines sliced at the frame edge, ends that don't match the static icon |
| `bun run audit-ends` | Zooms into the last 120ms of each animation |
| `bun run lint-anim` | Lints the animation CSS |
| `bun run critique-sheet` | Contact sheet for reviewing a batch |
| `bun run readme` | Regenerates the animated README cards in `assets/readme/` and the numbers above (runs by itself on commit) |
| `bun run sync-icons` | Re-vendors the base icons from `lucide-static` |

## 🤝 Contributing

Want to animate an icon? The bar is high: an animation has to *mean* something for its object, read clearly
at 24px, never clip at the frame edge, and return seamlessly to the static icon.

1. Pick the next icon with `bun run status` (or any icon you love).
2. Read the playbook in [`.claude/skills/animate-lucide-icon`](.claude/skills/animate-lucide-icon/SKILL.md),
   which covers brainstorming, the file template, and a cookbook of motion patterns.
3. Gate it with `bun run check <name>` and look at it with `bun run filmstrip <name>`.
4. Log it in [TRACKING.md](TRACKING.md) and commit. A pre-commit hook refreshes the progress card for you.

## 📄 License

The icon designs are [Lucide](https://lucide.dev)'s, used under the [ISC License](LICENSE-lucide).
Ludicons is an independent project and isn't affiliated with or endorsed by Lucide.

<br>

<p align="center">
  <sub>Created in <a href="https://t3.codes">T3 Code</a>. Built on the shoulders of <a href="https://lucide.dev">Lucide</a> 💛</sub>
</p>
