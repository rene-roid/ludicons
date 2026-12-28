<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
    <img src="assets/readme/hero-light.svg" alt="Ludicons: every Lucide icon, hand-animated" width="100%">
  </picture>
</p>

<!-- progress:start -->
<p align="center">
  <a href="https://www.npmjs.com/package/ludicons"><img src="https://img.shields.io/npm/v/ludicons?style=flat-square&color=6c5ce7" alt="npm version"></a>
  <a href="TRACKING.md"><img src="https://img.shields.io/badge/animated-2212%20%2F%202212-ff3b3b?style=flat-square" alt="2212 of 2212 icons animated"></a>
  <img src="https://img.shields.io/badge/lucide-1.96.0-f56565?style=flat-square" alt="Lucide 1.96.0">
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
Hover it and it plays once, in about a second: the menu folds into an X and opens again, the toggle flicks on, the
alarm clock rattles while its hands spin.

Install the package, or copy the icons you want: each one is **a single self-contained `.tsx` file**, with no animation
library and no runtime dependencies.

```bash
npm install ludicons
```

- 🎬 **Expressive, not generic.** No pulses or nudges. Each animation is built for what the icon means on a page.
- 🍔 **A playful side.** Hundreds of icons also have a jokier **Playful** variant: the menu that turns into a hamburger,
  the kitten in the zoom lens. Pick it in the icon's panel, or add `-playful` to the name with the shadcn CLI.
- 📋 **Install or copy.** From npm, with the shadcn CLI, or by pasting one file with its own scoped CSS.
- 📐 **Pixel-exact Lucide.** The resting icon is Lucide's exact geometry, checked by `bun run check`.
- 🔁 **Seamless.** Each animation leaves from and lands back on the static icon, with no snap at either end.
- 🧭 **Works in Safari too.** No animation relies on CSS that only Chrome and Firefox support.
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
**2,212** of **2,212** icons animated (100.0%).
<!-- next:end -->

Icons are animated in the same alphabetical order [lucide.dev](https://lucide.dev/icons/) lists them. Every batch,
with a one-line description of each animation, is logged in [TRACKING.md](TRACKING.md).

## ⚡ Quick start

1. Get the icon you want, any of these ways:
   - **From npm**: `npm install ludicons` has every icon, Playful variants included, and your bundler keeps only the
     ones you import. Needs React 18 or later.
   - **From the gallery**: click an animated icon to open its code. Pick a color and stretch or shorten its
     duration, then copy or download it as **TSX**, **JSX** (types stripped) or a plain **SVG** that animates
     on hover without React. Hovering a card shows one-click buttons for the TSX and the shadcn command.
   - **With the shadcn CLI**: every icon is a registry item at `/r/<name>.json` on the gallery site, so
     `npx shadcn@latest add "https://ludicons.vercel.app/r/alarm-clock.json"` adds it to `components/ui`.
   - **From the repo**: take the file from [`src/icons/animated/`](src/icons/animated) and drop it into your project. Playful variants
     are in [`src/icons/playful/`](src/icons/playful).
2. Use it like any Lucide icon:

```tsx
import { AlarmClockIcon } from 'ludicons' // or from the file you copied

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

The repo includes a website to browse every icon: a grid of all 2,212 Lucide icons with a sidebar to
show **All / Animated** (and **To do** when Lucide adds new ones) and to narrow down by Lucide's categories, biggest first. Ctrl/⌘+F jumps
to the search box. Animated icons play once per hover. An icon's panel has a replay button and, where there is one, its
Playful variant.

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
| `bun run build:package` | Builds the npm package into `packages/ludicons/dist` and checks it |
| `bun run filmstrip [names]` | Renders animation frames to `.filmstrip/filmstrip.png` in headless Chromium |
| `bun run audit` | Frame-by-frame audit: lines sliced at the frame edge, ends that don't match the static icon |
| `bun run audit-cuts` | Finds parts that pop or vanish in one frame instead of flowing back to the static icon |
| `bun run audit-ends` | Zooms into the last 120ms of each animation |
| `bun run lint-anim` | Lints the animation CSS |
| `bun run critique-sheet` | Contact sheet for reviewing a batch |
| `bun run readme` | Regenerates the animated README cards in `assets/readme/` and the numbers above (runs by itself on commit) |
| `bun run sync-icons` | Re-vendors the base icons from `lucide-static` |

## 🤝 Contributing

Pull requests are welcome: fixes, better animations, Playful versions and site improvements.
[CONTRIBUTING.md](CONTRIBUTING.md) has the setup, the rules an animation has to follow and the checks CI runs. Found a
glitch or have an idea? [Open an issue](https://github.com/rene-roid/ludicons/issues/new/choose).

## 📄 License

[ISC](LICENSE). The icon designs are [Lucide](https://lucide.dev)'s, used under the [ISC License](LICENSE-lucide).
Ludicons is an independent project and isn't affiliated with or endorsed by Lucide.

<br>

<p align="center">
  <sub>Created in <a href="https://t3.codes">T3 Code</a>. Built on the shoulders of <a href="https://lucide.dev">Lucide</a> 💛</sub>
</p>
