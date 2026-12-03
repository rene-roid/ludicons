import type { ComponentType, SVGProps } from 'react'

export type AnimatedIconComponent = ComponentType<
  Omit<SVGProps<SVGSVGElement>, 'ref'> & { size?: number; animate?: boolean }
>

// Every `<lucide-name>.tsx` in this folder is picked up automatically.
// To animate a new icon: add the file here and tick it off in TRACKING.md.
const modules = import.meta.glob<{ default: AnimatedIconComponent }>('./*.tsx', { eager: true })

export const animatedIcons: Record<string, AnimatedIconComponent> = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => [path.replace(/^\.\/|\.tsx$/g, ''), mod.default]),
)
