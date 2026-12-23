import { useId, type SVGProps } from 'react'

export interface FolderDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Downloaded: the arrow winds up, plunges out through the bottom edge, which it knocks down, and the next one comes in from the top edge.
const css = `
.la-folder-down__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-down:hover .la-folder-down__folder, .la-folder-down.la-on .la-folder-down__folder { animation: la-folder-down-hop .42s both; }
.la-folder-down:hover .la-folder-down__arrow, .la-folder-down.la-on .la-folder-down__arrow { animation: la-folder-down-plunge 1.05s both; }
.la-folder-down:hover .la-folder-down__jolt, .la-folder-down.la-on .la-folder-down__jolt { animation: la-folder-down-jolt 1.05s both; }
@keyframes la-folder-down-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-down-plunge {
  0%, 12% { transform: none; animation-timing-function: ease-in-out; }
  27% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47% { transform: translateY(10px); animation-timing-function: steps(1, end); }
  47.1% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.25, .6, .3, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-folder-down-jolt {
  0%, 41% { transform: none; animation-timing-function: steps(1, end); }
  42% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-down .la-folder-down__folder, .la-folder-down .la-folder-down__arrow, .la-folder-down .la-folder-down__jolt { animation: none !important; } }
`

export function FolderDownIcon({ size = 24, animate, className, ...props }: FolderDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-folder-down-inside-${uid}`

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
      className={`la-folder-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={insideId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect x="3" y="7" width="18" height="12" fill="white" />
        </mask>
      </defs>
      <g className="la-folder-down__folder">
        <g className="la-folder-down__jolt">
          <g mask={`url(#${insideId})`}>
            <g className="la-folder-down__arrow">
              <path d="M12 10v6" />
              <path d="m15 13-3 3-3-3" />
            </g>
          </g>
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </g>
      </g>
    </svg>
  )
}

export default FolderDownIcon
