# Ludicons

Every [Lucide](https://lucide.dev/icons/) icon, hand-animated on hover. React components with CSS-only animations and
zero dependencies.

[![Ludicons: a grid of animated Lucide icons](https://ludicons.vercel.app/og.png)](https://ludicons.vercel.app)

**[Browse all the icons at ludicons.vercel.app](https://ludicons.vercel.app)** · [GitHub](https://github.com/rene-roid/ludicons)

## Install

```bash
npm install ludicons
```

Needs React 18 or later. Works with Next.js (server components included), Vite, Remix, Astro and any other bundler that
reads ES modules.

## Use

```tsx
import { AlarmClockIcon } from 'ludicons'

export function SnoozeButton() {
  return (
    <button>
      <AlarmClockIcon size={20} /> Snooze
    </button>
  )
}
```

Every icon is named after its Lucide icon, in PascalCase and ending in `Icon`: `alarm-clock` is `AlarmClockIcon`.
Hover it and it plays once. To play it when a parent is hovered, pass `animate`:

```tsx
const [hovered, setHovered] = useState(false)

<button onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
  <AlarmClockIcon animate={hovered} /> Snooze
</button>
```

### Props

| Prop | Default | |
| --- | --- | --- |
| `size` | `24` | Width and height in pixels |
| `animate` | `false` | Plays the animation, without a hover on the icon itself |
| `color` | `currentColor` | The icon takes the text color around it |
| `strokeWidth` | `2` | |
| `className`, `style`, … | | Any other SVG attribute |

### Playful variants

Hundreds of icons also have a jokier version, with `Playful` in the name:

```tsx
import { MenuPlayfulIcon } from 'ludicons'
```

### One file per icon

Bundlers drop the icons you don't import. If your dev server is slow to start with the full index, import the icon's own file:

```tsx
import { AlarmClockIcon } from 'ludicons/icons/alarm-clock'
import { MenuPlayfulIcon } from 'ludicons/icons/menu-playful'
```

In Next.js, `experimental.optimizePackageImports: ['ludicons']` does that for you.

## Accessibility

Animations switch off for people who set `prefers-reduced-motion`. An icon next to a text label is decoration, so give it
`aria-hidden="true"`; an icon on its own needs an `aria-label` on its button or link.

## License

[ISC](https://github.com/rene-roid/ludicons/blob/main/LICENSE). The icon designs are Lucide's, under the
[ISC License](https://github.com/rene-roid/ludicons/blob/main/LICENSE-lucide), and some of those come from Feather, under
the MIT License. Ludicons is an independent project and isn't affiliated with or endorsed by Lucide.
