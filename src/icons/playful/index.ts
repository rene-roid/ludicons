import { lazy } from 'react'
import type { AnimatedIconComponent } from '../animated'

// Second takes: the same Lucide icon with a jokier story, for sites that want one. The animated/ folder holds the
// default, which has to fit any page. Each file is `<lucide-name>-playful.tsx` and stands alone like the others.
const modules = import.meta.glob<{ default: AnimatedIconComponent }>('./*.tsx')

/** By Lucide name: `menu` -> the hamburger. */
export const playfulIcons: Record<string, AnimatedIconComponent> = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [path.replace(/^\.\/|-playful\.tsx$/g, ''), lazy(load)]),
)
