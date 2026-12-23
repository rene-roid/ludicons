import type { SVGProps } from 'react'

export interface FolderKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Unlocked: the key winds back and is turned hard over into the folder on its bow, held, and turned back.
const css = `
.la-folder-key__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-key__key { transform-box: view-box; transform-origin: 19px 20px; }
.la-folder-key:hover .la-folder-key__folder, .la-folder-key.la-on .la-folder-key__folder { animation: la-folder-key-hop .42s both; }
.la-folder-key:hover .la-folder-key__key, .la-folder-key.la-on .la-folder-key__key { animation: la-folder-key-turn 1.05s both; }
@keyframes la-folder-key-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-key-turn {
  0%, 14% { transform: none; animation-timing-function: ease-in-out; }
  29% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  48%, 58% { transform: rotate(-62deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-key .la-folder-key__folder, .la-folder-key .la-folder-key__key { animation: none !important; } }
`

export function FolderKeyIcon({ size = 24, animate, className, ...props }: FolderKeyIconProps) {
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
      className={`la-folder-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-key__folder">
        <path d="M13 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.36" />
        <g className="la-folder-key__key">
          <path d="M19 12v6" />
          <path d="M19 14h2" />
          <circle cx="19" cy="20" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default FolderKeyIcon
