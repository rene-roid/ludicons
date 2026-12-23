import type { SVGProps } from 'react'

export interface ShieldCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The shield leans back while the tick winds in its long stroke, then it bashes forward and the tick flicks out
// with the blow.
const css = `
.la-shield-check .la-shield-check__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-check:hover .la-shield-check__guard, .la-shield-check.la-on .la-shield-check__guard { animation: la-shield-check-guard 1s both; }
.la-shield-check:hover .la-shield-check__check, .la-shield-check.la-on .la-shield-check__check { animation: la-shield-check-flick 1s both; }
@keyframes la-shield-check-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-check-flick {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .42; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-check .la-shield-check__guard, .la-shield-check .la-shield-check__check { animation: none !important; } }
`

export function ShieldCheckIcon({ size = 24, animate, className, ...props }: ShieldCheckIconProps) {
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
      className={`la-shield-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shield-check__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path className="la-shield-check__check" d="m9 12 2 2 4-4" pathLength={1} />
      </g>
    </svg>
  )
}

export default ShieldCheckIcon
