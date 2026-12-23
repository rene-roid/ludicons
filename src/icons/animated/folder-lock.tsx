import type { SVGProps } from 'react'

export interface FolderLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Locked: the shackle springs up and swings open on its long leg, then snaps shut and jolts the folder.
const css = `
.la-folder-lock__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-lock__shackle { transform-box: view-box; transform-origin: 16px 17px; }
.la-folder-lock__fx-leg { opacity: 0; }
.la-folder-lock:hover .la-folder-lock__folder, .la-folder-lock.la-on .la-folder-lock__folder { animation: la-folder-lock-hop .42s both; }
.la-folder-lock:hover .la-folder-lock__shackle, .la-folder-lock.la-on .la-folder-lock__shackle { animation: la-folder-lock-snap .95s both; }
.la-folder-lock:hover .la-folder-lock__fx-leg, .la-folder-lock.la-on .la-folder-lock__fx-leg { animation: la-folder-lock-leg .95s steps(1, end) both; }
.la-folder-lock:hover .la-folder-lock__jolt, .la-folder-lock.la-on .la-folder-lock__jolt { animation: la-folder-lock-jolt .95s both; }
@keyframes la-folder-lock-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-lock-snap {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 58% { transform: translateY(-2.4px) rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69%, 100% { transform: none; }
}
@keyframes la-folder-lock-leg {
  0% { opacity: 0; }
  20% { opacity: 1; }
  70%, 100% { opacity: 0; }
}
@keyframes la-folder-lock-jolt {
  0%, 68% { transform: none; animation-timing-function: steps(1, end); }
  69% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-lock .la-folder-lock__folder, .la-folder-lock .la-folder-lock__shackle, .la-folder-lock .la-folder-lock__fx-leg, .la-folder-lock .la-folder-lock__jolt { animation: none !important; } }
`

export function FolderLockIcon({ size = 24, animate, className, ...props }: FolderLockIconProps) {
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
      className={`la-folder-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-lock__folder">
        <g className="la-folder-lock__jolt">
          <path d="M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5" />
          <rect width="8" height="5" x="14" y="17" rx="1" />
          <path className="la-folder-lock__fx-leg" d="M16 17v-2" />
          <path className="la-folder-lock__shackle" d="M20 17v-2a2 2 0 1 0-4 0v2" />
        </g>
      </g>
    </svg>
  )
}

export default FolderLockIcon
