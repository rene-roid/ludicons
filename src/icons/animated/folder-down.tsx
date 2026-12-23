import { useId, type SVGProps } from 'react'

export interface FolderDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Downloaded: the folder opens and the arrow leaps out, hangs in the air, dives straight back in behind the front, and the folder slams shut on it.
const css = `
.la-folder-down { overflow: visible; }
.la-folder-down__fx-flap { transform-box: view-box; transform-origin: 12px 20px; }
.la-folder-down__fx-flap, .la-folder-down__fx-back, .la-folder-down__fx-inside { opacity: 0; }
.la-folder-down:hover .la-folder-down__closed, .la-folder-down.la-on .la-folder-down__closed { animation: la-folder-down-swap 1.1s steps(1, end) both; }
.la-folder-down:hover .la-folder-down__fx-back, .la-folder-down.la-on .la-folder-down__fx-back { animation: la-folder-down-show 1.1s steps(1, end) both; }
.la-folder-down:hover .la-folder-down__fx-flap, .la-folder-down.la-on .la-folder-down__fx-flap { animation: la-folder-down-flap 1.1s both; }
.la-folder-down:hover .la-folder-down__folder, .la-folder-down.la-on .la-folder-down__folder { animation: la-folder-down-thud 1.1s both; }
.la-folder-down:hover .la-folder-down__fx-inside, .la-folder-down.la-on .la-folder-down__fx-inside { animation: la-folder-down-inside 1.1s steps(1, end) both; }
.la-folder-down:hover .la-folder-down__fx-inside-arrow, .la-folder-down.la-on .la-folder-down__fx-inside-arrow { animation: la-folder-down-dive 1.1s both; }
.la-folder-down:hover .la-folder-down__hole, .la-folder-down.la-on .la-folder-down__hole { animation: la-folder-down-dive 1.1s both; }
@keyframes la-folder-down-swap {
  0% { opacity: 1; }
  3% { opacity: 0; }
  68%, 100% { opacity: 1; }
}
@keyframes la-folder-down-show {
  0% { opacity: 0; }
  3% { opacity: 1; }
  68%, 100% { opacity: 0; }
}
@keyframes la-folder-down-flap {
  0% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 0; animation-timing-function: steps(1, end); }
  3% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 61% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.9% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 1; animation-timing-function: steps(1, end); }
  68%, 100% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 0; }
}
@keyframes la-folder-down-thud {
  0%, 67% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-folder-down-inside {
  0% { opacity: 0; }
  3% { opacity: 1; }
  68%, 100% { opacity: 0; }
}
@keyframes la-folder-down-dive {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { transform: translateY(-15.5px); animation-timing-function: cubic-bezier(.7, 0, 1, .7); }
  56%, 99% { transform: translateY(4px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-down .la-folder-down__closed, .la-folder-down .la-folder-down__fx-back, .la-folder-down .la-folder-down__fx-flap, .la-folder-down .la-folder-down__folder, .la-folder-down .la-folder-down__fx-inside, .la-folder-down .la-folder-down__fx-inside-arrow, .la-folder-down .la-folder-down__hole { animation: none !important; } }
`

export function FolderDownIcon({ size = 24, animate, className, ...props }: FolderDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-folder-down-behind-${uid}`
  const holeId = `la-folder-down-hole-${uid}`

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
        <mask id={behindId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="25" fill="white" />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <g className="la-folder-down__hole" stroke="black" strokeWidth={5}>
          <path d="M12 10v6" />
          <path d="m15 13-3 3-3-3" />
          </g>
        </mask>
      </defs>
      <g className="la-folder-down__folder">
        <g className="la-folder-down__closed">
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
          <path d="M12 10v6" />
          <path d="m15 13-3 3-3-3" />
        </g>
        <g mask={`url(#${holeId})`}>
          <path className="la-folder-down__fx-back" d="M20 12V8a2 2 0 0 0-2-2h-5.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2" />
        </g>
        <g mask={`url(#${behindId})`}>
          <g className="la-folder-down__fx-inside">
            <g className="la-folder-down__fx-inside-arrow">
              <path className="la-folder-down__fx-inside-shaft" d="M12 10v6" />
              <path className="la-folder-down__fx-inside-head" d="m15 13-3 3-3-3" />
            </g>
          </g>
        </g>
        <path className="la-folder-down__fx-flap" d="M6 16.5l1.1-3.2A2 2 0 0 1 9 12H20a2 2 0 0 1 1.94 2.5l-1 4A2 2 0 0 1 19 20H4" />
      </g>
    </svg>
  )
}

export default FolderDownIcon
