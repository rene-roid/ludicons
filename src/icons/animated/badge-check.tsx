import type { SVGProps } from 'react'

export interface BadgeCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
// The check is the approval: it is wiped off as the badge is lifted and, once the seal has landed, it is
// ticked back on from its short stroke and pops.
const css = `
.la-badge-check .la-badge-check__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-check .la-badge-check__fx-tick { opacity: 0; }
.la-badge-check:hover .la-badge-check__seal, .la-badge-check.la-on .la-badge-check__seal { animation: la-badge-check-seal 1.1s both; }
.la-badge-check:hover .la-badge-check__fx-tick, .la-badge-check.la-on .la-badge-check__fx-tick { animation: la-badge-check-tick 1.1s ease-out both; }
.la-badge-check .la-badge-check__check { transform-box: fill-box; transform-origin: center; }
.la-badge-check:hover .la-badge-check__check, .la-badge-check.la-on .la-badge-check__check { animation: la-badge-check-approve 1.1s both; }
@keyframes la-badge-check-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.36% { transform: scale(1.09, .91); animation-timing-function: ease-in-out; }
  37.73% { transform: scale(.95, 1.05); animation-timing-function: ease-in-out; }
  44.09% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  50.45% { transform: scale(.99, 1.01); animation-timing-function: ease-in-out; }
  56.82%, 100% { transform: none; }
}
@keyframes la-badge-check-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-badge-check-approve {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  16.36%, 32.73% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; transform: none; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  54.55% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-out; }
  62.73% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(1.2); animation-timing-function: ease-in-out; }
  71.82% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(.95); animation-timing-function: ease-in-out; }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-check .la-badge-check__seal, .la-badge-check .la-badge-check__fx-tick, .la-badge-check .la-badge-check__check { animation: none !important; } }
`

export function BadgeCheckIcon({ size = 24, animate, className, ...props }: BadgeCheckIconProps) {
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
      className={`la-badge-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-check__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <path className="la-badge-check__check" pathLength={1} d="m16 9-5.5 5.5L8 12" />
      </g>
      <path className="la-badge-check__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-check__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-check__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-check__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgeCheckIcon
