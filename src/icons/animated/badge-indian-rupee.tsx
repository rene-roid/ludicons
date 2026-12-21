import type { SVGProps } from 'react'

export interface BadgeIndianRupeeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it eases back up to its size.
// Then the rupee sign is struck in like a die: it is held up large while the badge lands, then
// punched down into the seal, which flinches.
const css = `
.la-badge-indian-rupee .la-badge-indian-rupee__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-indian-rupee .la-badge-indian-rupee__fx-tick { opacity: 0; }
.la-badge-indian-rupee:hover .la-badge-indian-rupee__seal, .la-badge-indian-rupee.la-on .la-badge-indian-rupee__seal { animation: la-badge-indian-rupee-seal 1.1s both; }
.la-badge-indian-rupee:hover .la-badge-indian-rupee__fx-tick, .la-badge-indian-rupee.la-on .la-badge-indian-rupee__fx-tick { animation: la-badge-indian-rupee-tick 1.1s ease-out both; }
.la-badge-indian-rupee .la-badge-indian-rupee__die { transform-box: fill-box; transform-origin: center; }
.la-badge-indian-rupee:hover .la-badge-indian-rupee__die, .la-badge-indian-rupee.la-on .la-badge-indian-rupee__die { animation: la-badge-indian-rupee-strike 1.1s both; }
@keyframes la-badge-indian-rupee-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.82% { transform: none; animation-timing-function: ease-in; }
  47.27% { transform: scale(.92); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.45%, 100% { transform: none; }
}
@keyframes la-badge-indian-rupee-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-badge-indian-rupee-strike {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  20% { transform: scale(1.25); animation-timing-function: ease-in-out; }
  37.27% { transform: scale(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.45% { transform: scale(.8); animation-timing-function: ease-out; }
  50% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  70.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-indian-rupee .la-badge-indian-rupee__seal, .la-badge-indian-rupee .la-badge-indian-rupee__fx-tick, .la-badge-indian-rupee .la-badge-indian-rupee__die { animation: none !important; } }
`

export function BadgeIndianRupeeIcon({ size = 24, animate, className, ...props }: BadgeIndianRupeeIconProps) {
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
      className={`la-badge-indian-rupee${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-indian-rupee__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <g className="la-badge-indian-rupee__die">
          <path d="M8 8h8" />
          <path d="M8 12h8" />
          <path d="m13 17-5-1h1a4 4 0 0 0 0-8" />
        </g>
      </g>
      <path className="la-badge-indian-rupee__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-indian-rupee__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-indian-rupee__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-indian-rupee__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgeIndianRupeeIcon
