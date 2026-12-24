import { lazy, type ComponentType, type SVGProps } from 'react'

export type AnimatedIconComponent = ComponentType<
  Omit<SVGProps<SVGSVGElement>, 'ref'> & { size?: number; animate?: boolean }
>

// Every `<lucide-name>.tsx` in this folder is picked up automatically.
// To animate a new icon: add the file here and tick it off in TRACKING.md.
// They load when first rendered, in alphabetical blocks (see vite.config.ts), so wrap them in a <Suspense>
// whose fallback is the static BaseIcon: at rest the two look the same.
const modules = import.meta.glob<{ default: AnimatedIconComponent }>('./*.tsx')

export const animatedIcons: Record<string, AnimatedIconComponent> = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [path.replace(/^\.\/|\.tsx$/g, ''), lazy(load)]),
)
