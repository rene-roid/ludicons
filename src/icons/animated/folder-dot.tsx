import type { SVGProps } from 'react'

export interface FolderDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Something loose inside: the landing sends the dot rolling into the left wall, then into the right one, knocking the folder each time, and it rolls back to the middle.
const css = `
.la-folder-dot__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-dot:hover .la-folder-dot__folder, .la-folder-dot.la-on .la-folder-dot__folder { animation: la-folder-dot-hop .42s both; }
.la-folder-dot:hover .la-folder-dot__dot, .la-folder-dot.la-on .la-folder-dot__dot { animation: la-folder-dot-roll 1.1s both; }
.la-folder-dot:hover .la-folder-dot__jolt, .la-folder-dot.la-on .la-folder-dot__jolt { animation: la-folder-dot-jolt 1.1s both; }
@keyframes la-folder-dot-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-dot-roll {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  38% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.3, .2, .8, .9); }
  60% { transform: translateX(7px); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-folder-dot-jolt {
  0%, 37% { transform: none; animation-timing-function: steps(1, end); }
  38% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 59% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: translateX(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-dot .la-folder-dot__folder, .la-folder-dot .la-folder-dot__dot, .la-folder-dot .la-folder-dot__jolt { animation: none !important; } }
`

export function FolderDotIcon({ size = 24, animate, className, ...props }: FolderDotIconProps) {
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
      className={`la-folder-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-dot__folder">
        <g className="la-folder-dot__jolt">
          <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" />
          <circle className="la-folder-dot__dot" cx="12" cy="13" r="1" />
        </g>
      </g>
    </svg>
  )
}

export default FolderDotIcon
