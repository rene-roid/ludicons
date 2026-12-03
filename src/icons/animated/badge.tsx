import type { SVGProps } from 'react'

export interface BadgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
const css = `
.la-badge .la-badge__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge .la-badge__fx-tick { opacity: 0; }
.la-badge:hover .la-badge__seal, .la-badge.la-on .la-badge__seal { animation: la-badge-seal 0.85s both; }
.la-badge:hover .la-badge__fx-tick, .la-badge.la-on .la-badge__fx-tick { animation: la-badge-tick 0.85s ease-out both; }
@keyframes la-badge-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.53% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.94% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.59% { transform: scale(1.09, .91); animation-timing-function: ease-in-out; }
  48.82% { transform: scale(.95, 1.05); animation-timing-function: ease-in-out; }
  57.06% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  65.29% { transform: scale(.99, 1.01); animation-timing-function: ease-in-out; }
  73.53%, 100% { transform: none; }
}
@keyframes la-badge-tick {
  0%, 31.76% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  34.12% { opacity: 1; }
  44.71% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  61.18%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-badge .la-badge__seal, .la-badge .la-badge__fx-tick { animation: none !important; } }
`

export function BadgeIcon({ size = 24, animate, className, ...props }: BadgeIconProps) {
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
      className={`la-badge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
      <path className="la-badge__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgeIcon
