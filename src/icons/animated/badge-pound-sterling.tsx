import type { SVGProps } from 'react'

export interface BadgePoundSterlingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it eases back up to its size.
// Then the pound sign is struck in like a die: it is held up large while the badge lands, then
// punched down into the seal, which flinches.
const css = `
.la-badge-pound-sterling .la-badge-pound-sterling__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-pound-sterling .la-badge-pound-sterling__fx-tick { opacity: 0; }
.la-badge-pound-sterling:hover .la-badge-pound-sterling__seal, .la-badge-pound-sterling.la-on .la-badge-pound-sterling__seal { animation: la-badge-pound-sterling-seal 1.1s both; }
.la-badge-pound-sterling:hover .la-badge-pound-sterling__fx-tick, .la-badge-pound-sterling.la-on .la-badge-pound-sterling__fx-tick { animation: la-badge-pound-sterling-tick 1.1s ease-out both; }
.la-badge-pound-sterling .la-badge-pound-sterling__die { transform-box: fill-box; transform-origin: center; }
.la-badge-pound-sterling:hover .la-badge-pound-sterling__die, .la-badge-pound-sterling.la-on .la-badge-pound-sterling__die { animation: la-badge-pound-sterling-strike 1.1s both; }
@keyframes la-badge-pound-sterling-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.82% { transform: none; animation-timing-function: ease-in; }
  47.27% { transform: scale(.92); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.45%, 100% { transform: none; }
}
@keyframes la-badge-pound-sterling-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-badge-pound-sterling-strike {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  20% { transform: scale(1.25); animation-timing-function: ease-in-out; }
  37.27% { transform: scale(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.45% { transform: scale(.8); animation-timing-function: ease-out; }
  50% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  70.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-pound-sterling .la-badge-pound-sterling__seal, .la-badge-pound-sterling .la-badge-pound-sterling__fx-tick, .la-badge-pound-sterling .la-badge-pound-sterling__die { animation: none !important; } }
`

export function BadgePoundSterlingIcon({ size = 24, animate, className, ...props }: BadgePoundSterlingIconProps) {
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
      className={`la-badge-pound-sterling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-pound-sterling__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <g className="la-badge-pound-sterling__die">
          <path d="M8 12h4" />
          <path d="M10 16V9.5a2.5 2.5 0 0 1 5 0" />
          <path d="M8 16h7" />
        </g>
      </g>
      <path className="la-badge-pound-sterling__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-pound-sterling__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-pound-sterling__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-pound-sterling__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgePoundSterlingIcon
