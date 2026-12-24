import { type SVGProps } from 'react'

export interface CheckCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent, and seen: both long strokes are drawn back down into their corners, then flicked out one after the other, and
// the two ticks settle into their places.
const css = `
.la-check-check .la-check-check__tick-a { transform-box: view-box; transform-origin: 7px 17px; }
.la-check-check .la-check-check__tick-b { transform-box: view-box; transform-origin: 14.5px 17.5px; }
.la-check-check:hover .la-check-check__mark-a, .la-check-check.la-on .la-check-check__mark-a { animation: la-check-check-mark-a 0.95s both; }
.la-check-check:hover .la-check-check__tick-a, .la-check-check.la-on .la-check-check__tick-a { animation: la-check-check-tick-a 0.95s both; }
.la-check-check:hover .la-check-check__mark-b, .la-check-check.la-on .la-check-check__mark-b { animation: la-check-check-mark-b 0.95s both; }
.la-check-check:hover .la-check-check__tick-b, .la-check-check.la-on .la-check-check__tick-b { animation: la-check-check-tick-b 0.95s both; }
@keyframes la-check-check-mark-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.11%, 26.32% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.46; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46.32%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-check-check-tick-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.11%, 26.32% { transform: translate(-0.4px, 1.6px) rotate(4deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  45.26% { transform: translate(0.6px, -1.4px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.95%, 100% { transform: none; }
}
@keyframes la-check-check-mark-b {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.11%, 41.05% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  61.05%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-check-check-tick-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.11%, 41.05% { transform: translate(-0.4px, 1.6px) rotate(4deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  60% { transform: translate(0.6px, -1.4px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.68%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-check-check .la-check-check__mark-a, .la-check-check .la-check-check__tick-a, .la-check-check .la-check-check__mark-b, .la-check-check .la-check-check__tick-b { animation: none !important; } }
`

export function CheckCheckIcon({ size = 24, animate, className, ...props }: CheckCheckIconProps) {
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
      className={`la-check-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-check-check__tick-a">
        <path className="la-check-check__mark-a" pathLength={1} d="M18 6 7 17l-5-5" />
      </g>
      <g className="la-check-check__tick-b">
        <path className="la-check-check__mark-b" pathLength={1} d="m22 10-7.5 7.5L13 16" />
      </g>
    </svg>
  )
}

export default CheckCheckIcon
