import type { SVGProps } from 'react'

export interface BadgeRussianRubleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it eases back up to its size.
// Then the ruble sign is struck in like a die: it is held up large while the badge lands, then
// punched down into the seal, which flinches.
const css = `
.la-badge-russian-ruble .la-badge-russian-ruble__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-russian-ruble .la-badge-russian-ruble__fx-tick { opacity: 0; }
.la-badge-russian-ruble:hover .la-badge-russian-ruble__seal, .la-badge-russian-ruble.la-on .la-badge-russian-ruble__seal { animation: la-badge-russian-ruble-seal 1.1s both; }
.la-badge-russian-ruble:hover .la-badge-russian-ruble__fx-tick, .la-badge-russian-ruble.la-on .la-badge-russian-ruble__fx-tick { animation: la-badge-russian-ruble-tick 1.1s ease-out both; }
.la-badge-russian-ruble .la-badge-russian-ruble__die { transform-box: fill-box; transform-origin: center; }
.la-badge-russian-ruble:hover .la-badge-russian-ruble__die, .la-badge-russian-ruble.la-on .la-badge-russian-ruble__die { animation: la-badge-russian-ruble-strike 1.1s both; }
@keyframes la-badge-russian-ruble-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.82% { transform: none; animation-timing-function: ease-in; }
  47.27% { transform: scale(.92); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.45%, 100% { transform: none; }
}
@keyframes la-badge-russian-ruble-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-badge-russian-ruble-strike {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  20% { transform: scale(1.25); animation-timing-function: ease-in-out; }
  37.27% { transform: scale(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.45% { transform: scale(.8); animation-timing-function: ease-out; }
  50% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  70.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-russian-ruble .la-badge-russian-ruble__seal, .la-badge-russian-ruble .la-badge-russian-ruble__fx-tick, .la-badge-russian-ruble .la-badge-russian-ruble__die { animation: none !important; } }
`

export function BadgeRussianRubleIcon({ size = 24, animate, className, ...props }: BadgeRussianRubleIconProps) {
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
      className={`la-badge-russian-ruble${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-russian-ruble__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <g className="la-badge-russian-ruble__die">
          <path d="M9 16h5" />
          <path d="M9 12h5a2 2 0 1 0 0-4h-3v9" />
        </g>
      </g>
      <path className="la-badge-russian-ruble__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-russian-ruble__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-russian-ruble__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-russian-ruble__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgeRussianRubleIcon
