import type { SVGProps } from 'react'

export interface CircleFadingCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded, then done (shared by the circle-fadings): the progress ring winds back a little, then whirls a full turn
// the way its fading tail trails (anticlockwise) and slows to a stop. While it slows the tick's long stroke is
// pulled part way back toward its corner (never down to a speck) and the tick presses down; once the ring has
// stopped it is flicked out fast,
// kicking up and to the right (circle-check's tick), and eases back.
// The tick's path starts at the long stroke's tip, so a negative dash offset pulls that stroke back.
// Every piece of the ring lies on the circle of radius 10 round (12, 12), so the turn never leaves the frame.
const css = `
.la-circle-fading-check .la-circle-fading-check__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-check:hover .la-circle-fading-check__ring, .la-circle-fading-check.la-on .la-circle-fading-check__ring { animation: la-circle-fading-check-spin 1.3s both; }
@keyframes la-circle-fading-check-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  60% { transform: rotate(-360deg); }
  60.01%, 100% { transform: none; }
}
.la-circle-fading-check .la-circle-fading-check__tick { transform-box: view-box; transform-origin: 10.5px 14.5px; }
.la-circle-fading-check:hover .la-circle-fading-check__tick, .la-circle-fading-check.la-on .la-circle-fading-check__tick { animation: la-circle-fading-check-tick 1.3s both; }
.la-circle-fading-check:hover .la-circle-fading-check__mark, .la-circle-fading-check.la-on .la-circle-fading-check__mark { animation: la-circle-fading-check-flick 1.3s both; }
@keyframes la-circle-fading-check-tick {
  0%, 34% { transform: none; animation-timing-function: ease-in-out; }
  56%, 60% { transform: translate(-.3px, 1.6px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { transform: translate(.7px, -1.3px) rotate(-6deg); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-circle-fading-check-flick {
  0%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  56%, 60% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-check .la-circle-fading-check__ring, .la-circle-fading-check .la-circle-fading-check__tick, .la-circle-fading-check .la-circle-fading-check__mark { animation: none !important; } }
`

export function CircleFadingCheckIcon({ size = 24, animate, className, ...props }: CircleFadingCheckIconProps) {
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
      className={`la-circle-fading-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-fading-check__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
      <g className="la-circle-fading-check__tick">
        <path className="la-circle-fading-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
      </g>
    </svg>
  )
}

export default CircleFadingCheckIcon
