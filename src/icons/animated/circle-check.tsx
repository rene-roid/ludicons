import { useId, type SVGProps } from 'react'

export interface CircleCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the long stroke of the tick is drawn back like a pen being pressed down, then flicked out hard, and from
// that flick the whole badge bursts into solid ink with the tick shining white on it; it stays lit for a moment, then
// the ink opens up from the middle and clears out to the ring, leaving the tick black again. The tick is cut out of
// the ink wherever they overlap. The path starts at the long stroke's end, so a negative dash offset pulls the long
// stroke back into the corner.
const css = `
.la-circle-check .la-circle-check__tick { transform-box: view-box; transform-origin: 10.5px 14.5px; }
.la-circle-check .la-circle-check__fx-ink { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-circle-check .la-circle-check__fx-solid { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-circle-check .la-circle-check__fx-hole { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-circle-check:hover .la-circle-check__badge, .la-circle-check.la-on .la-circle-check__badge { animation: la-circle-check-press 1.1s both; }
.la-circle-check:hover .la-circle-check__tick, .la-circle-check.la-on .la-circle-check__tick { animation: la-circle-check-tick 1.1s both; }
.la-circle-check:hover .la-circle-check__mark, .la-circle-check.la-on .la-circle-check__mark { animation: la-circle-check-flick 1.1s both; }
.la-circle-check:hover .la-circle-check__fx-ink, .la-circle-check.la-on .la-circle-check__fx-ink, .la-circle-check:hover .la-circle-check__fx-solid, .la-circle-check.la-on .la-circle-check__fx-solid { animation: la-circle-check-burst 1.1s both; }
.la-circle-check:hover .la-circle-check__fx-hole, .la-circle-check.la-on .la-circle-check__fx-hole { animation: la-circle-check-clear 1.1s both; }
@keyframes la-circle-check-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91%, 29.09% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.36%, 100% { transform: none; }
}
@keyframes la-circle-check-tick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91%, 29.09% { transform: translate(-0.4px, 1.2px) rotate(8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.09%, 72.73% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.09%, 100% { transform: none; }
}
@keyframes la-circle-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.91%, 29.09% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.18%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-check-burst {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  31.82% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.27% { transform: scale(1); animation-timing-function: steps(1, end); }
  90.91% { transform: scale(0); animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@keyframes la-circle-check-clear {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  70.91% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: scale(1); animation-timing-function: steps(1, end); }
  90.91% { transform: scale(0); animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-check .la-circle-check__badge, .la-circle-check .la-circle-check__tick, .la-circle-check .la-circle-check__mark, .la-circle-check .la-circle-check__fx-ink, .la-circle-check .la-circle-check__fx-solid, .la-circle-check .la-circle-check__fx-hole { animation: none !important; } }
`

export function CircleCheckIcon({ size = 24, animate, className, ...props }: CircleCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outsideId = `la-circle-check-outside-${uid}`
  const cutoutId = `la-circle-check-cutout-${uid}`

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
      className={`la-circle-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={outsideId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <circle className="la-circle-check__fx-ink" cx="12" cy="12" r="10.5" fill="#000" stroke="none" />
          <circle className="la-circle-check__fx-hole" cx="12" cy="12" r="10.5" fill="#fff" stroke="none" />
        </mask>
        <mask id={cutoutId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <circle className="la-circle-check__fx-hole" cx="12" cy="12" r="10.5" fill="#000" stroke="none" />
          <g className="la-circle-check__tick" stroke="#000">
            <path className="la-circle-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
          </g>
        </mask>
      </defs>
      <g className="la-circle-check__badge">
        <g mask={`url(#${outsideId})`}>
        <g className="la-circle-check__tick">
          <path className="la-circle-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
        </g>
        </g>
        <g mask={`url(#${cutoutId})`}>
          <circle className="la-circle-check__fx-solid" cx="12" cy="12" r="10.5" fill="currentColor" stroke="none" />
        </g>
        <circle cx="12" cy="12" r="10" />
      </g>
    </svg>
  )
}

export default CircleCheckIcon
