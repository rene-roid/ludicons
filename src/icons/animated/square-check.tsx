import { useId, type SVGProps } from 'react'

export interface SquareCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the long stroke of the tick is drawn back like a pen being pressed down, then flicked out hard, and from
// that flick the whole badge bursts into solid ink with the tick shining white on it; it stays lit for a moment, then
// the ink opens up from the middle and clears out to the box, leaving the tick black again. The tick is cut out of
// the ink wherever they overlap. The path starts at the long stroke's end, so a negative dash offset pulls the long
// stroke back into the corner.
const css = `
.la-square-check .la-square-check__tick { transform-box: view-box; transform-origin: 10.5px 14.5px; }
.la-square-check .la-square-check__fx-ink { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-square-check .la-square-check__fx-solid { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-square-check .la-square-check__fx-hole { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-square-check:hover .la-square-check__badge, .la-square-check.la-on .la-square-check__badge { animation: la-square-check-press 1.1s both; }
.la-square-check:hover .la-square-check__tick, .la-square-check.la-on .la-square-check__tick { animation: la-square-check-tick 1.1s both; }
.la-square-check:hover .la-square-check__mark, .la-square-check.la-on .la-square-check__mark { animation: la-square-check-flick 1.1s both; }
.la-square-check:hover .la-square-check__fx-ink, .la-square-check.la-on .la-square-check__fx-ink, .la-square-check:hover .la-square-check__fx-solid, .la-square-check.la-on .la-square-check__fx-solid { animation: la-square-check-burst 1.1s both; }
.la-square-check:hover .la-square-check__fx-hole, .la-square-check.la-on .la-square-check__fx-hole { animation: la-square-check-clear 1.1s both; }
@keyframes la-square-check-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91%, 29.09% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.36%, 100% { transform: none; }
}
@keyframes la-square-check-tick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91%, 29.09% { transform: translate(-0.4px, 1.2px) rotate(8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.09%, 72.73% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.09%, 100% { transform: none; }
}
@keyframes la-square-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91%, 29.09% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.18%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-check-burst {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  31.82% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.27% { transform: scale(1); animation-timing-function: steps(1, end); }
  90.91% { transform: scale(0); animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@keyframes la-square-check-clear {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  70.91% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: scale(1); animation-timing-function: steps(1, end); }
  90.91% { transform: scale(0); animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-square-check .la-square-check__badge, .la-square-check .la-square-check__tick, .la-square-check .la-square-check__mark, .la-square-check .la-square-check__fx-ink, .la-square-check .la-square-check__fx-solid, .la-square-check .la-square-check__fx-hole { animation: none !important; } }
`

export function SquareCheckIcon({ size = 24, animate, className, ...props }: SquareCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outsideId = `la-square-check-outside-${uid}`
  const cutoutId = `la-square-check-cutout-${uid}`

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
      className={`la-square-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={outsideId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <rect className="la-square-check__fx-ink" x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#000" stroke="none" />
          <rect className="la-square-check__fx-hole" x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#fff" stroke="none" />
        </mask>
        <mask id={cutoutId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <rect className="la-square-check__fx-hole" x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#000" stroke="none" />
          <g className="la-square-check__tick" stroke="#000">
            <path className="la-square-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
          </g>
        </mask>
      </defs>
      <g className="la-square-check__badge">
        <g mask={`url(#${outsideId})`}>
        <g className="la-square-check__tick">
          <path className="la-square-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
        </g>
        </g>
        <g mask={`url(#${cutoutId})`}>
          <rect className="la-square-check__fx-solid" x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="currentColor" stroke="none" />
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
      </g>
    </svg>
  )
}

export default SquareCheckIcon
