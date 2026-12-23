import type { SVGProps } from 'react'

export interface FolderCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Settings: the cog turns
// clockwise in two hard clicks and, geared to it, the folder is cranked a notch further over the other way each time; it
// holds, then unwinds and lets the folder back level.
const css = `
.la-folder-cog__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-cog__crank { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-folder-cog:hover .la-folder-cog__folder, .la-folder-cog.la-on .la-folder-cog__folder { animation: la-folder-cog-hop .42s both; }
.la-folder-cog:hover .la-folder-cog__crank, .la-folder-cog.la-on .la-folder-cog__crank { animation: la-folder-cog-crank 1.2s both; }
.la-folder-cog:hover .la-folder-cog__cog, .la-folder-cog.la-on .la-folder-cog__cog { animation: la-folder-cog-turn 1.2s both; }
@keyframes la-folder-cog-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-cog-crank {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40%, 46% { transform: translateX(.3px) rotate(-4deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  56%, 66% { transform: translateX(.6px) rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-folder-cog-turn {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  40%, 46% { transform: rotate(67deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  56%, 66% { transform: rotate(135deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-cog .la-folder-cog__folder, .la-folder-cog .la-folder-cog__crank, .la-folder-cog .la-folder-cog__cog { animation: none !important; } }
`

export function FolderCogIcon({ size = 24, animate, className, ...props }: FolderCogIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-folder-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-cog__folder">
        <g className="la-folder-cog__crank">
          <path d="M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3" />
        </g>
        <g className="la-folder-cog__cog">
          <path d="m14.305 19.53.923-.382" />
          <path d="m15.228 16.852-.923-.383" />
          <path d="m16.852 15.228-.383-.923" />
          <path d="m16.852 20.772-.383.924" />
          <path d="m19.148 15.228.383-.923" />
          <path d="m19.53 21.696-.382-.924" />
          <path d="m20.772 16.852.924-.383" />
          <path d="m20.772 19.148.924.383" />
          <circle cx="18" cy="18" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default FolderCogIcon
