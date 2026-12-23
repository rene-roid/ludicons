import type { SVGProps } from 'react'

export interface FolderCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Ticked: the check's long stroke is pulled back during the hop and flicked out again, which knocks the folder down a pixel.
const css = `
.la-folder-check__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-check:hover .la-folder-check__folder, .la-folder-check.la-on .la-folder-check__folder { animation: la-folder-check-hop .42s both; }
.la-folder-check:hover .la-folder-check__check, .la-folder-check.la-on .la-folder-check__check { animation: la-folder-check-flick .84s both; }
.la-folder-check:hover .la-folder-check__jolt, .la-folder-check.la-on .la-folder-check__jolt { animation: la-folder-check-jolt .84s both; }
@keyframes la-folder-check-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-check-flick {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  26%, 47% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.5; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  64%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-folder-check-jolt {
  0%, 59% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-check .la-folder-check__folder, .la-folder-check .la-folder-check__check, .la-folder-check .la-folder-check__jolt { animation: none !important; } }
`

export function FolderCheckIcon({ size = 24, animate, className, ...props }: FolderCheckIconProps) {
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
      className={`la-folder-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-check__folder">
        <g className="la-folder-check__jolt">
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
          <path className="la-folder-check__check" pathLength={1} d="m9 13 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default FolderCheckIcon
